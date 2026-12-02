# NSLightSoft website

Static multi-page site. No build step.

```
index.html, about.html, contact.html, privacy.html, 404.html
products/   osint-tools, browser-extensions, websites, analytics-metrics
css/        tokens, base, layout, components, responsive
js/         main.js, config.js, modules/ (layout, theme, thread, form)
assets/img/ logo.svg, favicon.svg
```

## Run locally

JavaScript uses ES modules, so open the site through a local server, not by double-clicking a file.

```
python3 -m http.server 8000
```

Then visit http://localhost:8000

## Edit

- Name, email, and product list: `js/config.js`
- Colors and fonts: `css/tokens.css`
- Header and footer: `js/modules/layout.js`
- Scroll thread: `js/modules/thread.js`
- Contact form opens the visitor's email app. Replace `js/modules/form.js` with a fetch to your backend when you have one.
