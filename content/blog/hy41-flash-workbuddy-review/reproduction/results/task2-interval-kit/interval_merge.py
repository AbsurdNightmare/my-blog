"""Merge closed intervals.

An interval (start, end) represents every moment from start through end.
Intervals that overlap or touch are merged into one interval.
"""

from collections.abc import Iterable


def merge_intervals(intervals: Iterable[tuple[int, int]]) -> list[tuple[int, int]]:
    """Return sorted, non-overlapping intervals without changing the input."""
    ordered = sorted((start, end) for start, end in intervals)
    if not ordered:
        return []

    merged = [list(ordered[0])]
    for start, end in ordered[1:]:
        last = merged[-1]
        if start <= last[1]:
            last[1] = max(last[1], end)
        else:
            merged.append([start, end])
    return [(start, end) for start, end in merged]
