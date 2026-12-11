# Rehan — Developer Portfolio

A static portfolio with a 3D floating laptop, scroll animation and a filterable
project showcase. Plain HTML, CSS and JavaScript: no build step or backend.

## Files

    index.html          page content
    style.css           styling and responsive rules
    script.js           your settings (top of file), interactions, 3D scene
    assets/icons/       favicon
    assets/projects/    verified screenshots from live project demos
    assets/models/      unused (the 3D objects are made in code)
    .nojekyll           tells GitHub Pages to serve files as they are

## Before you publish

1. **Add your contact details** in `CONFIG` at the top of `script.js`.
2. **Review project links and stacks** in the same `CONFIG` object when a
   repository or technology changes.
3. **Review project descriptions** in `index.html`; screenshot-pending covers
   are labelled and should only be replaced with authentic application captures.
4. Live demo screenshots are stored in `assets/projects/` as optimized WebP
   images and use relative paths for GitHub Pages.

Empty contact details display as "Not added yet". Project buttons are only
shown when a verified repository or live demo link is configured.

Anything in `script.js` is public once published, including your email address.

## Preview on your computer

Double-click `index.html`. You need an internet connection, because the
libraries and fonts load from CDNs.

## Publish with GitHub Pages

### Option A: in the browser

1. Sign in to GitHub and click **+ → New repository**.
2. Choose a name:
   - `your-username.github.io` publishes at `https://your-username.github.io/`
   - any other name, such as `portfolio`, publishes at
     `https://your-username.github.io/portfolio/`
3. Set it to **Public** and create it.
4. On the repository page, choose **uploading an existing file** (or
   **Add file → Upload files**).
5. Drag in the **contents** of the `portfolio` folder, not the folder itself.
   `index.html` must be at the top level of the repository. Commit the changes.
6. Open **Settings → Pages**.
7. Under **Build and deployment**, set **Source** to **Deploy from a branch**,
   choose **main** and **/ (root)**, then **Save**.
8. Wait a few minutes and refresh. The address appears at the top of that page.

`.nojekyll` is a hidden file, so your file manager may not show or upload it.
The site works without it.

### Option B: with Git

Create an empty repository on GitHub first, then run these inside `portfolio/`:

    git init
    git add .
    git commit -m "Add portfolio"
    git branch -M main
    git remote add origin https://github.com/your-username/portfolio.git
    git push -u origin main

Then follow steps 6 to 8 above.

## Contact form

A static site cannot send email by itself. The form checks the fields, then
opens the visitor's own email app with a draft (`mailto:`). The visitor still
has to press send. **Copy message** is there for people without an email app set
up.

### Connecting a form service later

A service such as Formspree can deliver messages without your own server. Check
its current limits and terms. Create a form there, then in `script.js`, inside
`initForm()`, replace the `submit` listener with:

```js
form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const draft = readMessage();
  if (!draft) return;
  status.textContent = "Sending...";
  try {
    const response = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(form)
    });
    if (!response.ok) throw new Error("Request failed");
    form.reset();
    status.textContent = "Message sent.";
  } catch (error) {
    status.textContent = "The message wasn't sent. Use Copy message and email it instead.";
  }
});
```

Also update the button text and the note under the form in `index.html`.

## Customising

| Change | Where |
| --- | --- |
| Colours and fonts | `:root` in `style.css` |
| Code typed on the laptop screen | `CODE` in `script.js` |
| 3D object colours | `COLORS` in `script.js` |
| Floating card text | `float-card` blocks in `index.html` |

## Libraries (loaded from CDNs)

Three.js 0.160.0, GSAP 3.12.5 with ScrollTrigger, Font Awesome 6.5.2,
Devicon 2.16.0 and Google Fonts. Versions are pinned so an upstream release
cannot change your site. Technology logos belong to their respective owners.

## Behaviour to know about

- The contact form sends submissions to the configured email using FormSubmit.
  On the first submission, FormSubmit sends a confirmation email to the portfolio
  owner; confirm it before expecting future messages in the inbox.
- If WebGL or Three.js is unavailable, a CSS laptop is shown instead.
- If GSAP does not load, the page shows without entrance and scroll animation.
- With "reduce motion" turned on in the operating system, animation is switched
  off and the 3D scene is drawn still.
- The 3D scene pauses when it is scrolled out of view or the tab is hidden, and
  uses fewer objects and particles on small screens.

## If something looks wrong

- **404 on GitHub Pages:** check that `index.html` is at the top level and that
  Pages is set to the `main` branch.
- **Old version showing:** wait a few minutes, then force-reload the page
  (Ctrl+Shift+R, or Cmd+Shift+R on a Mac).
- **File names** are case-sensitive on GitHub Pages.
