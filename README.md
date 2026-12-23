# UwU Weather

An open-source, install-anywhere weather PWA. Search any city (or use your location) and get current conditions, an hourly strip, a 7-day outlook, and a 15-minute precipitation nowcast — with a share card you can post straight to social.

Live at **[weather.uwuapps.org](https://weather.uwuapps.org)** · Android build on **[Google Play](https://play.google.com/store/apps/details?id=com.augystudios.weatherapp)**

![Screenshot](main-site/images/screenshot_2.png)

## Features

- **Current conditions** — temperature, feels-like, humidity, wind (speed + direction), and surface pressure
- **Air quality** — NEA's islandwide PSI and PM2.5 range in Singapore, a countrywide US AQI and PM2.5 range everywhere else, each with the reading for the place's own region (NEA's five in Singapore, compass regions elsewhere)
- **Forecasts** — next 24 hours as scrollable pills, plus a 7-day daily outlook
- **Precipitation nowcast** — 15-minute-resolution Plotly chart of what's coming
- **Smart search** — free-text queries like `Springfield, IL, US` are parsed into name / region / country
- **Geolocation** — one tap for weather where you are
- **Saved locations** — pin up to 12 places as quick chips, stored locally
- **Unit toggle** — metric (°C, km/h) ⇄ imperial (°F, mph)
- **7 themes** — glassmorphism UI with a swatch picker; applied before first paint so there's no flash
- **Share card** — render the current conditions to an image, or share to Telegram / X / WhatsApp / Facebook
- **Offline maps** — whole countries and regions at street level with 3D buildings (Malaysia with Singapore and Brunei, Taiwan, Japan, Thailand, the Netherlands, New York State and more, built monthly from OpenStreetMap), and 78 lighter city maps on every continent, from the tray's download button
- **Languages** — a language switcher in the tray; English only for now, with `i18n/en.json` ready for more
- **Installable PWA** — offline-capable service worker, app shortcuts for London, Paris, and Tokyo

## How it works

A static front end (vanilla HTML/CSS/JS — no build step, no framework) talking to two thin serverless
functions that proxy [Open-Meteo](https://open-meteo.com/).

```
main-site/
├── index.html, style.css, script.js   # the whole app
├── sw.js                              # service worker (cache-first shell)
├── manifest.json                      # PWA manifest, icons, shortcuts
├── api/
│   ├── forecast.js                    # → api.open-meteo.com/v1/forecast
│   ├── geocode.js                     # → geocoding-api.open-meteo.com/v1/search
│   └── air.js                         # → data.gov.sg PSI + PM2.5 in Singapore, Open-Meteo air quality elsewhere
└── lib/
    └── countries.js                   # country outlines + sample points, built by build-countries.mjs
```

## Liquid glass

The tray, map controls and dialogs are liquid glass, with a High and Low graphics setting in the theme
window. [`docs/liquid-glass-spec.md`](docs/liquid-glass-spec.md) says how it works and is fitted.

## Running locally

Requires Node 22 and the [Vercel CLI](https://vercel.com/docs/cli) (the `/api` routes are Vercel
serverless functions).

```bash
git clone https://github.com/augystudios/weather-app.git
cd weather-app/main-site
vercel dev
```

No API keys are required to run it. Open-Meteo is keyless, and data.gov.sg answers without
a key at a lower rate limit; set `DATA_GOV_KEY` to a data.gov.sg API key to lift it. Every
variable the site reads is listed in [`main-site/.env.example`](main-site/.env.example); copy
it to `.env.local` for `vercel dev`.

## Contributing

Issues and PRs are welcome. A few things worth knowing:

- There is no build step and no bundler. Keep it that way — plain ES modules and plain CSS.
- Themes are a single entry in the `THEMES` map in `script.js` plus a swatch button in `index.html`.
- Bump the `CACHE` constant in `sw.js` when you change cached assets, or clients will serve stale files.
- Please read the [Code of Conduct](CODE_OF_CONDUCT.md) before participating.
- Found a bug but don't want to file an issue? [Email augy@augystudios.com](mailto:augy@augystudios.com).

## Credits

- Weather and geocoding data by [Open-Meteo](https://open-meteo.com/) (CC BY 4.0)
- Singapore's PSI and PM2.5 from NEA via [data.gov.sg](https://data.gov.sg/) (Singapore Open Data Licence)
- Country outlines from [Natural Earth](https://www.naturalearthdata.com/) (public domain)
- Charts by [Plotly](https://plotly.com/javascript/), icons by [Font Awesome](https://fontawesome.com/)
- [Paxriel](https://paxriel.art/) for general coding help

## License

[MIT](LICENSE) © Augy Studios

---

[Terms](https://augystudios.com/terms) • [EULA](https://augystudios.com/eula) • [Cookies](https://augystudios.com/cookies) • [Privacy](https://augystudios.com/privacy)

Made with 💚 in [Singapore](https://www.google.com/maps/place/Singapore)
