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

    def test_contained_intervals_do_not_shrink_merged_range(self):
        self.assertEqual(
            merge_intervals([(0, 10), (2, 4), (6, 8)]),
            [(0, 10)],
        )

    def test_nested_intervals_in_unsorted_input(self):
        self.assertEqual(
            merge_intervals([(2, 4), (10, 20), (0, 10), (12, 15), (5, 6)]),
            [(0, 20)],
        )


if __name__ == "__main__":
    unittest.main()
