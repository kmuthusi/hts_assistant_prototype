from __future__ import annotations

from collections import Counter


class FeedbackAnalytics:
    """Keep anonymous FAQ feedback totals in memory only."""

    def __init__(self, faq_ids: set[str]):
        self._faq_ids = frozenset(faq_ids)
        self._counts: dict[str, Counter[str]] = {
            faq_id: Counter() for faq_id in self._faq_ids
        }

    def record_feedback(self, faq_id: object, helpful: object) -> None:
        if not isinstance(faq_id, str) or faq_id not in self._faq_ids:
            raise ValueError("Unknown FAQ entry")
        if not isinstance(helpful, bool):
            raise ValueError("Feedback must be a helpful/not-helpful choice")
        vote = "helpful" if helpful else "not_helpful"
        self._counts[faq_id][vote] += 1

    def summary(self) -> dict[str, dict[str, int]]:
        return {
            faq_id: {
                "helpful": counts["helpful"],
                "not_helpful": counts["not_helpful"],
            }
            for faq_id, counts in self._counts.items()
        }
