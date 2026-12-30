# Sangwa De Joie — Portfolio

## The one file to edit

Most future portfolio updates belong in:

`src/content/portfolio.ts`

That file contains the name, profession, contact details, biography, services,
projects, skills, education, certificates, work experience, learning list, and contact text.
You normally do not need to edit `App.tsx` or the CSS.

### Add a project

Copy one object inside `portfolio.projects`, paste it after the previous object,
and change its title, summary, features, technologies, status, and mark.

### Add education

Add an object inside `portfolio.education`:

```ts
{
  period: '2027 — 2030',
  title: 'School or university',
  detail: 'Course or qualification',
  status: 'Currently studying', // optional
}
```

### Add a certificate

Place the certificate PDF and its preview image in `src/assets/certificates`.
Import both files at the top of `src/content/portfolio.ts` (use `?url` for the PDF),
then add an object to `portfolio.certificates` with the title, issuer, issue date,
preview, PDF and verification URL. The section and its navigation link appear automatically.

### Add work experience

Add an object inside `portfolio.experience`. The entire Work Experience section
and navigation link appear automatically when this list is no longer empty.

```ts
{
  period: '2027 — Present',
  title: 'Company — Software Engineer',
  detail: 'Describe your responsibilities and results.',
}
```

### Change the portrait

Put the new image in `src/assets`, then update the first import in
`src/content/portfolio.ts`. Keeping the same filename is the easiest option.

### Change contact details

Edit the `contact` object. Keep `phone` in compact international format for the
call link and use `phoneDisplay` for the version visitors see.

## Contact form

The form opens Gmail's compose page in a new tab with your address, the subject,
and the visitor's message already filled in. If the visitor is not signed into
Gmail, Gmail asks them to sign in first. A standard `mailto:` link remains below
the button as a fallback for visitors who prefer another email application.
No form service, API key, or activation is required.

## Run locally

```bash
npm install
npm run dev
```

## Build for hosting

```bash
npm run build
```

Upload the generated `dist` folder if your hosting provider uses static files.
