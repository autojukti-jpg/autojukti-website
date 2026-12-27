---
title: "How We Built Student Tools: A Free Platform for Bangladeshi Students"
description: "What is inside Student Tools, the technology behind it and the thinking that guides it."
category: "Tutorials"
date: 2026-12-27
author: "Md Azizul Haq"
---

Student Tools is our own project: a free platform for Bangladeshi students, available at [student.autojukti.com](https://student.autojukti.com). We build it and we run it. This article explains what is inside, what it is made with and the ideas behind it.

## The idea

A student’s needs are often scattered. One website calculates CGPA. Another has a CV template. Scholarship notices are in a social media post, job circulars are somewhere else, and exam preparation material is in a folder someone shared.

Student Tools brings these everyday needs into one place.

## What is inside

- **CGPA/GPA calculator** for working out results without doing the arithmetic by hand.
- **CV maker** so a student can prepare a clean CV.
- **Scholarships** in one section.
- **Jobs** for those looking for opportunities.
- **Exam preparation** to support study.
- **Leaderboard** to add some friendly motivation.
- **Book shop** for study books.

Each of these is a different kind of tool. A calculator needs quick input and a clear answer. A CV maker needs a longer form and a good result. A list of opportunities needs to be easy to scan. Treating them all the same way would make each one worse.

## The technology

We use four main tools.

**Next.js** is a framework for building websites with React. It lets us create many pages that share the same design and load efficiently.

**TypeScript** adds types to JavaScript. In simple words, the code editor can warn us about many mistakes before a student ever sees them.

**Tailwind CSS** is used for styling. It helps keep spacing, colours and layouts consistent, and makes it easier to design for small screens.

**Supabase** provides backend services such as a database and authentication, so we can spend more effort on the features students use.

## Design for the phone first

For many students, the phone is the main computer. That shapes decisions:

- Buttons must be large enough to tap comfortably.
- Forms should ask only for what is needed.
- Pages should not depend on a wide screen.
- Heavy images and unnecessary effects should be avoided, because not everyone has a fast phone or connection.

A useful habit for any project is to test on a narrow screen before admiring it on a large one.

## Keeping it honest

A platform for students has a responsibility. Information about scholarships and jobs can affect real decisions, and dates and requirements can change. Students should always confirm important details with the official source before applying or paying anything.

The same applies to calculators. Institutions can use different grading rules, so compare the result with your own institution’s system when it matters.

## Lessons that apply to business too

You may not run a student platform, but the thinking carries over to any automation or website project.

**Start with a real task.** “Calculate my CGPA” is a clear job. “Have a nice website” is not.

**Put related needs together.** People prefer not to visit five places for one goal. A business can do the same by keeping enquiry, order details and follow-up connected.

**Keep each step simple.** If someone has to learn your system before using it, many will leave.

**Keep working on it.** Launch is the start. Content goes out of date, users find confusing parts and devices change. A project needs care after it goes online.

## Try it

The best way to judge our work is to use it. Open [student.autojukti.com](https://student.autojukti.com) on your phone and try a tool. If something is confusing or broken, tell us at autojukti@gmail.com. Honest feedback is how it gets better.

And if your business has repeated work that takes too much of your day, send us a message. We will talk about what can be automated and what is better left to a person.
