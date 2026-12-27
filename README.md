# AutoJukti website

Next.js 15 + TypeScript + Tailwind CSS 4 (App Router). `npm run build` করলে পুরো static site `out/` folder-এ তৈরি হয়।

## চালানো
Node.js 20 বা তার নতুন version লাগবে।
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # out/
```

## Blog post যোগ করা
`content/blog/` folder-এ নতুন `.md` file রাখো। File-এর নামই URL হবে।
```md
---
title: "Post title"
description: "এক লাইনের summary"
category: "Tutorials"   # AI Automation | Facebook & Messenger | Lead Generation | Business Tips | Tutorials
date: 2027-01-15
author: "Piyas Roy"     # team-এর নাম হুবহু
featured: false
cover: ""               # optional: /blog/photo.jpg (public/blog/ এ রাখো)
---

## প্রথম heading        (## heading গুলো দিয়ে table of contents হয়)
লেখা...
```
তারপর commit করে push করলেই Vercel নতুন করে build করবে।

## Text / link / photo বদলানো
- প্রায় সব data: `src/lib/site.ts` (service, team, FAQ, email, socials)
- **Launch-এর আগে:** `messengerUrl`, `whatsappNumber`, আর Facebook / LinkedIn / Instagram-এর link বসাও।
- Team photo: `public/team/SE.jpg` (initials) রেখে `teamPhotos`-এ `"SE"` যোগ করো। চারকোনা ছবি ভালো।
- Student Tools screenshot: `public/work/`-এ ছবি রেখে `src/components/Visuals.tsx`-এর `ShotFrame`-এর placeholder-এর জায়গায় `<img>` বসাও।
- রং: `src/app/globals.css`-এর `@theme`। Home page: `src/app/page.tsx`। Animation: `src/components/Fx.tsx`।
- Domain অন্য হলে `site.url` বদলাও।

## Vercel-এ deploy
1. Code GitHub-এ push করো।
2. vercel.com → Add New → Project → repo select → Deploy (কোনো setting বদলাতে হবে না)।
3. Project → Settings → Domains → `autojukti.com` যোগ করো, Vercel যে DNS record দেখাবে সেটা domain provider-এ বসাও।
4. `student.autojukti.com` আগের project-এই থাকবে; ওটার DNS record মুছবে না।

Contact form কোনো server ব্যবহার করে না: এটা visitor-এর email app-এ draft খোলে।
