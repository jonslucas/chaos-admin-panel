"""Data processor module."""
from typing import Any
from utils import calculate_score, normalize_data


class DataProcessor:
    """Process and transform data records."""
    
    def __init__(self, config: dict | None = None):
        self.config = config or {}
        self.processed_count = 0
    
    def process_batch(self, records: list[dict[str, Any]]) -> list[dict[str, Any]]:
        """Process a batch of records."""
        results = []
        for record in records:
            processed = self._process_single(record)
            if processed:
                results.append(processed)
                self.processed_count += 1
        return results
    
    def _process_single(self, record: dict[str, Any]) -> dict[str, Any] | None:
        """Process a single record."""
        if not record.get("values"):
            return None
        
        values = record["values"]
        normalized = normalize_data(values)
        score = calculate_score(normalized)
        
        return {
            "id": record.get("id"),
            "score": score,
            "normalized": normalized,
            "meta": record.get("meta", {})
        }
    
    def get_stats(self) -> dict[str, Any]:
        """Return processing statistics."""
        return {
            "processed_count": self.processed_count,
            "config": self.config
        }
