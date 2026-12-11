# Champions Team Planner – website

The website for **Champions Team Planner**, a free, unofficial desktop app for Pokémon Champions players (Regulation M-D doubles). Enter your team and your opponent's six, and the app suggests which four to bring, which two to lead with, and your rough odds of winning.

The site is where people download the app for Windows or Mac. It also explains what data the app uses, how that data is analysed, and how to use the app, with screenshots. It is a plain static site (HTML, CSS and a little JavaScript), served with GitHub Pages.

> Champions Team Planner is an unofficial fan-made tool and is not affiliated with or endorsed by Nintendo, Creatures Inc., GAME FREAK inc., The Pokémon Company or Smogon. Pokémon and Pokémon character names are trademarks of Nintendo, Creatures Inc. and GAME FREAK inc.

## What's on the site

| Tab or page | What it covers |
|---|---|
| **Download** | Windows and Mac downloads, first-run notes and SHA-256 checksums |
| **Data & analysis** | Where the data comes from (Smogon usage statistics, tournament results, the damage calculator, the app's own battle simulation) and how it is combined |
| **Using the app** | A step-by-step walkthrough with screenshots |
| **About** | Why the project exists |
| **Legal & credits** | Disclaimer, sources, credits and links to the policies |
| `privacy.html`, `terms.html`, `cookies.html`, `refunds.html` | Privacy Policy, Terms & Conditions, Cookie Policy and Refund Policy |
| `LICENSES.txt` | Third-party licences (Exo 2 font, open-source components) |

Privacy by design: **no cookies, no local storage, no analytics, no ads, no forms and no third-party embeds.** Every file, font included, is served from this site.

## Files

```
index.html        All five tabs (switched with #download, #how-it-works, #using-the-app, #about, #legal)
script.js         Tab switching and the screenshot viewer
styles.css        Styles, using the app's colour palette
*.html            The four policy pages
images/           App screenshots (1280 × 1010)
fonts/            Exo 2 heading font (SIL Open Font License)
downloads/        Team-Planner.exe (Windows) and Team-Planner-Mac.zip (macOS)
.nojekyll         Tells GitHub Pages to serve the files as they are
```

## Preview it on your computer

Open `index.html` in a browser, or run a small local server from this folder:

```bash
python -m http.server 8000
```

Then visit <http://localhost:8000>. In VS Code, the **Live Server** extension also works (right-click `index.html` → *Open with Live Server*).

## Publish with GitHub Pages

1. **Settings → Pages → Source:** *Deploy from a branch*, branch `github-pages`, folder `/ (root)`, then **Save**.
2. After a minute or two, the address appears at the top of that page.
3. **Optional custom domain:** enter it under **Custom domain**, add the DNS records GitHub lists at your domain registrar, then tick **Enforce HTTPS** once the check passes.

On GitHub's free plan, Pages needs the repository to be public.

## Releasing a new app version

1. Replace `downloads/Team-Planner.exe` and `downloads/Team-Planner-Mac.zip`, keeping the same file names.
2. Update the sizes and SHA-256 checksums on the Download tab in `index.html`. To get a checksum:
   - Windows: `certutil -hashfile Team-Planner.exe SHA256`
   - Mac/Linux: `shasum -a 256 Team-Planner-Mac.zip`
3. Update any screenshots in `images/` that changed, keeping their alt text accurate.
4. If the app starts collecting different data, update `privacy.html` (and its "last updated" date) before publishing.

Files on GitHub Pages must be under 100 MB each.

## Licences

The Exo 2 font is under the SIL Open Font License (`fonts/OFL.txt`); other third-party notices are in `LICENSES.txt`. Pokémon names and related marks belong to their owners; see the disclaimer above.
