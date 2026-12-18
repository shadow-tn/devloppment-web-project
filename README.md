# Student Hub ISETKL

A student portal for **ISET de Kélibia**: campus news, club events, timetables, useful tools, and an AI assistant, all in one place.

**Live site:** https://shadow-tn.github.io/devloppment-web-project/

## Features

- **News**: everyday student news, split into club announcements, university announcements and helpful tools.
- **Events**: upcoming workshops, club activities and campus meetups.
- **Timetables**: a study timetable and an exams calendar.
- **Helpful tools**: short guides to tools students use, such as Canva, GitHub and LinkedIn.
- **Request an announcement**: a form to submit campus news or something missing from the site. Submissions are reviewed before they are added to the News section.
- **Sboo3i, the AI assistant**: a chat widget that helps visitors find anything on the website. It uses the **Google Gemini API** through a **Cloudflare Worker**.

## Pages

| File | Description |
| --- | --- |
| `index.html` | Home page |
| `meetings.html` | News page (linked as "News" in the menu) |
| `news.html` | News section |
| `events.html` | Clubs and campus events |
| `studytm.html` | Study timetable |
| `examcl.html` | Exams calendar |
| `helpfull.html` | Helpful tools |
| `request.html` | Announcement request form |
| `success.html` | Confirmation page after a request is sent |
| `globalnpage.html` | Global page |

## Project structure

```
devloppment-web-project/
├── .github/workflows/   # GitHub Actions workflow(s)
├── assets/              # CSS, JavaScript, images and fonts
├── vendor/              # Third-party libraries
├── index.html
├── meetings.html
├── news.html
├── events.html
├── studytm.html
├── examcl.html
├── helpfull.html
├── request.html
├── success.html
├── globalnpage.html
└── .gitattributes
```

## Technologies

- HTML5, CSS3, JavaScript
- Google Gemini API (powers the Sboo3i assistant)
- Cloudflare Workers (backend proxy for the AI assistant)
- GitHub Pages (hosting)
- GitHub Actions (automation)

## How the AI assistant works

The chat widget on the site sends the visitor's message to a Cloudflare Worker. The Worker calls the Gemini API and returns the answer to the page. Because the request goes through the Worker, the API key never appears in the front-end code.

## Run locally

This is a static site, so no build step is needed.

```bash
git clone https://github.com/shadow-tn/devloppment-web-project.git
cd devloppment-web-project
python -m http.server 8000
```

Then open http://localhost:8000. You can also just open `index.html` in a browser.

The AI assistant needs the deployed Cloudflare Worker, so it only works if the Worker is reachable from where you run the site.

## Author

Made by **Mouhamed** (aka shadow), student at ISET de Kélibia.

- GitHub: [@shadow-tn](https://github.com/shadow-tn)
- Instagram: [@aka____shadow](https://instagram.com/aka____shadow)
- linkedin: [mouhamed ghaith boukadida](www.linkedin.com/in/mouhamed-ghaith-boukadida-276b38290)

## Credits

The design is based on the Edu Meeting template by [TemplateMo](https://templatemo.com). Third-party libraries in `vendor/` belong to their respective authors and are used under their own licenses.

&copy; 2026 Student Hub ISETKL. All rights reserved.
