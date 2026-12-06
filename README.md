# Jonah's website

This is a simple website for Jonah Rey Quick. It is made of ordinary files — no special tools or "build step" are required. If you can edit a text file and save a photo, you can update this site.

The page reads everything it shows from one file: **`data.js`**. His name and birthday are already in there. Growth measurements, photos, milestones, and golf rounds start out empty on purpose, so the site never invents numbers or dates.

## What's in this folder

- `index.html` — the page itself
- `styles.css` — colors, fonts, and layout
- `script.js` — makes the age, countdown, charts, and lists appear
- `data.js` — **the only file you usually need to edit**
- `photos/` — put Jonah's pictures here
- `assets/` — the crown logo and "Add a photo" illustrations
- `.nojekyll` — a blank file that helps the site work on GitHub Pages

## How to add a growth measurement

1. Open `data.js`.
2. Find the line that says `growth: []`.
3. Put a new measurement inside the square brackets, using this shape:

```
growth: [
  {
    date: "2024-12-12",
    heightIn: 20,
    weightLb: 7.5,
    notes: "Birth"
  }
]
```

- `date` is when you took the measurement, usually `YYYY-MM-DD` (year-month-day). If you only know the month, `YYYY-MM` (like `2025-12`) is fine.
- `heightIn` is height in inches. You can use decimals, like `34.5`.
- `weightLb` is weight in pounds. Decimals are fine too.
- `notes` is optional. You can delete that line or leave it as `""`.

To add another measurement later, put a comma after the previous `}` and paste a new block under it. The table and the chart will update automatically.

## How to add a photo

1. Copy the picture into the `photos` folder. A name like `second-birthday.jpg` is easier to work with than something like `IMG_3092.JPG`.
2. Open `data.js` and find `photos: []`.
3. Add an entry that points at the file:

```
photos: [
  {
    src: "photos/second-birthday.jpg",
    caption: "Second birthday",
    date: "2026-12-12"
  }
]
```

The `src` path must start with `photos/` and match the file name exactly, including capitalization. `caption` and `date` are what appear under the picture. If you include a date, the page will also show how old Jonah was then, like "8 months old." After you add real photos, the illustrated "Add a photo" cards will still sit at the end of the gallery as a reminder. The first photo in the list is shown a little larger. Click a real photo to see it full size; press Escape or click outside it to close.

## How to add a milestone

Open `data.js`, find `milestones: []`, and add a first (or a next one) like this:

```
milestones: [
  {
    date: "2025-08-20",
    title: "First steps",
    detail: "Took a few wobbly steps in the living room."
  }
]
```

`title` is the short headline. `detail` is optional extra context.

## How to add a golf round

Open `data.js`, find `golf: []`, and add a round like this:

```
golf: [
  {
    date: "2034-06-15",
    course: "Neighborhood course",
    holes: 9,
    score: 54,
    notes: "First time out"
  }
]
```

- `holes` is usually `9` or `18`.
- `score` is the total number of strokes for that round (lower is better).
- The page will show a "best score" for each number of holes once a real round is in the list. Until then it says "First round coming soon."

## A few editing tips

- Keep a comma between items in a list, but do not put a comma after the last item.
- If the page looks blank or stuck after an edit, check for a missing comma, a missing quotation mark, or a curly quote (the fancy kind Word sometimes inserts). Plain straight quotes `"like this"` are the ones you want.
- You do not need to change `index.html`, `styles.css`, or `script.js` just to add new memories.
- Dates are usually `YYYY-MM-DD`, for example `2026-12-12`. If you only know the month, `YYYY-MM` (like `2026-07`) is fine. The page will show "July 2026" and use the 15th of that month to figure Jonah's age.

## Previewing the page on your computer

You can open `index.html` in a browser, but some browsers are picky about opening local files. The more reliable way is to look at the site once it is on GitHub Pages, or to drag the `site` folder onto a simple local preview if you have one.

When this site is hosted in a GitHub folder (a "subpath" such as `yourname.github.io/jonah-site/`), it will still work, because every picture and file path is relative — nothing starts with a leading `/`.
