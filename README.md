# Papillion Downtown Business Association website

A simple four-page website: Home, Member Directory, Events, and Join Us. It is plain HTML and CSS, so there is nothing to install and you can edit it right on github.com.

## What's in here

| File | What it is |
|---|---|
| `index.html` | Home page |
| `directory.html` | Member business directory (with a search box) |
| `events.html` | Upcoming and past events |
| `join.html` | Why join, dues, and how to sign up |
| `style.css` | Colors, fonts, and layout for every page |
| `images/` | Put photos and a logo here |

## Fill-in checklist

Anything that still needs real info shows up **highlighted in yellow** on the site. In the files it looks like `<mark class="todo">...</mark>`. Replace the whole thing, tags included, with your text.

- [ ] Association email address (footer on every page, plus the "Email us" buttons on Events and Join). Search each file for `EMAIL@EXAMPLE.COM`.
- [ ] Mailing address (footer on every page)
- [ ] Facebook and Instagram links (footer on every page)
- [ ] Time and location for the Dec 14 Christmas party and Jan 18 bylaws vote (Events page)
- [ ] Regular meeting schedule, or delete that event card (Events page)
- [ ] Time and location for the Nov 16 meeting, or just delete that line (Events page)
- [ ] Annual dues, membership year, who can join, and how to pay (Join page)
- [ ] Membership form link, such as a Google Form (Join page)
- [ ] Address, phone, website, and category for each business (Directory page). Confirm each member is OK being listed, and that the categories are right.
- [ ] Optional: a line about the association's history (Home page, About section)
- [ ] Optional: a downtown photo for the home page banner (see the note in `style.css` under "Hero")

Tip: the footer and the menu are copied on every page, so a change there has to be made in all four `.html` files.

## How to edit on GitHub

1. Open the file on github.com and click the pencil icon (Edit).
2. Make your change. Use Ctrl+F (Cmd+F on Mac) to find the text.
3. Click **Commit changes**. The live site updates in about a minute.

## Add a business to the directory

In `directory.html`, copy one whole block like this, paste it below the last one, and change the text:

```html
<div class="card business">
  <span class="tag">Restaurant</span>
  <h3>Business Name</h3>
  <p class="meta">123 N Washington St, Papillion, NE</p>
  <p class="meta">(402) 555-0100</p>
  <p><a href="https://example.com">example.com</a></p>
</div>
```

Delete any line you don't need.

## Add an event

In `events.html`, copy one whole `<div class="card event">` block (there's a note in the file showing where it starts and ends), paste it in date order, and change the month, day, title, time, place, and description. Also update the two "Coming up" cards on the home page (`index.html`).

## Change the colors

At the top of `style.css`, change `--navy` (main color) and `--gold` (accent color).

## Put it online with GitHub Pages (free)

1. On github.com, create a new **public** repository, for example `pdba-website`.
2. Upload all of these files (drag them onto the repo's "Add file > Upload files" page).
3. Go to **Settings > Pages**. Under "Build and deployment", set Source to **Deploy from a branch**, branch **main**, folder **/ (root)**, and click Save.
4. After a minute or two the site is live at `https://YOUR-USERNAME.github.io/pdba-website/`.
5. Later, you can connect a custom domain (such as `papilliondowntown.org`) in the same Settings > Pages screen.
