# xmphdalf.dev

This is my personal portfolio, live at [xmphdalf.dev](https://xmphdalf.dev).

I'm Mihir, a senior software engineer at [Techholding](https://techholding.co). I joined as an intern in 2021. I spent my first few years moving old Rails services to Node.js and React, and these days I mostly build RAG and LLM apps on AWS Bedrock.

If you want to work together or just say hi, [email me](mailto:mihirlathiya.work@gmail.com) or find me on [LinkedIn](https://www.linkedin.com/in/mihirlathiya5/).

## Want to use it yourself?

Fork it and feel free to use it. Just swap my info for yours.

**What it uses**

- Next.js and TypeScript for the site
- Payload CMS for the admin, so you can edit everything without touching code
- Postgres for the data
- Resend for password reset emails
- Railway for hosting

It comes with three designs (terminal, bold and editorial) and a blog. You pick the design in the admin.

**Run it**

You need Node 24 and a Postgres database.

```bash
cp .env.example .env   # fill in your values
npm install
npm run dev
```

Open `http://localhost:3000/admin` first, create your account and fill in your profile. The home page needs at least your name to load.

**Make it yours**

1. Search the code for `xmphdalf` and replace it with your domain. The main ones are in `src/lib/site.ts`, `src/payload.config.ts`, `next.config.ts` and `src/email/resend.ts`.
2. Replace `public/icon.svg` and `public/favicon.ico` with your own icon.
3. Deploy it with the variables from `.env.example`. For password reset emails, verify your domain in Resend first.
4. A new production database starts with my profile in it. Log in at `/admin` and replace it with yours.

In your bio, `{years}` and `{company}` fill in from your current role, so you never have to update them by hand.
