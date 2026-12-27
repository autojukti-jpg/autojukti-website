// ─── সব text, link ও data এখানে। Change করতে শুধু এই file edit করো। ───
export const site = {
  name: "AutoJukti",
  url: "https://autojukti.com",
  tagline: "AutoJukti — Smart Automation for Smart Business!",
  email: "autojukti@gmail.com",
  // নিচের দুইটা দিলে "DM Us Now" সরাসরি Messenger-এ যাবে এবং WhatsApp button দেখাবে।
  messengerUrl: "https://m.me/atuojukt",
  whatsappNumber: "", // e.g. "8801XXXXXXXXX" (country code সহ, + ছাড়া)
  studentTools: "https://frugal-lightcoral-mouse-30.hostingersite.com/",
  about:
    "AutoJukti is an AI automation agency. We build automation systems that answer customers, capture leads, and follow up automatically — so a business keeps working even while the owner sleeps.",
  pricing:
    "Every business is different, so every system is priced after a free consultation. Message us and we will quote honestly — no hidden charges.",
};

// url খালি থাকলে নামটা দেখাবে কিন্তু click হবে না।
export const socials = [
  { name: "Facebook", short: "f", url: "https://www.facebook.com/atuojukt" },
  { name: "LinkedIn", short: "in", url: "https://www.linkedin.com/company/auto-jukti/" },
  { name: "Instagram", short: "ig", url: "https://www.instagram.com/autojukti/" },
  { name: "YouTube", short: "yt", url: "https://www.youtube.com/@AutoJukti" },
  { name: "X", short: "x", url: "https://x.com/Autojukti" },
];

export const dmHref =
  site.messengerUrl || `mailto:${site.email}?subject=${encodeURIComponent("Hello AutoJukti")}`;

export const nav = [
  ["Home", "/"],
  ["Services", "/services"],
  ["Work", "/work"],
  ["Blog", "/blog"],
  ["About", "/about"],
  ["Get a Quote", "/pricing"],
  ["Contact", "/contact"],
] as const;

export type Faq = [q: string, a: string];
export type Service = {
  slug: string;
  name: string;
  short: string;
  icon: "lead" | "facebook" | "messenger" | "web" | "email";
  headline: [string, string];
  problem: string;
  benefits: string[];
  what: string[];
  who: string[];
  included: string[];
  steps: [string, string][];
  needs: string;
  faq: Faq[];
};

export const services: Service[] = [
  {
    slug: "lead-gen-automation",
    name: "Lead Gen Automation",
    short: "Capture leads from ads, comments and forms, save them automatically, and follow up instantly so no lead is lost.",
    icon: "lead",
    headline: ["No lead", "left behind."],
    problem: "Enquiries arrive in ads, comments and forms — then get lost before anyone replies.",
    benefits: ["No lead left unanswered", "One organised lead list", "Faster first replies"],
    what: [
      "People show interest in many places: an ad, a comment, a form. If nobody writes down their details and replies quickly, that interest fades.",
      "Lead Gen Automation collects those details into one list, sends the first reply immediately and tells your team who needs a personal follow-up.",
    ],
    who: ["Businesses running Facebook or Instagram ads", "Coaching centres, clinics, real estate and service providers", "Online shops that get enquiries in comments and inbox"],
    included: ["Lead capture from ads, comments and forms", "One organised lead list (for example a sheet or CRM)", "Instant first reply to each new lead", "Follow-up reminders", "Notification to your team", "Testing and handover guidance"],
    steps: [["Find the sources", "We list every place your customers reach you."], ["Design the lead list", "We decide which details you really need."], ["Connect and test", "We connect the sources and test with sample leads."], ["Go live", "New leads are saved and answered automatically."]],
    needs: "Access to the pages, ad account or forms that bring you enquiries.",
    faq: [["Do I need to run ads?", "No. Comments, inbox messages and website forms can be sources too."], ["Where are the leads saved?", "We agree on this with you — usually a spreadsheet or a CRM that your team can open easily."], ["Will it guarantee more sales?", "No honest agency can guarantee that. It makes sure enquiries are saved and answered, and your team does the selling."]],
  },
  {
    slug: "facebook-automation",
    name: "Facebook Automation",
    short: "Auto-reply to comments and messages, keyword-to-DM flows, and lead capture from Facebook Pages.",
    icon: "facebook",
    headline: ["Every comment,", "answered."],
    problem: "Interested customers comment “price?” and wait hours for an answer.",
    benefits: ["Comments answered instantly", "Keyword comments become DMs", "Leads captured from your Page"],
    what: [
      "When someone comments “price?” under your post, they are interested right now.",
      "Facebook Automation replies to comments and messages, and can send a direct message when a person uses a keyword you choose, then collect their details.",
    ],
    who: ["Facebook-first businesses and F-commerce sellers", "Pages that get many repeated questions under posts", "Teams that run offers, courses or event registrations"],
    included: ["Comment auto-replies", "Keyword-to-DM flows", "Message auto-replies", "Lead capture from your Facebook Page", "Handover to a human when needed", "Testing with your own posts"],
    steps: [["Pick keywords", "We choose the words your customers actually type."], ["Write the replies", "Friendly Bangla or English, in your brand voice."], ["Build the flow", "Comment → DM → details → saved lead."], ["Test and launch", "We test on real posts before you rely on it."]],
    needs: "Admin access to your Facebook Page and answers to your common questions.",
    faq: [["Is this allowed by Facebook?", "We build with tools that work through Meta's official platform and follow its messaging rules. Those rules can change, so we design with them in mind."], ["Can replies be in Bangla?", "Yes. Bangla, English or a mix, as your customers prefer."], ["Can I still reply myself?", "Yes. You can step into any conversation."]],
  },
  {
    slug: "messenger-automation",
    name: "Messenger Automation",
    short: "24/7 Messenger replies, FAQs, order taking, and human handover when needed.",
    icon: "messenger",
    headline: ["Your inbox,", "awake 24/7."],
    problem: "Your team answers the same inbox questions all day, and nights go unanswered.",
    benefits: ["24/7 instant replies", "Orders collected step by step", "Humans handle only special cases"],
    what: [
      "Most customers ask the same things: price, delivery, location, timing, how to order.",
      "Messenger Automation answers these at any hour, takes order details step by step and passes the chat to a person when the question needs one.",
    ],
    who: ["Online shops that take orders in Messenger", "Restaurants, salons, clinics and training centres", "Owners who are still replying late at night"],
    included: ["24/7 instant replies", "FAQ answers", "Step-by-step order taking", "Human handover", "Order or enquiry notifications", "Reply text editing guidance"],
    steps: [["Collect questions", "We gather what customers really ask."], ["Map the conversation", "We plan each path, including when to hand over."], ["Build and test", "You try it as a customer would."], ["Run it", "It answers day and night; you handle the special cases."]],
    needs: "Your product or service details, delivery rules and common questions.",
    faq: [["What if the bot cannot answer?", "It should say so and hand the chat to a person instead of guessing."], ["Does it replace my staff?", "It handles repeated questions so your people can focus on the conversations that need them."], ["Can it take orders?", "It can collect the order details and notify you to confirm."]],
  },
  {
    slug: "website-automation-system",
    name: "Website Automation System",
    short: "Smart website chat, forms, booking, and notifications connected to the business.",
    icon: "web",
    headline: ["A website that", "does the work."],
    problem: "Visitors browse your website, then leave without contacting you.",
    benefits: ["Chat, forms and booking that convert", "Instant notifications to you", "Mobile-first experience"],
    what: [
      "Many websites only show information. Visitors still have to call or message and wait.",
      "A Website Automation System lets visitors chat, send a form or request a booking, and sends the details straight to you.",
    ],
    who: ["Businesses that already have a website that is not bringing enquiries", "Service providers that need appointment requests", "New businesses that want a site with automation from day one"],
    included: ["Smart website chat", "Enquiry forms with validation", "Booking requests", "Instant notifications", "Connection to your lead list", "Mobile-first layout"],
    steps: [["Understand the goal", "What should a visitor be able to do?"], ["Plan the flow", "Chat, form or booking, and who gets notified."], ["Build and connect", "We connect it to the way you already work."], ["Test on phones", "We check the full journey on mobile."]],
    needs: "Your current website (if any) and the actions you want visitors to take.",
    faq: [["Do you build the whole website too?", "We can. Tell us what you have and what you need."], ["Will it work on phones?", "Yes, we design for phones first."], ["Who owns the site?", "We agree ownership and access clearly before work starts."]],
  },
  {
    slug: "email-automation",
    name: "Email Automation",
    short: "Welcome, follow-up and reminder email sequences that run on their own.",
    icon: "email",
    headline: ["Follow-ups that", "send themselves."],
    problem: "Follow-ups are forgotten, so warm contacts go cold.",
    benefits: ["Welcome and follow-up on autopilot", "Reminders sent on time", "No manual chasing"],
    what: [
      "Following up is easy to forget when you are busy.",
      "Email Automation sends welcome, follow-up and reminder emails at the right moment, so every contact hears from you without manual work.",
    ],
    who: ["Businesses that collect customer emails", "Course, software and service providers", "Teams that send reminders for payments, classes or appointments"],
    included: ["Welcome sequence", "Follow-up sequence", "Reminder emails", "Plain, readable templates", "Unsubscribe link in marketing emails", "Testing before launch"],
    steps: [["Choose the moments", "Sign-up, enquiry, booking and so on."], ["Write the emails", "Short, clear and useful."], ["Set the triggers", "Each email sends when its moment happens."], ["Review", "We check delivery and improve the wording."]],
    needs: "An email list collected with permission, and access to your email or domain.",
    faq: [["Which email tool do you use?", "We suggest one based on your list size and budget, and explain the cost before you choose."], ["Can emails be in Bangla?", "Yes."], ["Do you send to bought lists?", "No. We only email people who agreed to hear from you."]],
  },
];

export const team = [
  ["Md Shahriar Hossain Emon", "Co-founder & CEO", "SE", "Strategy, client relationships and final quality checks."],
  ["Md Azizul Haq", "Co-founder & CTO", "AH", "Automation architecture, integrations and technical delivery."],
  ["Piyas Roy", "Co-founder & CMO", "PR", "Marketing, content and growth channels."],
  ["Md Mridul Ahamed", "Co-founder & COO", "MA", "Operations, delivery coordination and support."],
  ["Md Jahidul Islam", "Co-founder & CFO", "JI", "Finance, pricing and business planning."],
] as const;
// আসল photo দিতে: public/team/<initials>.jpg রাখো এবং নিচে initials যোগ করো, যেমন ["SE","AH"]
export const teamPhotos: string[] = ["SE", "AH", "PR", "MA", "JI"];

export const steps: [string, string][] = [
  ["Talk to us", "Tell us about your business and where messages get stuck."],
  ["We map your process", "We write down how a customer moves from question to order."],
  ["We build & test", "We build the system and test it with you before launch."],
  ["It runs 24/7", "Replies, lead capture and follow-ups keep running."],
];

export const homeFaq: Faq[] = [
  ["What does AutoJukti actually do?", site.about],
  ["How much does it cost?", site.pricing],
  ["Do you support Bangla?", "Yes. Our team speaks Bangla, support is in Bangla, and your automated replies can be in Bangla too."],
  ["Will a bot replace my team?", "No. Automation handles repeated replies and follow-ups. A person should still take over for special or sensitive questions."],
  ["Do you have client case studies?", "Not published yet. Student Tools is our own project that you can open and try; client case studies will be added as projects complete."],
];

export const faqs: Faq[] = [
  ...homeFaq,
  ["How do we start?", `Send us a message or email ${site.email}. Tell us what your business does and which messages take the most time.`],
  ["How long does it take to build?", "It depends on the number of flows and connections. We give you an estimate after we understand your process."],
  ["Do I need technical knowledge?", "No. We set it up and show you how to use it."],
  ["Which platforms can you automate?", "Facebook Pages, Messenger, websites, forms and email are the core of our services. Ask us about other tools and we will tell you honestly if we can connect them."],
  ["Is my customer data safe?", "We ask only for the access the work needs and agree how data is stored before we build. You can ask us to remove our access at any time."],
  ["Are there third-party costs?", "Some tools (chat platforms, email services, hosting) charge their own fees. We tell you about them before you decide."],
  ["Can you guarantee more sales?", "No. We do not promise results we cannot control. We build systems that make sure messages are answered and leads are saved."],
];
