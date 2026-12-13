"""Home Assistant integration for the Boulder Tracker."""

from pathlib import Path

from homeassistant.components import frontend
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.storage import Store

from .const import DOMAIN, STORAGE_VERSION

PANEL_JS = f"/{DOMAIN}/boulder-tracker.js"


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Register the panel, static assets, and authenticated data API."""
    from .http import BoulderTrackerView

    frontend_dir = Path(__file__).parent / "frontend"
    await hass.http.async_register_static_paths(
        [
            StaticPathConfig(
                url_path=f"/{DOMAIN}",
                path=str(frontend_dir),
                cache_headers=False,
            )
        ]
    )
    hass.http.register_view(BoulderTrackerView(hass))
    frontend.async_register_built_in_panel(
        hass,
        component_name=DOMAIN,
        sidebar_title="Boulder Tracker",
        sidebar_icon="mdi:mountain",
        frontend_url_path=DOMAIN,
        config={
            "_panel_custom": True,
            "name": "boulder-tracker-panel",
            "module_url": PANEL_JS,
            "embed_iframe": False,
        },
        require_admin=False,
        update=True,
    )
    return True


def get_user_store(hass: HomeAssistant, user_id: str) -> Store:
    """Return a storage file isolated to the authenticated Home Assistant user."""
    return Store(hass, STORAGE_VERSION, f"{DOMAIN}_{user_id}")
