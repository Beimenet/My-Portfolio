# Personal Developer Portfolio

A creative editorial portfolio website for an aspiring software engineer and engineering student. Built with HTML5, Vanilla JavaScript, Tailwind CSS, Node.js and Express.js.

---

## Visual Identity

| Color          | Hex       | Usage                             |
|----------------|-----------|-----------------------------------|
| Soft Mint      | `#D2E7E1` | Hero, education sections          |
| Butter Yellow  | `#F1EFC5` | About, highlight sections         |
| Chocolate Brown| `#493426` | Primary headings, dark sections   |
| Warm White     | `#FFFDF5` | Light backgrounds                 |
| Deep Espresso  | `#30251F` | Body text, contrast               |
| Muted Sage     | `#B9CFC7` | Secondary accents                 |

---

## Project Structure

```
my-portfolio/
├── public/
│   ├── index.html          # Main HTML file
│   ├── css/
│   │   ├── input.css       # Tailwind source (edit this)
│   │   └── styles.css      # Compiled output (auto-generated)
│   ├── js/
│   │   ├── main.js         # Entry point, initialises modules
│   │   ├── navigation.js   # Navbar + mobile menu
│   │   ├── animations.js   # Scroll entrance animations
│   │   └── contact.js      # Contact form + API call
│   └── images/             # Place your project images here
├── server/
│   ├── routes/
│   │   └── contact.js      # POST /api/contact
│   └── middleware/
│       └── validate.js     # express-validator rules
├── server.js               # Express server entry point
├── tailwind.config.js      # Tailwind configuration
├── package.json
├── .env.example            # Environment variable template
└── README.md
```

---

## Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm v9 or higher

---

## Installation

```bash
# 1. Clone or download the project
cd "My Portfolio"

# 2. Install dependencies
npm install

# 3. Set up environment variables
copy .env.example .env
# Then open .env and fill in your values
```

---

## Development

### Start the server

```bash
npm start
```

The site is available at `http://localhost:3000`.

For auto-restart on file changes, use:

```bash
npm run dev
```
*(Requires nodemon, which is included as a dev dependency.)*

### Rebuild CSS after editing input.css

```bash
npm run build:css
```

To watch for CSS changes automatically:

```bash
npm run watch:css
```

> Run `watch:css` and `npm run dev` in two separate terminals during development.

---

## Personalising the Site

All editable content is marked with `<!-- EDITABLE -->` comments in `public/index.html`.

Key things to update:

1. **Your name & initials** — search for `[Your Name]` and `YN.`
2. **Hero tagline** — `Engineering Student & Aspiring Developer`
3. **About section** — replace all `[Bracket]` placeholders
4. **Education** — fill in degree, university, years, high school
5. **Projects** — update titles, descriptions, tech stacks and links
6. **Skills** — replace `[Language 1]`, `[Tech 1]` etc. with actual skills
7. **Certifications** — fill in course names, platforms and years
8. **Contact** — replace `your@email.com` with your real email
9. **Social links** — update GitHub and LinkedIn `href` values
10. **Footer** — update `[Your Name]`

---

## Environment Variables

Copy `.env.example` to `.env` and configure:

| Variable           | Required | Description                                      |
|--------------------|----------|--------------------------------------------------|
| `PORT`             | No       | Server port (default: 3000)                      |
| `NODE_ENV`         | No       | `development` or `production`                    |
| `ALLOWED_ORIGINS`  | No       | Comma-separated list of allowed CORS origins     |
| `EMAIL_HOST`       | No*      | SMTP host (e.g. `smtp.gmail.com`)                |
| `EMAIL_PORT`       | No*      | SMTP port (default: `587`)                       |
| `EMAIL_USER`       | No*      | SMTP username / email address                    |
| `EMAIL_PASS`       | No*      | SMTP password or app password                    |
| `CONTACT_RECIPIENT`| No       | Where to deliver contact emails (defaults to EMAIL_USER) |

\* Email variables are optional. Without them, form submissions are logged to the console instead of emailed.

### Gmail Setup

1. Enable 2-step verification on your Google account.
2. Generate an [App Password](https://myaccount.google.com/apppasswords).
3. Use that App Password as `EMAIL_PASS` (not your regular login password).

---

## API Endpoints

### `POST /api/contact`

Submit the contact form.

**Request body (JSON):**
```json
{
  "name":    "Jane Doe",
  "email":   "jane@example.com",
  "subject": "Project collaboration",
  "message": "Hi, I'd love to work with you on..."
}
```

**Success (200):**
```json
{ "success": true, "message": "Your message has been sent!" }
```

**Validation error (422):**
```json
{
  "success": false,
  "message": "Validation failed.",
  "errors": [{ "path": "email", "msg": "Please provide a valid email address." }]
}
```

**Rate limit:** 10 requests per 15 minutes per IP.

---

## Deployment

### Render / Railway / Fly.io

1. Push the project to a GitHub repository.
2. Create a new web service pointing to your repo.
3. Set the start command to `npm start`.
4. Add all environment variables from `.env.example`.
5. The build command for CSS: `npm run build:css`.

### Manual VPS / Server

```bash
NODE_ENV=production npm start
```

Use a process manager like PM2:
```bash
npm install -g pm2
pm2 start server.js --name portfolio
pm2 save
```

Put Nginx or Caddy in front for HTTPS.

---

## Security Notes

- Helmet.js is configured with a strict Content Security Policy.
- Rate limiting prevents contact form abuse (10 req / 15 min / IP).
- Honeypot field silently discards bot submissions.
- All inputs are validated and escaped server-side with express-validator.
- Email credentials live only in environment variables — never in code.
- Body size is capped at 10 KB.

---

## License

This portfolio is personal. Feel free to use it as a starting point for your own.
