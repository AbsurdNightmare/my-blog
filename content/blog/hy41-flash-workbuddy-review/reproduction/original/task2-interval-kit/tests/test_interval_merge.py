import unittest

from interval_merge import merge_intervals


class MergeIntervalsTests(unittest.TestCase):
    def test_empty(self):
        self.assertEqual(merge_intervals([]), [])

    def test_disjoint_intervals_are_sorted(self):
        self.assertEqual(
            merge_intervals([(8, 10), (1, 3), (5, 6)]),
            [(1, 3), (5, 6), (8, 10)],
        )

    def test_overlapping_and_touching_intervals_are_merged(self):
        self.assertEqual(
            merge_intervals([(1, 4), (3, 7), (7, 9), (12, 14)]),
            [(1, 9), (12, 14)],
        )

    def test_input_is_not_modified(self):
        source = [(3, 5), (1, 2)]
        merge_intervals(source)
        self.assertEqual(source, [(3, 5), (1, 2)])


if __name__ == "__main__":
    unittest.main()
