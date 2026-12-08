from __future__ import annotations

import json
import os
import gzip
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from analytics_service import FeedbackAnalytics
from model_service import ModelService

ROOT = Path(__file__).parent
FACILITIES_JSON = (ROOT / "facilities.json").read_bytes()
FACILITIES_GZIP = gzip.compress(FACILITIES_JSON, compresslevel=9, mtime=0)
service = ModelService(ROOT / "model_package")
feedback = FeedbackAnalytics({
    "hiv_basics", "hiv_transmission", "hiv_treatment", "hiv_symptoms", "hiv_cure", "hiv_children",
    "hiv_aids_difference", "casual_contact", "undetectable", "viral_load", "treatment_adherence",
    "pregnancy_prevention", "family_planning", "condoms", "hiv_and_stis", "needle_safety",
    "prep_eligibility", "stigma_support", "hiv_vaccine", "hiv_testing_basics", "hiv_prevention", "testing_window", "pep", "prep", "reactive_test", "inconclusive_test",
    "self_test", "voluntary_private", "where_test", "testing_process",
    "negative_test", "negative_self_test", "positive_result_meaning", "positive_test", "pregnancy_testing", "infant_testing",
    "adolescent_testing", "partner_testing", "routine_retesting",
    "prep_testing", "pep_testing",
})
STATIC_FILES = {
    "/": ("index.html", "text/html; charset=utf-8"),
    "/index.html": ("index.html", "text/html; charset=utf-8"),
    "/faq-data.js": ("faq-data.js", "application/javascript; charset=utf-8"),
    "/faq-router.js": ("faq-router.js", "application/javascript; charset=utf-8"),
    "/styles.css": ("styles.css", "text/css; charset=utf-8"),
    "/manifest.webmanifest": ("manifest.webmanifest", "application/manifest+json"),
    "/service-worker.js": ("service-worker.js", "application/javascript; charset=utf-8"),
    "/icon.svg": ("icon.svg", "image/svg+xml"),
}


class Handler(BaseHTTPRequestHandler):
    def _send(self, status, body, content_type="application/json", content_encoding=None):
        raw = body if isinstance(body, bytes) else json.dumps(body).encode()
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(raw)))
        self.send_header("Access-Control-Allow-Origin", "*")
        if content_encoding:
            self.send_header("Content-Encoding", content_encoding)
            self.send_header("Vary", "Accept-Encoding")
        self.end_headers()
        self.wfile.write(raw)

    def _facility_body(self):
        if "gzip" in self.headers.get("Accept-Encoding", "").lower():
            return FACILITIES_GZIP, "gzip"
        return FACILITIES_JSON, None

    def do_OPTIONS(self):
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Access-Control-Allow-Methods", "GET,POST,OPTIONS")
        self.end_headers()

    def do_HEAD(self):
        encoding = None
        if self.path == "/api/health":
            raw = json.dumps(service.health()).encode()
            content_type = "application/json"
            status = 200
        elif self.path in ("/facilities.json", "/api/facilities"):
            content_type = "application/json; charset=utf-8"
            raw, encoding = self._facility_body()
            status = 200
        elif self.path in STATIC_FILES:
            filename, content_type = STATIC_FILES[self.path]
            raw = (ROOT / filename).read_bytes()
            status = 200
        else:
            raw = json.dumps({"error": "Not found"}).encode()
            content_type = "application/json"
            status = 404
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(raw)))
        self.send_header("Access-Control-Allow-Origin", "*")
        if encoding:
            self.send_header("Content-Encoding", encoding)
            self.send_header("Vary", "Accept-Encoding")
        self.end_headers()

    def do_GET(self):
        if self.path == "/api/health":
            return self._send(200, service.health())
        if self.path == "/api/analytics/feedback-summary":
            return self._send(200, feedback.summary())
        if self.path in ("/facilities.json", "/api/facilities"):
            raw, encoding = self._facility_body()
            return self._send(200, raw, "application/json; charset=utf-8", encoding)
        if self.path in STATIC_FILES:
            filename, content_type = STATIC_FILES[self.path]
            return self._send(200, (ROOT / filename).read_bytes(), content_type)
        return self._send(404, {"error": "Not found"})

    def do_POST(self):
        if self.path not in ("/api/v1/predict-risk", "/api/feedback"):
            return self._send(404, {"error": "Not found"})
        try:
            length = int(self.headers.get("Content-Length", "0"))
            payload = json.loads(self.rfile.read(length))
            if not isinstance(payload, dict):
                raise ValueError("Request body must be a JSON object")
            if self.path == "/api/feedback":
                feedback.record_feedback(
                    payload.get("faq_id"),
                    payload.get("helpful"),
                )
                return self._send(202, {"accepted": True})
            result = service.predict(payload)
            return self._send(200, result)
        except ValueError as exc:
            return self._send(400, {"error": str(exc)})
        except RuntimeError as exc:
            return self._send(503, {"error": str(exc), "model_ready": False})
        except Exception as exc:
            operation = "Feedback" if self.path == "/api/feedback" else "Prediction"
            return self._send(500, {"error": f"{operation} failed: {type(exc).__name__}"})

    def log_message(self, format, *args):
        status = args[1] if len(args) > 1 else "unknown"
        print(f"{self.command} request completed: {status}")


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "8000"))
    print(f"HTS assistant prototype: http://localhost:{port}")
    ThreadingHTTPServer(("0.0.0.0", port), Handler).serve_forever()
