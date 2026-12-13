"""Tests for the Home Assistant app ingress API."""

import tempfile
import unittest
from pathlib import Path

from bouldertracker import app as tracker


class TrackerAppTests(unittest.TestCase):
    """Verify ingress protection and per-user persistence."""

    def setUp(self):
        self.temp_dir = tempfile.TemporaryDirectory()
        self.original_data_dir = tracker.DATA_DIR
        tracker.DATA_DIR = Path(self.temp_dir.name)
        self.client = tracker.app.test_client()
        self.supervisor = {"REMOTE_ADDR": tracker.SUPERVISOR_IP}

    def tearDown(self):
        tracker.DATA_DIR = self.original_data_dir
        self.temp_dir.cleanup()

    def test_ingress_is_required_even_with_a_user_header(self):
        response = self.client.get(
            "/api/boulder_tracker/data",
            headers={"X-Remote-User-Id": "user-1"},
            environ_base={"REMOTE_ADDR": "172.30.32.9"},
        )

        self.assertEqual(response.status_code, 403)

    def test_saved_data_is_private_to_the_ingress_user(self):
        user = {"X-Remote-User-Id": "user-1"}
        other_user = {"X-Remote-User-Id": "user-2"}
        data = {
            "sessions": [
                {
                    "id": "session-1",
                    "boulders": [{"id": "boulder-1", "name": "Platte", "score": "5"}],
                    "attempts": [
                        {
                            "id": "attempt-1",
                            "boulderId": "boulder-1",
                            "elapsedSeconds": 42,
                            "succeeded": True,
                        }
                    ],
                }
            ],
            "boulders": [],
            "halls": [],
        }

        response = self.client.put(
            "/api/boulder_tracker/data",
            headers=user,
            json=data,
            environ_base=self.supervisor,
        )

        self.assertEqual(response.status_code, 200)
        self.assertEqual(
            self.client.get(
                "/api/boulder_tracker/data",
                headers=user,
                environ_base=self.supervisor,
            ).json,
            data,
        )
        self.assertEqual(
            self.client.get(
                "/api/boulder_tracker/data",
                headers=other_user,
                environ_base=self.supervisor,
            ).json,
            {"sessions": [], "boulders": [], "halls": []},
        )

    def test_ingress_prefix_is_used_for_frontend_assets(self):
        response = self.client.get(
            "/",
            headers={
                "X-Remote-User-Id": "user-1",
                "X-Forwarded-Prefix": "/api/hassio_ingress/example",
            },
            environ_base=self.supervisor,
        )

        self.assertEqual(response.status_code, 200)
        self.assertIn(
            b'const basePath = "/api/hassio_ingress/example"', response.data
        )
