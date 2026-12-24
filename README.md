# Resume and Bio-data Website

**Course:** BCS504L - Web Technology Lab, Assignment 1
**Student:** Harsh Raj Gupta

## Aim
To design a simple multi-page personal resume and bio-data website using HTML5, CSS3 and basic JavaScript.

## Technologies Used
- HTML5 (semantic elements: header, nav, main, section, article, footer)
- CSS3 (external stylesheet, Flexbox, CSS Grid, media queries)
- Basic JavaScript (footer year and contact-form demo message)
- jQuery is **not used** (no jQuery requirement was found; plain JavaScript is enough). If your faculty requires it, add a local copy in `js/` and tell me which feature to convert.

## Pages Included
| File | Content |
|------|---------|
| index.html | Home: name, intro, photo, buttons |
| about.html | Introduction, academics, interests, career objective |
| biodata.html | Bio-data table (colspan example) |
| education.html | Education table (rowspan example) |
| experience.html | Two internships |
| projects.html | Four projects |
| skills.html | Skills by category |
| achievements.html | Achievements and leadership |
| contact.html | Contact details and demo form |

## Folder Structure
```
resume-biodata-website/
├── index.html, about.html, biodata.html, education.html,
│   experience.html, projects.html, skills.html,
│   achievements.html, contact.html
├── css/style.css
├── js/script.js
├── images/harsh.jpeg
├── vercel.json
└── README.md
```

## How to Run Locally
No installation is needed. Double-click `index.html` to open it in a browser.
Optional: run `python -m http.server 8000` in this folder and open http://localhost:8000.

## How to Deploy on Vercel
1. Push this folder to a GitHub repository (or use the Vercel CLI).
2. Go to vercel.com, click **Add New > Project** and import the repository.
3. Framework Preset: **Other**. Leave Build Command and Output Directory empty (the site is plain static files; `vercel.json` is optional).
4. Click **Deploy**. Vercel serves `index.html` as a static site.

CLI alternative: `npm i -g vercel`, then run `vercel` inside this folder.

## To Fill In
- Profile photo: `images/harsh.jpeg` is used on the Home page.
- Fill the `[TO BE FILLED]` items (USN, date of birth, permanent address) in `biodata.html` if required.
