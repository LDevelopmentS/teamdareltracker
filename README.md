# NSLightSoft website

Static multi-page site. No build step. Open `index.html` directly or serve the folder.

```
index.html, about.html, contact.html, privacy.html, 404.html
products/   osint-tools, browser-extensions, websites, analytics-metrics
css/        tokens, base, layout, components, responsive
js/         config.js, main.js, modules/ (theme, thread, form)
assets/img/ logo.svg, favicon.svg
```

The scripts are classic scripts loaded in order with `defer`, so the site works from `file://` as well as from a server. Header and footer are plain HTML in every page.

## Edit

- Contact email: `js/config.js`
- Colors and fonts: `css/tokens.css`
- Scroll thread: `js/modules/thread.js`
- Contact form opens the visitor's email app. Replace `js/modules/form.js` with a request to your backend when you have one.
