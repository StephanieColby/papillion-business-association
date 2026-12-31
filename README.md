# Papillion Business Association website

The website for the Papillion Business Association: Home (with a monthly Member Spotlight), Member Directory, Events, Our Board, and Join Us. It is plain HTML and CSS, so there is nothing to install and you can edit it right on github.com.

## What's in here

| File | What it is |
|---|---|
| `index.html` | Home page (includes the Member Spotlight bubble) |
| `directory.html` | Member business directory (with a search box) |
| `events.html` | Upcoming events and signature events |
| `board.html` | Board flip cards with photos, bios, and links |
| `join.html` | Why join, membership details, and how to sign up |
| `spotlights.js` | The list of Member Spotlights (newest first) |
| `spotlight-template.html` | Blank page to copy for each new spotlight |
| `spotlight-2027-01.html` | The first spotlight page (January 2027) |
| `style.css` | Colors, fonts, and layout for every page |
| `images/` | Photos, the butterfly, and placeholder images |

## Fill-in checklist

Anything that still needs real info shows up **highlighted in yellow** on the site. In the files it looks like `<mark class="todo">...</mark>`. Replace the whole thing, tags included, with your text.

- [x] Contact info: papilliondba@gmail.com and (531) 329-5635, call or text (footer on every page). To change them later, use Ctrl+F (Cmd+F on Mac) to find `papilliondba@` and `329-5635` in each `.html` file; the phone appears twice per page (`+15313295635` and `(531) 329-5635`).
- [ ] Date, time and location for the State of the City Breakfast, once set (Events page and the home page events panel)
- [ ] Location for each month's membership meeting after January (Events page)
- [ ] 2027 dues amounts (Join page, in the Membership box and on each of the three dues cards)
- [ ] Stripe Payment Links for the three dues buttons (Join page, see "Connect the dues buttons to Stripe" below)
- [ ] Join and dues buttons show "Coming January 1, 2027" for now. Turn them on with the Stripe links and the sign-up form link (Join page, see below)
- [ ] Directory: all five members have logos and details. Confirm each member is OK being listed, and that the categories and descriptions are right.
- [ ] Transparency page: bylaws, financials and Form 990 say "Coming soon", and the footer links are turned off. Turn them back on when there is something to post.
- [ ] "Member since" year for each business (Directory page) and each board member (Board page)
- [ ] Board: the date each officer was confirmed, photos (the cards show "Photo coming soon" until then), bios, the business for Paul McNerney (Secretary) and Emily Chilson (Member at Large), and each person's business link (Board page)
- [ ] Past presidents row under the board: check the names, spellings and businesses, and add anyone missing (Board page)
- [ ] First Member Spotlight: the home page shows "Coming soon" for now. When it's ready, fill in `spotlight-2027-01.html` and replace the coming-soon entry at the top of `spotlights.js`.
- [ ] Optional: 2027 dates for the signature events (Events page)

Tip: after you change `style.css` or `spotlights.js`, bump the number in `style.css?v=9` / `spotlights.js?v=5` on each page (for example to `?v=10`) so visitors' browsers load the new version right away.

Tip: the footer and the menu are copied on every page, so a change there has to be made in every `.html` file.

## How to edit on GitHub

1. Open the file on github.com and click the pencil icon (Edit).
2. Make your change. Use Ctrl+F (Cmd+F on Mac) to find the text.
3. Click **Commit changes**. The live site updates in about a minute.

## Connect the dues buttons to Stripe

The Join page has three dues cards (Historic Downtown, Papillion Business, Nonprofit). Until online dues open, each card shows "Coming January 1, 2027" instead of a button. Just above that line is a note with the real button and a placeholder like `#stripe-link-historic-downtown`. For each card:

1. In Stripe, create a Payment Link for that designation and copy it (it starts with `https://buy.stripe.com/`).
2. In `join.html`, use Ctrl+F (Cmd+F on Mac) to find `Coming January 1, 2027` on that card.
3. Replace that whole `<span class="btn soon">...</span>` line with the `<a class="btn" ...>` line from the note just above it.
4. In the line you just pasted, replace `#stripe-link-...` with your Stripe link, keeping the quote marks.
5. On the same card, replace the yellow `$ per year` with the amount, and fill in the yellow 2027 amounts in the Membership box above.

The "Coming January 1, 2027" button in the orange band at the bottom of the Join page works the same way: swap it for the `<a class="btn light" ...>` line in its note, with your sign-up link in place of the `#`.

## Add a business to the directory

The directory is a lineup of logo tiles. Hovering (or tapping on a phone) pops out the business details. In `directory.html`, copy one whole block like this, paste it below the last one, and change the text:

```html
<div class="biz" tabindex="0">
  <div class="biz-logo"><img src="images/business-logo.png" alt=""></div>
  <div class="biz-name">Business Name</div>
  <div class="biz-pop">
    <span class="tag">Restaurant</span>
    <h3>Business Name</h3>
    <p>One or two sentences about the business.</p>
    <p>123 N Washington St, Papillion, NE</p>
    <p>(402) 555-0100</p>
    <p><a href="https://example.com">example.com</a></p>
  </div>
</div>
```

Upload the logo to the `images` folder first. If there's no logo yet, use `<span class="initials">AB</span>` in place of the `<img>` and it shows the initials. Delete any line you don't need.

## Add an event

In `events.html`, copy one whole `<div class="card event">` block (there's a note in the file showing where it starts and ends), paste it in date order, and change the month, day, title, time, place, and description. Also update the two "Coming up" cards on the home page (`index.html`).

## Swap in the real logo and photos

- **Logo:** the logo in the middle of the home page is `images/logo.webp`. To change it, upload the new file to `images` and update the file name in `index.html` (look for the note that starts with "LOGO:").
- **Home page background:** the illustrated storefronts are `images/storefronts.svg`. To use a photo, upload it (for example `images/storefronts.jpg`) and change `storefronts.svg` to `storefronts.jpg` in `style.css` (it appears twice).

## Add a new Member Spotlight (monthly)

1. **Upload the photos.** In the `images` folder, click "Add file > Upload files". Use simple names with no spaces, like `spotlight-2027-02-main.jpg`. Square photos look best in the round bubbles.
2. **Make the page.** Open `spotlight-template.html`, copy everything, then click "Add file > Create new file", name it `spotlight-2027-02.html` (year and month), and paste. Replace every yellow placeholder with the real story, and change `images/spotlight-placeholder.svg` to your photo names.
3. **Add it to the list.** Open `spotlights.js` and copy one `{ ... },` block to the very top of the list. Change the month, name, photo, summary (one or two sentences for the home page), and page (the file name from step 2).

That's it. The home page automatically shows the newest spotlight, and every spotlight page automatically shows all the others as "Past spotlights" bubbles at the bottom.

## Update the Board page

In `board.html`, each person is one `<div class="flip-card">` block. The front has the photo, role, name, business, the date they were confirmed and the year they became a member. The back has the bio and a "Visit" button. Upload each photo to `images`, then change `images/board-photo-coming-soon.svg` to that photo's file name, and change the `#` in the Visit button to their website.

## Change the colors

At the top of `style.css` are the colors, taken from the City of Papillion logo and the monarch butterfly: `--monarch` (orange), `--sun` (gold), `--blue`, `--sky`, `--rust`, and `--night` (deep navy). Change a value there and it changes everywhere.

## Put it online with GitHub Pages (free)

1. On github.com, create a new **public** repository, for example `pdba-website`.
2. Upload all of these files (drag them onto the repo's "Add file > Upload files" page).
3. Go to **Settings > Pages**. Under "Build and deployment", set Source to **Deploy from a branch**, branch **main**, folder **/ (root)**, and click Save.
4. After a minute or two the site is live at `https://YOUR-USERNAME.github.io/pdba-website/`.
5. Later, you can connect a custom domain (papilliondba.com) in the same Settings > Pages screen.

## Member badges
`images/badges/` holds the 2027 badges members show on their own websites, in three
shapes (wide, square, slim) for each length of membership. Members' sites load the
images from here, so don't rename or delete these files while members are using them.
If the logo or name changes, replace each image and keep its file name, and every
member's website updates by itself. For a new year, add new files that start with that year.

## Search (SEO)

- Every page has its own title and description in its `<head>`. Directory, Home and Events also carry structured data (the `application/ld+json` blocks) that tells Google each member's category, address, phone and hours. When you change a member's details in the directory, change them in that block too.
- `sitemap.xml` lists the public pages. `robots.txt` points search engines to it.
- **The site lives at papilliondba.com** (since Dec 28, 2026). All canonical, Open Graph, sitemap, robots and JSON-LD links use `https://papilliondba.com/`. Keep the `CNAME` file. Submit `https://papilliondba.com/sitemap.xml` in Google Search Console.
