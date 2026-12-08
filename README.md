# LEANG Sivming — Portfolio

A responsive personal portfolio for LEANG Sivming built with Node.js, Express, and EJS.

## Run locally

1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Run `npm start` and open [http://localhost:3000](http://localhost:3000).

Use `npm run dev` while developing to restart the server when files change.

## Contact form email

The contact form sends email over SMTP. Set these environment variables locally or in your hosting dashboard:

| Variable | Description |
| --- | --- |
| `SMTP_HOST` | SMTP server hostname |
| `SMTP_PORT` | SMTP port (typically `465` for secure SMTP or `587` for STARTTLS) |
| `SMTP_USER` | SMTP username |
| `SMTP_PASS` | SMTP password or provider app password |
| `CONTACT_EMAIL` | Inbox that receives portfolio messages |

If these values are not configured, the form displays a setup message instead of pretending that a message was sent. The public contact email is `leangsivming5@gmail.com`.

## Deploy to Render

The included `render.yaml` configures a Node web service. Push the project to GitHub, create a new Blueprint on Render from that repository, then add the SMTP variables above in the Render dashboard if you want the contact form enabled.

## Personalize

- Update the biography, studies, and skills in `views/about.ejs`, `views/skills.ejs`, and `views/resume.ejs`.
- Edit `data/projects.json` to add or update project details.
- Update the sample writing in the `/blog` route in `app.js`.
- The resume page can be printed or saved as PDF from the browser. Replace its sample details with your actual CV before sharing it.
