/**
 * Single source of truth for Slay with Digital.
 * Swap copy, links, and lists here (or set the matching env vars) and the
 * whole site updates. Keep copy free of em dashes per the brand voice.
 */

export const config = {
    brand: {
        name: "Slay with Digital",
        // Short wordmark used in the logo lockup ("Slay with " + accent).
        accentWord: "Digital",
        tagline: "Inside-out digital leadership",
        description:
            "Executive coaching, team workshops and digital growth strategy for CEOs, founders and senior teams. Clear the cognitive overload, build calm AI confidence, and turn it into measurable commercial growth.",
    },

    // Public URL where this site is deployed (canonical + sitemap + OG).
    siteUrl:
        process.env.NEXT_PUBLIC_SITE_URL ?? "https://slaywithdigital.com",

    // The main call to action points at a free audit quiz. Set
    // NEXT_PUBLIC_QUIZ_URL to override the hosted quiz link.
    quizUrl:
        process.env.NEXT_PUBLIC_QUIZ_URL ??
        "https://digitalsavvy.getformly.com/swdaudit",

    // Booking links. Override with env vars if the calendars change.
    links: {
        // Free clarity call (Google Calendar booking page).
        clarityCall:
            process.env.NEXT_PUBLIC_CLARITY_CALL_URL ??
            "https://calendar.app.google/T2rJBWdsvn7p5WY1A",
        // Paid 90-minute audit. Currently points at the 90-min Deep Dive calendar.
        audit90:
            process.env.NEXT_PUBLIC_AUDIT90_URL ??
            "https://calendar.app.google/bPnoG1QUithGKAnZA",
        // Optional endpoint that receives the lead-magnet form (POST JSON
        // {firstName, email}). When unset, the banner shows a button instead.
        leadFormEndpoint: process.env.NEXT_PUBLIC_LEAD_FORM_ENDPOINT ?? "",
        // Where the free 3-minute audit lives (PDF or quiz).
        freeAudit:
            process.env.NEXT_PUBLIC_FREE_AUDIT_URL ??
            "https://digitalsavvy.getformly.com/swdaudit",
    },

    // Price shown for the 90-minute audit. Change in one place.
    pricing: {
        audit90: "From £450",
    },

    contact: {
        email: "hello@SlaywithDigital.com",
        phone: "+44 7787 525 391",
    },

    social: {
        linkedin: "https://www.linkedin.com/in/yettywilliams",
    },

    founder: {
        name: "Yetty Williams",
        photo: "/yetty-williams.jpg",
    },
} as const;

/** Companies Yetty has worked at or consulted with. Shown in the marquee. */
export const companies: string[] = [
    "Google",
    "Bloomberg",
    "JPMorgan",
    "Wachovia Bank (now Wells Fargo Bank UK)",
    "PwC",
    "Nestlé",
    "Procter & Gamble",
];

/** The signature framework. The interactive grid renders these in order. */
export const sevenCs: { letter: string; title: string; copy: string }[] = [
    {
        letter: "1",
        title: "Calendar",
        copy: "Plan a quarterly content calendar so you always know what to post, and why.",
    },
    {
        letter: "2",
        title: "Creativity",
        copy: "Show up with content that is authentic to your brand and stops the scroll.",
    },
    {
        letter: "3",
        title: "Consistency",
        copy: "Turn up consistently so your audience comes to know, like, and trust you.",
    },
    {
        letter: "4",
        title: "Call to Action",
        copy: "Craft compelling calls to action that move people to take the next step.",
    },
    {
        letter: "5",
        title: "Convert",
        copy: "Turn your audience and followers into paying customers, not just likes.",
    },
    {
        letter: "6",
        title: "Captivate",
        copy: "Captivate your customers so they stay, return, and recommend you.",
    },
    {
        letter: "7",
        title: "Cross-sell",
        copy: "Cross-sell and upsell your other products and services to grow revenue.",
    },
];

export const services: { title: string; whatYouGet: string; bestFor: string }[] = [
    {
        title: "Consulting",
        whatYouGet:
            "A fully built digital media strategy: your channels, your content pillars, your content calendar, ready to hand to your team and run.",
        bestFor:
            "Businesses that need a clear strategy built for them, not a template to figure out alone.",
    },
    {
        title: "Training",
        whatYouGet:
            "Hands-on workshops that equip your team with the digital skills to execute your strategy confidently, from content creation to measuring results.",
        bestFor: "In-house teams who need practical skills, fast.",
    },
    {
        title: "Coaching",
        whatYouGet:
            "Regular 1:1 sessions focused on your digital presence, your content, and the decisions keeping you stuck, with accountability built in.",
        bestFor:
            "Business owners building their digital brand alongside everything else they are running.",
    },
    {
        title: "Mentoring",
        whatYouGet:
            "Ongoing strategic support as your business scales, so you are never making digital decisions alone.",
        bestFor:
            "Growth-stage businesses navigating new channels, platforms, or markets.",
    },
];

export const outcomes: string[] = [
    "A clear digital strategy",
    "A quarterly content calendar",
    "A system that converts followers to customers",
    "Clarity on which platforms and content types are right for your business",
    "Confidence, without the overwhelm",
];

export const testimonials: { quote: string; name: string }[] = [
    {
        quote: "An all-around amazing and helpful presentation. Of all the sessions I have joined, this offered by far the best tools and methods to actually better position my business.",
        name: "Managing Director, Financial Services Company, Ethiopia",
    },
    {
        quote: "Very insightful and thought-provoking. I loved the practicality. She helped me gain clarity on a cloudy area and gave me a roadmap to work with. I would recommend her if you need your business to stay relevant in this digital age.",
        name: "Funke Giwa",
    },
    {
        quote: "I chose to continue our mentorship because I felt that you offered me the right support. I was so happy with what you offered me during our time together on the Help to Grow program. What I particularly like about your approach to mentoring is that you are incredibly supportive, and I love the personal touch you bring. I would absolutely recommend you to anybody who is looking to scale their business.",
        name: "Jemima, Help to Grow Program Participant",
    },
];

export const credentials: string[] = [
    "Forbes Over 30 Under 50",
    "MBA, Yale School of Management",
    "Strategic Digital Media Marketing, University of Cambridge",
    "Trained in cyberpsychology",
    "Accredited coach & mentor, EMCC",
    "Business mentor, Help to Grow (UK Gov)",
    "Advisory board, Good Future Foundation UK",
];

/* ---------------------------------------------------------------------------
 * Inside-out ecosystem content (Dec 2026 blueprint)
 * ------------------------------------------------------------------------- */

export const navLinks: { href: string; label: string }[] = [
    { href: "/executive-coaching", label: "Executive Coaching" },
    { href: "/team-workshops", label: "Team Workshops & AI Readiness" },
    { href: "/digital-growth-7cs", label: "Digital Growth (The 7Cs)" },
    { href: "/about", label: "About" },
];

export const impactCards: { title: string; who: string; copy: string }[] = [
    {
        title: "Internal mastery",
        who: "You, the leader",
        copy: "Reclaim 5–10 hours of deep strategic focus each week and make calm, goal-led decisions about AI.",
    },
    {
        title: "Group alignment",
        who: "Your team",
        copy: "Spot stakeholder resistance early, support neurodiverse and neurotypical minds, and bring your team on board without friction.",
    },
    {
        title: "External effectiveness",
        who: "Your market",
        copy: "Execute your commercial digital strategy consistently and turn clarity into measurable visibility, efficiency and revenue.",
    },
];

export const roadmap: {
    step: string;
    stage: string;
    badge: string;
    title: string;
    copy: string;
    note: "audit" | string;
    cta: string;
    href: string;
}[] = [
    {
        step: "01",
        stage: "Diagnose & reclaim focus",
        badge: "Start here",
        title: "The 90-Minute Executive AI Readiness & Cognitive Friction Audit",
        copy: "Pinpoint exactly where notifications, fragmented workflows and AI hesitation are costing you leadership bandwidth. Walk away with a bespoke 1-page Executive Action Scorecard for the next 30 days.",
        note: "audit",
        cta: "Book your 90-min audit",
        href: "AUDIT90",
    },
    {
        step: "02",
        stage: "Master your inner operating system",
        badge: "Core transformation",
        title: "The AWARE Digital Leadership Programme",
        copy: "A private 6-session intensive (plus an optional leadership team workshop) that brings together cyberpsychology, behavioural science, neuro-inclusive focus systems and commercial AI readiness. Your mindset, habits and stakeholders move in the same direction.",
        note: "Available as 1-to-1 executive coaching or as an executive + leadership team bundle.",
        cta: "Explore executive coaching",
        href: "/executive-coaching",
    },
    {
        step: "03",
        stage: "Scale your external execution",
        badge: "External execution",
        title: "The 7Cs to Slay With Digital",
        copy: "With a clear-headed leader and a committed team at the helm, put our practical growth framework to work on your digital positioning, brand visibility and customer experience.",
        note: "Delivered via 90-day strategic advisory or team implementation.",
        cta: "Explore the 7Cs framework",
        href: "/digital-growth-7cs",
    },
];

export const aware: { letter: string; title: string; lens: string; copy: string }[] = [
    {
        letter: "A",
        title: "Audit attention & friction",
        lens: "Cyberpsychology & cognitive load",
        copy: "Map where notifications, fragmented platforms and passive AI reliance hijack your working memory. Cut the recovery tax of context-switching and win back uninterrupted strategic time.",
    },
    {
        letter: "W",
        title: "Widen the pause",
        lens: "Nervous-system regulation & boundaries",
        copy: "Build practical self-regulation habits and clear communication boundaries that break the reflex of instant, always-on reactivity. You lead calmly and on purpose.",
    },
    {
        letter: "A",
        title: "Assess automatic loops",
        lens: "Behavioural habit design & AI mindsets",
        copy: "Uncover the triggers and perfectionist habits behind compulsive inbox checking or over-prompting. Replace them through low-risk behavioural experiments and move into a Curious Confident AI posture.",
    },
    {
        letter: "R",
        title: "Reframe & defuse tech narratives",
        lens: "AI confidence & change psychology",
        copy: "Step back from AI imposter syndrome, fear of falling behind and tool hype. Weigh each opportunity calmly against commercial purpose, process, people, privacy and ROI.",
    },
    {
        letter: "E",
        title: "Execute values-aligned action",
        lens: "Strategic leadership architecture",
        copy: "Anchor your daily digital and AI workflows to your core leadership and personal values. Protect calendar space for deep strategy and map internal stakeholders so adoption runs smoothly and keeps trust intact.",
    },
];

export const credentialBadges: { title: string; detail: string }[] = [
    { title: "Yale MBA", detail: "Commercial & strategic rigour" },
    { title: "EMCC Accredited", detail: "Gold-standard coaching ethics & mastery" },
    { title: "Cyberpsychology Trained", detail: "Science of digital behaviour & technostress" },
    { title: "ADHD Coaching Specialist", detail: "Neuro-inclusive focus & executive function" },
];

/** Outcome headline shown on top of each testimonial card. */
export const testimonialOutcomes: string[] = [
    "Better tools to position the business",
    "Clarity and a roadmap to work with",
    "Chose to continue the mentorship",
];

export const intensiveSessions: { n: string; title: string; copy: string }[] = [
    {
        n: "1",
        title: "Audit attention & friction",
        copy: "Map your digital day: platforms, notifications, meetings and AI use. We set your baseline for deep-focus hours and name the biggest leaks.",
    },
    {
        n: "2",
        title: "Widen the pause",
        copy: "Build self-regulation habits and communication boundaries that stop always-on reactivity, starting with the moments that cost you most.",
    },
    {
        n: "3",
        title: "Assess automatic loops",
        copy: "Find the triggers behind inbox checking, over-prompting and perfectionism. Design two or three low-risk experiments to run before the next session.",
    },
    {
        n: "4",
        title: "Reframe tech narratives",
        copy: "Work through AI imposter syndrome and tool hype. Build a personal filter for AI decisions: purpose, process, people, privacy and ROI.",
    },
    {
        n: "5",
        title: "Execute values-aligned action",
        copy: "Redesign your calendar around deep strategy and map your internal stakeholders so the changes land with your team.",
    },
    {
        n: "6",
        title: "Integrate & plan the next 90 days",
        copy: "Measure progress against your baseline, lock in what worked, and set a 90-day plan for you, your team and your external growth.",
    },
];

export const intensiveIncludes: string[] = [
    "Six private 1-to-1 sessions",
    "Executive Action Scorecard and baseline measures",
    "Stakeholder map for your AI and digital changes",
    "Asynchronous support between sessions",
    "Optional leadership team workshop",
    "Corporate / HR sponsorship and direct invoicing available",
];

export const roiMatrix: { level: string; who: string; kpis: string[] }[] = [
    {
        level: "Internal",
        who: "The leader",
        kpis: [
            "Deep-focus hours per week",
            "Time from AI idea to clear decision",
            "After-hours messages and context switches",
        ],
    },
    {
        level: "Group",
        who: "The team",
        kpis: [
            "Stakeholder buy-in for agreed changes",
            "Adoption of chosen AI tools",
            "Team-reported overload",
        ],
    },
    {
        level: "External",
        who: "The market (7Cs)",
        kpis: [
            "Posting consistency against plan",
            "Visibility and engagement",
            "Leads and revenue from digital",
        ],
    },
];

export const coachingFaqs: { q: string; a: string }[] = [
    {
        q: "I'm not technical. Is this for me?",
        a: "Yes. There's no coding involved. We work on how you focus, decide and lead around technology and AI. You'll leave knowing which questions to ask your team and your suppliers.",
    },
    {
        q: "How much time does it take?",
        a: "The audit is a single 90-minute session. The intensive is six sessions, with small experiments in between that fit into your normal working week.",
    },
    {
        q: "Do you work with ADHD and neurodivergent leaders?",
        a: "Yes. I'm trained in ADHD coaching and build focus systems around how your brain works. You don't need a diagnosis to benefit, and neurotypical leaders get just as much from the approach.",
    },
    {
        q: "Can my company pay for it?",
        a: "Yes. I can invoice your organisation directly and send a short programme outline for your HR or L&D team to sign off.",
    },
    {
        q: "What happens to the audit fee if I carry on?",
        a: "It's 100% credited against the 6-session intensive if you upgrade within 14 days of your audit.",
    },
];

export const workshopModules: { title: string; copy: string }[] = [
    {
        title: "AWARE principles",
        copy: "A shared language for attention, boundaries and habits, so the whole team can name digital overload and do something about it.",
    },
    {
        title: "AI Readiness Pillars",
        copy: "A fast read of where your organisation stands on AI across purpose, process, people, privacy and ROI.",
    },
    {
        title: "Five AI Mindsets",
        copy: "Each person names their current stance toward AI, from cautious to Curious Confident, and what would move them forward.",
    },
    {
        title: "Power/Interest stakeholder mapping",
        copy: "Plot who holds influence and who has a stake, so you spot resistance early and plan the right conversation for each group.",
    },
];

export const workshopOutputs: string[] = [
    "A team AI readiness snapshot",
    "A shared stakeholder map",
    "30-day adoption actions with named owners",
];

export const hrReasons: { title: string; copy: string }[] = [
    {
        title: "Digital overload is a wellbeing issue",
        copy: "Constant notifications and tool switching drain the same attention your people need for good judgement. Cyberpsychology gives you a practical way to measure and reduce it.",
    },
    {
        title: "Change lands differently in different brains",
        copy: "Neurodivergent and neurotypical staff process change in different ways. A neuro-inclusive design means fewer people quietly opt out of new tools.",
    },
    {
        title: "Adoption follows trust",
        copy: "Stakeholder mapping turns resistance into named concerns you can answer. Teams adopt faster when they've been heard first.",
    },
];
