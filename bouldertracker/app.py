"""Home Assistant ingress app for a personal bouldering journal."""

import hashlib
import json
import os
from pathlib import Path
import threading

from flask import Flask, jsonify, render_template, request
from waitress import serve
from werkzeug.exceptions import BadRequest, RequestEntityTooLarge

DOMAIN = "boulder_tracker"
MAX_DATA_BYTES = 5 * 1024 * 1024
SUPERVISOR_IP = "172.30.32.2"
DATA_DIR = Path(os.environ.get("DATA_DIR", "/data"))
APP_DIR = Path(__file__).resolve().parent
EMPTY_DATA = {"sessions": [], "boulders": [], "halls": []}

app = Flask(
    __name__,
    static_folder=str(APP_DIR / "static"),
    template_folder=str(APP_DIR / "templates"),
)
app.config["MAX_CONTENT_LENGTH"] = MAX_DATA_BYTES
storage_lock = threading.Lock()


@app.before_request
def require_supervisor_ingress():
    """Only accept requests proxied by the Home Assistant Supervisor."""
    if request.remote_addr != SUPERVISOR_IP:
        return jsonify({"message": "Nur über Home Assistant Ingress erreichbar."}), 403


def ingress_base_path() -> str:
    """Return the prefix Supervisor uses to proxy this ingress app."""
    prefix = request.headers.get("X-Forwarded-Prefix") or request.headers.get(
        "X-Ingress-Path", ""
    )
    return prefix.rstrip("/")


def current_user_id() -> str | None:
    """Get the authenticated Home Assistant user forwarded by ingress."""
    user_id = request.headers.get("X-Remote-User-Id", "").strip()
    return user_id or None


def user_data_path(user_id: str) -> Path:
    """Create a stable, filesystem-safe filename for one HA user."""
    key = hashlib.sha256(user_id.encode("utf-8")).hexdigest()
    return DATA_DIR / f"{key}.json"


def valid_data(data: object) -> bool:
    """Check the persisted document has the expected top-level collections."""
    if not isinstance(data, dict) or set(data) != {"sessions", "boulders", "halls"}:
        return False
    return all(
        isinstance(data[key], list)
        and all(isinstance(item, dict) for item in data[key])
        for key in ("sessions", "boulders", "halls")
    )


@app.get("/")
def index():
    """Render the tracker inside the Home Assistant app ingress frame."""
    return render_template(
        "index.html",
        base_path=ingress_base_path(),
        user_name=(
            request.headers.get("X-Remote-User-Display-Name")
            or request.headers.get("X-Remote-User-Name")
            or "Home Assistant"
        ),
    )


@app.get(f"/api/{DOMAIN}/data")
def get_data():
    """Load only the signed-in user's tracker document."""
    user_id = current_user_id()
    if user_id is None:
        return jsonify({"message": "Öffne den Tracker über Home Assistant Ingress."}), 401

    path = user_data_path(user_id)
    with storage_lock:
        if not path.exists():
            return jsonify(EMPTY_DATA)
        try:
            data = json.loads(path.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError):
            app.logger.exception(
                "Die Boulder-Tracker-Daten konnten nicht gelesen werden."
            )
            return jsonify(
                {"message": "Gespeicherte Tracker-Daten sind nicht lesbar."}
            ), 500
    if not valid_data(data):
        app.logger.error(
            "Die gespeicherten Boulder-Tracker-Daten haben ein ungültiges Format."
        )
        return jsonify(
            {"message": "Gespeicherte Tracker-Daten haben ein ungültiges Format."}
        ), 500
    return jsonify(data)


@app.put(f"/api/{DOMAIN}/data")
def put_data():
    """Validate and atomically save the signed-in user's tracker document."""
    user_id = current_user_id()
    if user_id is None:
        return jsonify(
            {"message": "Öffne den Tracker über Home Assistant Ingress."}
        ), 401
    try:
        data = request.get_json()
    except BadRequest:
        return jsonify({"message": "Ungültiges JSON."}), 400
    if not valid_data(data):
        return jsonify({"message": "Ungültige Boulder-Tracker-Daten."}), 400

    encoded = json.dumps(data, ensure_ascii=False, separators=(",", ":")).encode(
        "utf-8"
    )
    if len(encoded) > MAX_DATA_BYTES:
        return jsonify({"message": "Die Tracker-Daten sind zu groß."}), 413

    path = user_data_path(user_id)
    temporary_path = path.with_suffix(".tmp")
    try:
        DATA_DIR.mkdir(parents=True, exist_ok=True)
        with storage_lock:
            temporary_path.write_bytes(encoded)
            os.replace(temporary_path, path)
    except OSError:
        temporary_path.unlink(missing_ok=True)
        app.logger.exception(
            "Die Boulder-Tracker-Daten konnten nicht gespeichert werden."
        )
        return jsonify(
            {"message": "Die Tracker-Daten konnten nicht gespeichert werden."}
        ), 500
    return jsonify({"saved": True})


@app.errorhandler(RequestEntityTooLarge)
def request_too_large(_error):
    """Return a useful JSON error when an upload exceeds the app limit."""
    return jsonify({"message": "Die Tracker-Daten sind zu groß."}), 413


if __name__ == "__main__":
    serve(app, host="0.0.0.0", port=5000, threads=8)
