# Goal wallpapers

A phone and desktop wallpaper that quietly reminds me what I'm working toward: one mark for each project, scattered across a dark grid.

![Midnight blueprint, desktop](final/midnight-blueprint-desktop.png)

## The idea

- **One mark per project, used once.** These are bare marks, not app icons: no tiles, no badges, no words.
- **Size shows how much the project matters right now.** When priorities change, change the weights.
- **Spread out, never grouped.** The marks spread evenly across the screen, with a slight tilt so it doesn't look like a grid of icons.
- **Calm and dark.** A flat dark color, a fine blueprint grid and a little grain. Nothing competes with the marks.
- **The degree is one of the goals, not the centerpiece.** The B.S. seal is the same size as the other marks.

## What's here

| Path | What it is |
|---|---|
| `final/` | The wallpapers in use: two colors, each as an iPhone lock screen, an iPhone home screen and a desktop. |
| `build.mjs` | Builds everything in `final/` from the lists at the top of the file. |
| `marks/` | A copy of each mark, so the build doesn't depend on the other repos. |
| `seal/seal.html` | The source of the B.S. seal. |

## The current set (December 2026)

| Mark | Project | Weight | Why |
|---|---|---|---|
| Thorn T | Vonthorn | 1.7 (large) | The main business |
| WW monogram | WashWizard / omniforce | 1.7 (large) | The most active codebase |
| Otter | Grumpy River | 1.3 (medium-large) | The company and platform |
| Couch | Couch Draft | 1.3 (medium-large) | The first Grumpy River app |
| S | Switchboard / shift | 1.0 (medium) | My own tool, used daily |
| Coin | Game Night | 1.0 (medium) | |
| B.S. seal | B.S. Computer Science, University of Utah, 2026 | 1.0 (medium) | |
| Blue circle | Portfolio | 0.65 (small) | No work on it lately |

The weights came from the last 30 days of commits, then I adjusted them by hand. The Cookbook logo is left out on purpose.

**Colors:** midnight blueprint `#0e2238` (option 19 of the dark set) and charcoal grid `#141518`, almost black.

## Screens and safe areas

| Screen | Size | Where the marks go |
|---|---|---|
| iPhone 17 lock screen | 1206 × 2622 (402 × 874 pt at 3×) | From just under the clock (top row at y 341 pt) down to y 668, clear of the two shortcut buttons at the bottom corners. Marks at 0.92×. |
| iPhone 17 home screen | same | From just under the status bar (y 150) down to y 648, clear of the dock. I keep no apps above the dock, so the whole screen is free. Marks at 1.22×. |
| Desktop | 3840 × 2160 (1920 × 1080 at 2×) | The full screen, with a margin. |

In iOS, set the lock screen and the home screen separately, and turn off Perspective Zoom and Depth Effect so the layout isn't cropped.

## Rebuilding

```sh
cd wallpapers
npm i --no-save playwright && npx playwright install chromium   # once
node build.mjs            # writes final/
node build.mjs drafts     # or into another folder, to compare first
```

| When this changes | Edit this |
|---|---|
| Priorities shift | `weight` in `MARKS` |
| A logo changes | Replace its file in `marks/` (on a dark background, use the light version of the mark), and adjust `logo` if it draws bigger or smaller than the others |
| A different phone, or the clock, widgets or dock move | `SCREENS`: the size, plus `top`, `bottom` and `scale` |
| New colors | `COLORS` |

**Adding or removing a project** changes the number of marks, so layout 6 no longer fits. Its points came from a search over 3,000 random layouts. Each layout placed marks one at a time, keeping the best of 60 tries the farthest from the other marks and the edges. Each layout was scored as: smallest gap + 0.5 × average nearest-mark gap − 0.6 × spread of those gaps. The sixth-best scorer won: seed 2021 on the phone, 2946 on the desktop. To redo it, run the same kind of search for the new number of marks, look at the top few, pick one, and paste its points and tilts into `LAYOUT`.

**The seal:** open `seal/seal.html` in Chrome (it loads Manufacturing Consent and Cinzel from Google Fonts). Set `--c` on the `#s` SVG to the mark color (`#d9b45a` gold, which the wallpapers use), then screenshot the SVG on a transparent background at 2× to get `marks/bs-seal.png`. The ring reads UNIVERSITY OF UTAH over COMPUTER SCIENCE, with a 0 on the left and a 1 on the right, each between two stars, and 2026 under the B.S.

**Kept seal colors:** `seal/bs-seal-gold-on-black.png` (gold `#d9b45a` on `#141518`) and `seal/bs-seal-cream-on-dark-red.png` (cream `#f3efe7` on dark Utah red `#7a0e0e`), both 2000 × 2000. To make one, set `--c` to the mark color and the `#fill` circle's `fill` to the background color.
