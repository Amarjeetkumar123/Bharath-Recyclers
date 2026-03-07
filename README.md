# Bharath Recyclers Website

React + Vite frontend for Bharath Recyclers.

## Local Development

```bash
npm install
npm run dev
```

## Contact Form Email (EmailJS)

The contact/enquiry form uses `@emailjs/browser` and sends messages to `info@bharathrecyclers.com`.

### 1. Add environment values

Copy `.env.example` to `.env` and fill your EmailJS keys:

```bash
cp .env.example .env
```

Required keys:

- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_ID`
- `VITE_EMAILJS_PUBLIC_KEY`

### 2. Configure EmailJS as a pass-through (no design in EmailJS)

The full branded email template is rendered in code (`src/utils/emailTemplate.js`).
Keep EmailJS template minimal:

- Set **To Email** as `{{to_email}}`
- Set **Reply To** as `{{reply_to}}`
- Set subject as:

```text
{{subject_line}}
```

- Set body as:

```html
{{{html_content}}}
```

Optional plain text part:

```text
{{text_content}}
```

The app sends these params:

- `to_email`, `reply_to`
- `subject_line`, `html_content`, `text_content`
