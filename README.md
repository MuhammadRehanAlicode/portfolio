# Rehan — Developer Portfolio

A static portfolio with a 3D floating laptop, scroll animation and interactive
project cards. Plain HTML, CSS and JavaScript: no build step and no server.

## Files

    index.html          page content
    style.css           styling and responsive rules
    script.js           your settings (top of file), interactions, 3D scene
    assets/icons/       favicon
    assets/images/      your screenshots
    assets/models/      unused (the 3D objects are made in code)
    .nojekyll           tells GitHub Pages to serve files as they are

## Before you publish

1. **Add your details** in `CONFIG` at the top of `script.js`: email, LinkedIn,
   GitHub, and each project's `github` and `demo` links.
2. **Correct each project's `stack`.** The values there are placeholder guesses.
   Set `stackConfirmed: true` to remove the "Stack to be confirmed" label.
3. **Check the text** in `index.html`, especially the three highlight
   descriptions in the About section and the project descriptions.
4. **Optional:** add screenshots to `assets/images/` and set each `image` value.
   Until then the CSS previews are shown. They use made-up sample data, and the
   page says they are illustrations. Once all three have screenshots, remove
   that sentence (class `subtitle`) from `index.html`.

If an email address or link is left empty, clicking it shows a
"hasn't been added yet" message.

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
