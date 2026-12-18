# MJ Lauron Portfolio

A multi-page personal portfolio website for MJ S. Lauron.

## Pages
- `index.html` redirects visitors to `home.html`.
- `home.html` contains the introduction, education, work experience, skills, and interests.
- `portfolio.html` contains Sir Cliff's five IT24 activities and selected personal projects.
- `contact.html` contains contact information and an interactive Leaflet map.

## Folder structure
```text
mj-lauron-portfolio/
├── index.html
├── home.html
├── portfolio.html
├── contact.html
├── css/
│   └── styles.css
├── js/
│   └── script.js
├── images/
└── README.md
```

## Sir Cliff's activities
1. To Do List
2. Campus Map
3. Weather App
4. OpenWeather Forecast
5. Weather Map

The activity cards link to the existing IT24A GitHub Pages website and open in a new tab.

## Map
The Contact page uses Leaflet and OpenStreetMap. It looks up the listed Manolo Fortich locations using the Nominatim geocoding service when the page loads. Search results and marker positions should be checked before submitting. The home marker is only an approximate Tankulan area marker; do not publish a precise residential address.

## Run locally
Open `index.html` in a browser, or use the VS Code Live Server extension.

## Deploy to Vercel
1. Push this project to your public GitHub repository.
2. Import the repository into Vercel.
3. Use the project root as the Root Directory.
4. No build command is required for this static HTML/CSS/JavaScript website.
5. Deploy and test the Home, Portfolio, and Contact pages.
