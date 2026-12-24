# ImmuneME

ImmuneME is a browser-based vaccination tracking interface for viewing vaccine records, monitoring upcoming doses and alerts, finding hospitals and clinics, booking appointments, and generating reports.

## Features

- Email or phone login interface
- Dashboard with vaccination progress and health insights
- Vaccination records and recent activity
- Hospital and clinic directory
- Appointment booking flow and upcoming appointments
- Vaccination alerts and reminders
- Report and certificate generation
- Responsive navigation for desktop and mobile
- Browser `localStorage` persistence for appointments

## Project structure

- `index.html` - application markup and embedded page styles/scripts
- `styles.css` - shared application styles
- `script.js` - application state, navigation, data, and interactive features

## Getting started

The project is a static web application and has no package installation step.

1. Clone or download this repository.
2. Open `index.html` directly in a browser, or serve the project locally:

   ```bash
   python -m http.server 8000
   ```

3. Visit `http://localhost:8000`.

## Dependencies

ImmuneME uses the following CDN-hosted libraries:

- Font Awesome
- Chart.js
- date-fns
- jsPDF
- QRCode

An internet connection may be required for these resources and for externally hosted images.

## Data and privacy

This project is a front-end demonstration and currently uses mock/sample data. Appointment data is stored in the browser with `localStorage`; it is not sent to a backend. Do not enter real personal or medical information when using this demo.
