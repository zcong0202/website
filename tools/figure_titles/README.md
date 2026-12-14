# figure_titles

Purpose: crop the book's black panel-title bar off story figures; the title and its `<step>.<figure>` number are now web text (`t:` on a figure in `src/data/stories.js`, rendered by `ProjectStory.astro`). User 2026-12-14: "图上的标题要裁掉重新在网页上给文字和编号 所有项目统一".

Input: `public/projects/<slug>/story/<name>.jpg` and `<name>@zoom.jpg`.
Output: the same files, cropped in place. Originals are copied first to `_superseded/story_titlebars_2026-12-14/<slug>/` (git-ignored; an existing backup is never overwritten).

Run: `python -I crop_title_bar.py E:/Personal_Website <slug> <name> [<name> ...]`

Rerun safe: yes. An image with no bar at the top is reported as "no bar" and left alone.

## crop_bottom_caption.py (2026-12-14)
Crops the book's printed caption line ("▲ …") off the bottom of story figures; the text goes into the web caption (`cap`).
Run: `python -I crop_bottom_caption.py E:/Personal_Website <slug> <name> [...]`. Input/output: `public/projects/<slug>/story/<name>.jpg` and `@zoom`, cropped in place; originals backed up to `_superseded/story_titlebars_2026-12-14/<slug>/` (never overwritten). Leaves the image alone unless the last band is one short line set apart by a gap. Rerun safe. Check the result: a legend at the bottom can look like a caption (read-boundary did; restored from backup).

## crop_top_rule.py (2026-12-14)
Removes what is left of a book panel title at the top: a lone thin underline, or with `--bar` a black title bar.
Run: `python -I crop_top_rule.py E:/Personal_Website <slug> [--bar] <name> [...]`. Same backup rule; rerun safe. Base and @zoom copies can come out unequal; match them by aspect ratio afterwards.
