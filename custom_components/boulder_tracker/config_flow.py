"""Config flow for Boulder Tracker."""

from typing import Any

from homeassistant import config_entries

from .const import DOMAIN


class BoulderTrackerConfigFlow(config_entries.ConfigFlow, domain=DOMAIN):
    """Set up the Boulder Tracker panel."""

    VERSION = 1

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ):
        """Create the single Boulder Tracker entry."""
        if self._async_current_entries():
            return self.async_abort(reason="single_instance_allowed")
        if user_input is not None:
            return self.async_create_entry(title="Boulder Tracker", data={})
        return self.async_show_form(step_id="user")
