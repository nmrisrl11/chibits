# Sprite format

A sheet is a static transparent WebP with square cells. Read left to right, then top to bottom. A 3 × 2 grid of 288px cells produces an 864 × 576 image. [Example configuration](../skills/chibits/assets/templates/wave.json).

| Field         | Meaning                                                        |
| ------------- | -------------------------------------------------------------- |
| src           | WebP URL resolved by the browser                               |
| columns, rows | Positive grid dimensions                                       |
| sequence      | Zero-based cell indices in playback order. Repeats are allowed |
| durations     | Positive millisecond holds, one per sequence entry             |
| scale         | Display multiplier, default 1                                  |
| baseline      | Foot position as a percentage of cell height, default 95       |
| shadowWidth   | Shadow width as a percentage of the cell, default 48           |
| shadowScale   | Optional multiplier per physical cell for jumps                |

For example, Celebrate uses a 4 × 4 sheet and scales its standing pose by 1.15. The jump still needs headroom in the surrounding layout. See [pack and preview](../skills/chibits/references/tools.md) for per-frame registration and export settings.
