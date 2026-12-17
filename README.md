# James Justice — Game Design Portfolio

A plain HTML/CSS/JS version of the Carrd site. No build tools, no accounts,
nothing to install. Double-click `index.html` to view it.

## What's in the folder

| File / folder   | What it's for                                        | Edit it?            |
|-----------------|------------------------------------------------------|---------------------|
| `content.js`    | **All text, links, projects, and image lists**       | Yes, this is the main one |
| `style.css`     | Colors, fonts, sizes (variables at the top)          | Sometimes           |
| `images/`       | Every picture, sorted into `home`, `about`, `gallery`, `projects/<name>` | Add or replace files |
| `index.html`    | Page skeleton                                        | Rarely              |
| `script.js`     | Builds the pages from `content.js`                   | No                  |
| `Edit site.cmd` | Double-click to edit text in your browser            | Just run it         |
| `edit-server.js`, `editor.js` | The in-browser editor (only works on your computer) | No |

## Edit text in your browser (easiest)

1. Double-click **`Edit site.cmd`**. A small black window opens (leave it open)
   and the site opens in your browser at http://localhost:8137.
2. Click **Edit text** at the bottom right. Editable text gets an orange
   dotted outline.
3. Click any outlined text and type.
   - In a list (paragraphs, My contributions), **Enter** starts a new item and
     **+ Add item** adds one at the end. Delete all of an item's text and click
     away to remove it.
   - Empty details (Role, Engine, Tools…) show "Click to type…". Empty ones stay
     hidden from visitors.
4. Click **Save** (or press **Ctrl+S**). Changes are written into `content.js`.
   The previous version is kept as `content.backup.js` in case you need it.
5. Close the black window when you're done.

This needs Node.js (already on this computer). The Edit button only appears when
the site is opened this way, never on the live website. Images, links and new
projects are still edited in `content.js` (see below). Saving from the browser
rewrites `content.js` neatly but drops any `//` comments you added inside it.

## Common edits

**Change some text:** open `content.js`, find the sentence, change it, save,
then refresh the browser.

**Replace a picture:** save the new picture over the old file in `images/`
with the same name. To use a new name, update the path in `content.js`.

**Add a gallery image:** put the file in `images/gallery/`, then add a line to
the `gallery.images` list in `content.js`:
```js
{ src: "images/gallery/36.jpg", link: "chronicles" },   // link is optional
```

**Add a new project:**
1. Make a folder such as `images/projects/my-game/` and put a `cover.jpg` and
   your screenshots in it.
2. In `content.js`, copy an existing project block `{ id: ..., ... },` inside
   `projects`, paste it, and change the `id` (e.g. `"my-game"`), `category`
   (`"professional"` or `"indie"`), text, facts and image paths.
3. Within each category, projects show in the order they're listed, so put your
   best work first.

**Rename or add a category:** edit the `categories` list near the top of
`projects` in `content.js`.

**Remove a project:** delete its block from `projects`.

**Link to a playable build:** put the itch.io (or other) link in the project's `playUrl`.

**List what you worked on:** add lines to the project's `contributions` list, one
item in quotes per line, each followed by a comma. The "My contributions" section
appears on the project page once the list has at least one item.

**Extra links (store pages, trailers):** add `{ label: "App Store", url: "https://..." }`
to the project's `links` list. A project with no `cover` shows a plain title block.

**Change contact links or icons:** edit the `contacts` list. Icon names come
from https://fontawesome.com/icons (free icons only).

**Change colors:** edit the variables at the top of `style.css` (for example
`--accent` for the orange highlight color).

## Page addresses

Each page has its own link you can share, e.g. `yoursite.net/#chronicles`,
`#games` (also `#work`), `#professional`, `#indie`, `#about`, `#contact`, `#gallery`. The old Carrd addresses (`#soloprojects`,
`#curseoffafnir`, `#aboutme`, and so on) still work.

## Putting it online for free

Any static host works. Two easy options:

- **Netlify** (simplest): sign up at netlify.com, then drag this whole folder
  onto the "Deploy manually" area. To update the site later, drag the folder
  again.
- **GitHub Pages**: create a repository, upload the folder's contents, then
  turn on Settings → Pages (branch `main`, folder `/`).

Then in the host's **Domain settings**, add `james-justice.net` and update
your domain's DNS records at your domain registrar as the host instructs.
Cancel Carrd only after the new site loads on your domain.

## Note on file size

The `images` folder is about 140 MB, mostly animated GIFs. A few are very
large (for example `images/gallery/14.gif` is 16 MB). The site works as is,
but converting big GIFs to `.mp4`/`.webp`, or shrinking them, would make pages
load much faster.
