"""Authenticated per-user storage API."""

import json

from aiohttp import web
from homeassistant.components.http import HomeAssistantView
from homeassistant.core import HomeAssistant

from . import get_user_store
from .const import DOMAIN, MAX_DATA_BYTES


class BoulderTrackerView(HomeAssistantView):
    """Read and save tracker data for the signed-in Home Assistant user."""

    url = f"/api/{DOMAIN}/data"
    name = f"api:{DOMAIN}:data"
    requires_auth = True
    max_body_size = MAX_DATA_BYTES

    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass

    async def get(self, request: web.Request) -> web.Response:
        """Return the caller's saved tracker data."""
        store = get_user_store(self.hass, request["hass_user"].id)
        data = await store.async_load()
        return self.json(
            data
            if isinstance(data, dict)
            else {"sessions": [], "boulders": [], "halls": []}
        )

    async def put(self, request: web.Request) -> web.Response:
        """Save validated tracker data to the caller's private store."""
        try:
            data = await request.json()
        except (json.JSONDecodeError, UnicodeDecodeError):
            return self.json_message("Invalid JSON", status_code=400)

        if not isinstance(data, dict) or set(data) != {
            "sessions",
            "boulders",
            "halls",
        }:
            return self.json_message("Invalid tracker data", status_code=400)
        if not all(
            isinstance(data[key], list) and all(isinstance(item, dict) for item in data[key])
            for key in ("sessions", "boulders", "halls")
        ):
            return self.json_message("Invalid tracker data", status_code=400)
        if len(json.dumps(data, ensure_ascii=True).encode("utf-8")) > MAX_DATA_BYTES:
            return self.json_message("Tracker data is too large", status_code=413)

        store = get_user_store(self.hass, request["hass_user"].id)
        await store.async_save(data)
        return self.json({"saved": True})
