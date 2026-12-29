# 50 states, from memory

![Three AI models drawing all 50 states](video/fifty-states.gif)

**[See the maps and find your state](https://swiftverse.github.io/fifty-states-from-memory/)**

## Results

| Attempt | Sonnet 5.6 | Opus 5.5 | Opus 5.6 |
|---|---|---|---|
| 1 | 80 s, 31% match | 205 s, 91% match | 106 s, 94% match |
| 2 | 62 s, 59% match | 268 s, 89% match | 114 s, 94% match |
| 3 | 68 s, 57% match | 217 s, 89% match | 108 s, 95% match |

All nine maps have all 50 states. In Sonnet's first map, New York is 18% of its proper size.

![Sonnet's first map next to the real one](new-york-squashed.png)

"Match" lines up the drawn map with the real one, lays each drawn state over the real state and averages the 48 connected states. 100% would be a perfect trace.

## Files

- [`prompt.txt`](prompt.txt): what each model was asked
- [`maps/`](maps): the nine maps as pictures, with colours added
- [`data/recordings.js`](data/recordings.js): everything the models wrote, with times
- [`data/real-states.js`](data/real-states.js): the real outlines, from the US Census Bureau through [us-atlas](https://github.com/topojson/us-atlas)
