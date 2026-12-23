/* AMPLIFY 2027 · Interactive learning session 1 — Foundations.
   Static page logic: EN/FR i18n, setup checklist, two skill-check quizzes,
   Claude UI hotspots, project-statement self-check, prompt builder. No backend. */
"use strict";

/* ---------------------------------------------------------------- i18n dict */
const DICT = {
en: {
  "brand.title": "AMPLIFY 2027",
  "brand.tagline": "Interactive learning session 1 · Foundations — Sightsavers",
  "nav.setup": "Course setup", "nav.slack": "Slack", "nav.claude": "Claude",
  "nav.problem": "Your project", "nav.prompt": "Perfect prompt", "nav.homework": "Homework",
  "nav.checks": "Skill checks",

  "hero.kicker": "Sightsavers · Cohort 2 · 2027",
  "hero.title": "Interactive learning session 1 — Foundations",
  "hero.lead": "Welcome to AMPLIFY. Over four months you will take one real output you need to deliver — a report, a training deck, a dashboard — and build it with AI, together with the reusable skills and prompts behind it, ending with a group presentation. This first class gets you set up on the tools, shows you how the course runs, and teaches the habit everything else is built on: writing prompts that get you what you actually want.",
  "hero.chip.freq": "Every 2 weeks", "hero.chip.dur": "90 minutes",
  "hero.chip.meet": "Google Meet", "hero.chip.count": "Class 1 of 8",
  "hero.note": "This page is part of the course. Everything here is interactive — switch languages at the top, tick the setup checklist, pass the two skill checks, and build your first prompt. Your progress is saved in your browser only.",

  "setup.h2": "1 · How the course runs",
  "pre.t": "Before Class 1: complete your project starter",
  "pre.d": "Six short questions about the real output you will build during the course. It takes about 15 minutes. Download your answers and post the file in your private Slack channel before Class 1.",
  "pre.btn": "Open the project starter",
  "seed.s1.starter": "Completed the project starter? Paste your answers into the chat right after this prompt, so the interview starts from them.",
  "setup.lead": "Four months, eight classes, one growing project. Know the rules of the road before we start.",
  "setup.meet.t": "We meet on Google Meet",
  "setup.meet.d": "Every two weeks, 90 minutes, live. You must have a Google account and be signed in — captions and live interpretation only work when you are. Join five minutes early to test your mic and camera.",
  "setup.slack.t": "Everything else happens on Slack",
  "setup.slack.d": "Materials, questions, homework, feedback — all on Slack. No email. No WhatsApp. If you write to us anywhere else, we will point you back here.",
  "setup.rhythm.t": "Every class, the same rhythm",
  "setup.rhythm.i1": "A student presents the last class's homework (10 min)",
  "setup.rhythm.i2": "The week's topic, with hands-on practice",
  "setup.rhythm.i3": "A worked \"instructor project\" demo",
  "setup.rhythm.i4": "Your next homework assignment",
  "setup.hw.t": "Homework is not optional — it is how you stay in the course",
  "setup.hw.d": "A homework assignment follows every class. Each one practices the topics we just covered and applies them to your own project. Every class opens with a student presenting their solution. You will all present during the course — homework is your ticket to the showcase.",
  "setup.banned.label": "Tools we leave at the door:",
  "setup.banned.slack": "Slack only",
  "setup.chk.t": "Set up before Class 1",
  "setup.chk.hint": "Tick as you go — progress is saved on this device and shows in the ring at the top.",
  "chk.meet": "My Google account works — I can sign in and join a Google Meet test call",
  "chk.slack": "I joined the AMPLIFY Slack workspace",
  "chk.intro": "I posted my introduction on #all-amplify",
  "chk.app": "The Claude desktop app is installed on my computer",
  "chk.login": "I can log in to Claude with my Teams account",
  "chk.project": "I opened the Projects link and found my project",


  "claude.h2": "2 · Claude — your AI teammate",
  "claude.lead": "Every student gets a Claude Teams account. Today: install, log in, find your project, and take the guided tour. In Class 2 we compare Chat, Cowork, and Code (the CLI) — the right tool for the job.",
  "claude.s1.t": "Accept the Teams invite",
  "claude.s1.d": "Your instructor sent you an invite to the AMPLIFY Claude Teams plan. Accept it with the email you gave us — that account is your course login.",
  "claude.s2.t": "Install the desktop app",
  "claude.s2.d": "Get the app for macOS or Windows from",
  "claude.s2.link": "claude.ai/download",
  "claude.s2.d2": "Mobile apps exist too — install whatever you like.",
  "claude.s3.t": "Log in and take the tour",
  "claude.s3.d": "Open the app and log in with your Teams account. Use the map below to find Projects, then run the guided tour: Claude shows you around inside your own project.",
  "tour.t": "Take the guided tour — Claude shows you around",
  "tour.hint": "About 15–20 minutes. Fill in your details, copy the prompt, then open your project in the Claude app, start a new chat and paste it. Claude takes you through five stops and waits for you after each one.",
  "tour.f.name": "Your name", "tour.ph.name": "e.g. Amina",
  "tour.f.prog": "Country or programme", "tour.ph.prog": "e.g. Niger national NTD programme",
  "tour.f.ntds": "Diseases you focus on", "tour.ph.ntds": "e.g. LF, schistosomiasis, trachoma",
  "tour.f.exp": "Experience with AI tools",
  "tour.exp0": "I have never used an AI tool", "tour.exp1": "I have tried ChatGPT or similar a few times", "tour.exp2": "I use AI tools regularly",
  "tour.stop1": "Getting around the app", "tour.stop2": "Your Team account", "tour.stop3": "Your project, and what never goes in", "tour.stop4": "Uploading a file and checking a number", "tour.stop5": "Your first artifact: a reference card",
  "tour.copy": "Copy tour prompt",
  "tour.note": "Blank fields stay as placeholders. If a button Claude mentions isn't where it says, tell it what you see — menus change between app versions.",
  "claude.rule.t": "The project rule: do your project work inside your project",
  "claude.rule.d": "We create one project for every student. Open it from Projects in the sidebar and start there whenever you touch your course project — your files, context, and best prompts stay together, so Claude gets better every week. Working on something else? The main workspace is fine.",
  "claude.next.t": "Coming in Class 2 — the right tool for the job",
  "claude.chat.d": "Ask, think, draft. A conversation in a window — what you used today.",
  "claude.cowork.d": "Hand Claude a whole task: it works in your files and apps, then reports back.",
  "claude.code.d": "Claude works directly in your terminal and project files — power tools for real builds.",
  "claude.next.note": "For today: be logged in, find Projects, poke around. Familiar beats perfect — we go deep next class.",
  "red.t": "Red lines — what never goes into Claude (or any public AI tool)",
  "red.l1": "Patient names, phone numbers, or registers that identify people",
  "red.l2": "Passwords, API keys, or credentials of any kind",
  "red.l3": "Unpublished strategy documents or confidential drafts",
  "red.safe": "Safe: published guidelines, public programme data, anonymised aggregate numbers, your own drafts.",

  "mock.t": "Find your way around — click the pulsing dots",
  "mock.side.search": "Search chats…", "mock.side.new": "+ New chat",
  "mock.side.chat1": "LF coverage table draft",
  "mock.side.chat2": "Week 1 homework questions",
  "mock.side.chat3": "Summary of programme guideline",
  "mock.side.projects": "Projects",
  "mock.side.settings": "Settings (Claude Teams)",
  "mock.spot.search.t": "Search",
  "mock.spot.search.d": "Every conversation you've had is searchable here — months from now you'll find that prompt you half-remember.",
  "mock.spot.new.t": "New chat",
  "mock.spot.new.d": "A fresh conversation. Use this in the main workspace for quick, non-project questions.",
  "mock.spot.projects.t": "Projects — your course home",
  "mock.spot.projects.d": "One project per student, created by your instructors. Your project statement, files, and reusable prompts live here. Start here for all project work.",
  "mock.spot.chat.t": "The conversation",
  "mock.spot.chat.d": "Where you prompt. Paste context, attach files, and iterate — P-T-C-F-I lives here.",
  "mock.chat.user": "Summarize this year's district coverage data for the national review…",
  "mock.chat.bot": "Here is a district-level coverage table. Two districts show coverage above 100%…",
  "mock.hint": "(Illustration — the real app looks a little different, but the parts are these.)",

  "problem.h2": "4 · Your project — a starting draft",
  "problem.lead": "You don't need a perfect project statement to start. You need something real enough to try today's prompting on — and honest enough to improve. Your project is one real output you need to deliver between 18 February and 27 May 2027 — a report, a training deck, a dashboard — built with AI, plus the reusable skills and prompts behind it. Every class in AMPLIFY sharpens the same project, so today's draft is the raw material, not the final answer.",
  "problem.sharpen.t": "It sharpens every class — you don't have to get it all now",
  "problem.sharpen.d": "Class 1 you name it. Class 2 you learn to prompt it. Classes 3–4 you connect it to your real data. Classes 5–7 you build the output, the checks, and the pitch. Class 8 you present. Each layer reveals what you were missing — so we keep the project statement draft and revisit it. Perfection now would just hide the next lesson.",
  "problem.strip1": "1 · Name it",
  "problem.strip2": "2 · Prompt it",
  "problem.strip3": "3–4 · Connect data",
  "problem.strip4": "5–8 · Build & pitch",
  "seed.t": "Find your project in three prompts",
  "seed.hint": "About 25 minutes. Run the three prompts in order, in the same Claude chat, and record what you find in the boxes here. Your answers save in this browser as you type. At the end, download your project file.",
  "seed.s1.t": "Let the AI interview you",
  "seed.s1.time": "about 15 min",
  "seed.s1.d": "This gets you talking about your actual work before you jump to how to build anything. Fill in the three boxes — they go straight into the prompt.",
  "seed.f.role": "Your role",
  "seed.f.role.ph": "e.g. M&E officer",
  "seed.f.prog": "Programme / disease",
  "seed.f.prog.ph": "e.g. trachoma elimination",
  "seed.f.place": "Country / district",
  "seed.f.place.ph": "e.g. Kenya, Turkana",
  "seed.p1": "I work as a [role] on [programme/disease] in [country/district]. I’m starting a course where I’ll use AI to build one real output I need to deliver for my job — for example a report, a training deck or a dashboard — and it must be delivered between 18 February and 27 May 2027. I haven’t chosen it yet. Interview me to help me find it. Ask me one question at a time about what I have to produce in the coming months: who it’s for, when it’s due, and which parts are slow, repetitive or hard to get right. Don’t suggest AI tools yet. After about 6 questions, stop. Then write a short summary I can copy of what the interview brought up, and name the 2–3 outputs that came up most.",
  "seed.s1.notes": "Paste Claude's summary here — what the interview brought up and the 2–3 outputs that came up most.",
  "seed.s2.t": "Turn the answers into options",
  "seed.s2.time": "about 5 min",
  "seed.p2": "Based on my answers, describe 3 possible projects I could take on, from the most modest to the most ambitious, each deliverable by 27 May 2027. For each one, write one plain sentence: what the output is, who it’s for, and what makes it hard today. Don’t suggest AI tools or how to build it yet. Then ask me which one feels most real to me.",
  "seed.s2.paste": "Paste Claude's three options here",
  "seed.s2.pick": "Which one feels most real to you?",
  "seed.s2.opt": "Option",
  "seed.s3.t": "Write your project statement",
  "seed.s3.time": "about 5 min",
  "seed.p3": "Using the option I chose, write my project statement in this form, in first person: “By Class 8, I will produce [output] for [audience] so they can [decision or action]. Today this takes [time] and is difficult because [main difficulty].” Write it plainly, without suggesting AI tools or how to build it. Then ask me if it sounds like my work.",
  "seed.s3.paste": "What did Claude say? Paste its reply — this becomes your project statement.",
  "seed.copy": "Copy prompt",
  "seed.ex.t": "Download your project file",
  "seed.ex.d": "Your instructors review this file and give you feedback. Keep it safe: in session 2 you upload it, and the next section builds on the option you chose.",
  "seed.ex.name": "Your name",
  "seed.ex.name.ph": "First and last name",
  "seed.ex.s1": "Step 1 · Interview",
  "seed.ex.s2": "Step 2 · Options",
  "seed.ex.s3": "Step 3 · Statement",
  "seed.ex.done": "done",
  "seed.ex.todo": "not finished",
  "seed.ex.btn": "Download my project file",
  "seed.ex.note": "Saves a web page (.html). Open it in any browser to check it, then post it on Slack as your homework.",
  "seed.ex.missing": "Some steps aren't finished yet — the file will show them as incomplete.",
  "seed.ex.toast": "Project file downloaded.",
  "seed.rep.title": "Project file",
  "seed.rep.sub": "Interactive learning session 1 — Foundations",
  "seed.rep.student": "Student",
  "seed.rep.date": "Exported",
  "seed.rep.prompt": "Prompt sent to Claude",
  "seed.rep.chosen": "Option chosen",
  "seed.rep.empty": "(not filled in)",
  "seed.rep.foot": "Created on amplify-course.com. Keep this file — you will upload it in session 2.",
  "seen.label": "Full page · all sections read",
  "seen.full": "all sections read",
  "seen.sections": "sections read",
  "seen.rep.t": "Page review",
  "seen.rep.note": "Marked automatically as each section of this learning page is scrolled through.",
  "seen.rep.count": "Sections read",
  "seen.rep.read": "read",
  "seen.rep.todo": "not reached",
  "skill.rep.completed": "completed",
  "seed.rep.review": "Session 1 review",
  "seed.rep.problem": "Project",
  "seed.rep.q1": "What did the interview bring up? Note the 2–3 outputs that came up most.",
  "seed.rep.q2": "Describe 3 possible projects.",
  "seed.rep.q2b": "Which option feels most real?",
  "seed.rep.q3": "What did Claude say? Paste its reply.",
  "seed.rep.statement": "Project statement",

  "prompt.h2": "3 · The art of the perfect prompt — the core skill of the course",
  "prompt.lead": "Before any tool matters, this matters. AI does not read your mind — vague in, vague out. Think of Claude as a brilliant new colleague who has never seen your programme: it needs direction, context, and a clear definition of \"done\". This section is the meat of Class 1. Take your time here.",
  "prompt.why.t": "Why prompting is the whole game",
  "prompt.why.p1": "A large language model doesn't “know” your districts, your template versions, or your deadline. It predicts the most plausible next words given what you gave it. When you leave a gap — no audience, no format, no check — it fills it with a confident guess. That's where hallucinations and generic waffle come from.",
  "prompt.chain1": "You omit detail",
  "prompt.chain2": "Model guesses",
  "prompt.chain3": "Sounds right, isn't",
  "prompt.chain4": "You ship it",
  "prompt.chain5": "Rework later",
  "prompt.why.p2": "Prompting is specifying just enough reality that the model doesn't need to invent. Persona tells it whose judgment to use; Task names the verb; Context gives the facts it cannot know; Format says what “done” looks like; Iterate is your safety net — the check you own, not the model.",
  "prompt.why.c1t": "Persona = lens",
  "prompt.why.c1d": "\"As an NTD M&E officer\" is not flattery — it steers tone, vocabulary, and what to prioritise (coverage thresholds, not generic advice).",
  "prompt.why.c2t": "Context = facts you hold",
  "prompt.why.c2d": "Audience, purpose, constraints, the data you actually have. The model never has these unless you give them.",
  "prompt.why.c3t": "Iterate = trust",
  "prompt.why.c3d": "The only reliable anti-hallucination step is yours: \"flag anything over 100%; ask me before finalising.\" Build it into the prompt.",
  "pt.P.t": "Persona",
  "pt.P.d": "Who is asking? Give the AI an expert perspective to think from.",
  "pt.P.e": "\"You are an NTD monitoring & evaluation officer…\"",
  "pt.T.t": "Task",
  "pt.T.d": "What exactly should be done? One clear verb: summarize, compare, draft, check.",
  "pt.T.e": "\"Summarize coverage by district for 2025.\"",
  "pt.C.t": "Context",
  "pt.C.d": "Why and for whom? Audience, purpose, constraints, what data you have.",
  "pt.C.e": "\"For the national programme review; aggregate district data only.\"",
  "pt.F.t": "Format",
  "pt.F.d": "How should it look? Table, bullets, one page, formal French…",
  "pt.F.e": "\"A table plus three bullets, formal.\"",
  "pt.I.t": "Iterate",
  "pt.I.d": "Was it right? Evaluate, refine, run again. Good prompting is a loop, not a wish.",
  "pt.I.e": "\"Flag coverage over 100%; ask me before finalizing.\"",
  "worked.t": "A worked example — colour-coded",
  "worked.note": "Spot the parts: persona → task → context → format → iterate. Still room to improve — \"easy-to-read format\" is vague. Say what columns you want.",
  "ba.t": "Same request, two prompts — see the difference",
  "ba.bad.label": "Vague", "ba.good.label": "Structured",
  "ph.t": "Three phrases worth memorizing",
  "ph.1": "\"Think through this with me step by step.\"",
  "ph.2": "\"That's helpful, but I need it specific to my context: …\"",
  "ph.3": "\"Ask me questions to clarify my goal and surface my assumptions — don't decide for me.\"",
  "pb2.t": "Prompt builder — write your first structured prompt",
  "pb2.hint": "Fill the five parts, watch your prompt assemble, then copy it into Claude and iterate. The defaults are just ideas — your real task beats any example.",
  "pb2.ph.P": "You are an NTD M&E officer…",
  "pb2.ph.T": "Summarize MDA coverage by district for 2025…",
  "pb2.ph.C": "For the national programme review; I have aggregate district data…",
  "pb2.ph.F": "A one-page table plus three bullets, formal…",
  "pb2.ph.I": "Flag coverage over 100% or under 65%; ask me before finalizing…",
  "pb2.copy": "Copy prompt",
  "sk.t": "Could we build a skill for the perfect prompt?",
  "sk.d": "Yes — and that is exactly the plan. A skill is a saved, reusable set of instructions you can call on demand instead of retyping. The builder above is the draft of that skill: the P-T-C-F-I anatomy plus your house rules. Today you learn it by hand.",
  "sk.d2": "In Class 2 we turn your best prompts into a real skill, hunt for existing skills (they are shared, for example, on GitHub), and you learn to tell reusable prompts from one-offs. Homework prep: bring one task you repeat every week — that is your first skill candidate.",

  
  "lab.t": "Lab — watch the output sharpen as you add detail",
  "lab.hint": "Start vague. Layer P-T-C-F-I one tap at a time and watch the mock output go from generic to usable. (No AI call — just the mechanics.)",
  "lab.chip.P": "Persona",
  "lab.chip.T": "Task",
  "lab.chip.C": "Context",
  "lab.chip.F": "Format",
  "lab.chip.I": "Iterate",
  "lab.preview.prompt": "Your prompt now:",
  "lab.output.none": "No prompt yet — add a layer above.",
  "autopsy.t": "Autopsy — three real prompts from the field",
  "autopsy.hint": "Open a case, spot what's missing, check your eye against the coach's. No typing — just diagnosis.",
  "coach.head": "AI coach feedback",
  "coach.verdict.strong": "Strong prompt",
  "coach.verdict.decent": "Decent — one fix would sharpen it",
  "coach.verdict.needs_work": "Needs work",
  "coach.rewrite.t": "Suggested rewrite",
  "coach.loading": "Checking…",
  "coach.error": "Couldn't reach the coach — try again. Your prompt is still copied below.",
  "coach.offline": "Offline demo — heuristic feedback (no AI call).",
  "free.t": "Try it on any prompt — paste what you'd actually send",
  "free.hint": "Not using the builder? Paste a real prompt from your work (or draft one from scratch) and get the same P-T-C-F-I diagnosis. AI-backed when online; heuristic offline.",
  "free.ph": "Paste or write your prompt here — e.g. 'Summarize this district report for the review meeting…'",
  "free.cta": "Check this prompt",
  "sk.t": "Could we build a skill for the perfect prompt?",

  
  "ptypes.t": "Six prompt types you'll meet (beyond P-T-C-F-I)",
  "ptypes.hint": "P-T-C-F-I is how you compose. These are flavours you'll recognise on Slack, GitHub, and in the wild — most are just P-T-C-F-I done briefly. Spot which you already use.",
  "ptypes.h.type": "Type", "ptypes.h.when": "When to use", "ptypes.h.ex": "Example",
  "ptypes.zero.t": "Zero-shot", "ptypes.zero.d": "Simple instruction, no examples. Good for one-off summaries.", "ptypes.zero.ex": "\"Summarize this article in 5 bullets.\"",
  "ptypes.few.t": "Few-shot", "ptypes.few.badge": "Try this", "ptypes.few.d": "Give 2–3 examples of the form/tone you want, then ask for the next in the same style. Your best shortcut to consistency.", "ptypes.few.ex": "\"Here are 2 example district summaries. Write a third in the same style: [District A: ...] [District B: ...]\"",
  "ptypes.instr.t": "Instructional", "ptypes.instr.d": "Direct verb + constraints (write / compare / keep under X words).", "ptypes.instr.ex": "\"Write an executive summary. Keep it under 100 words, formal French.\"",
  "ptypes.role.t": "Role-based", "ptypes.role.d": "Persona on purpose — \"as an M&E officer...\" steers lens and vocabulary.", "ptypes.role.ex": "\"You are an MBA professor preparing a lecture outline...\"",
  "ptypes.ctx.t": "Contextual", "ptypes.ctx.d": "Background + audience before the ask. That is your C.", "ptypes.ctx.ex": "\"This is for community volunteers. Rephrase in simple language.\"",
  "ptypes.sys.t": "System / Meta", "ptypes.sys.d": "Behind-the-scenes rules for tone/scope (\"always cite sources, never guess\"). You won't write these in Class 1 — but you'll recognise them in skills.", "ptypes.sys.ex": "\"Always respond formally and cite real sources. Never guess.\"",
  "ptypes.foot": "Few-shot is the gem here: paste 2 good outputs you like, add \"write the next like these.\" We'll use it in Class 2 when you turn a prompt into a reusable skill.",

  "ps.keep": "Keep shaping it", "ps.ready": "Ready to post!",
  "homework.h2": "Homework — due before Class 2",
  "homework.sub": "Four steps, all on Slack. Class 2 opens with one of you presenting.",
  "hw.1.t": "Introduce yourself on #all-amplify",
  "hw.1.d": "Name, role, country — and the output you’re building and when it’s due.",
  "hw.2.t": "Post your project statement",
  "hw.2.d": "The project file you downloaded from the activity.",
  "hw.3.t": "Reply to two classmates",
  "hw.3.d": "One thing you find interesting about their project, and one question back.",
  "hw.4.t": "Run the prompt builder on a real task",
  "hw.4.d": "Pick something you actually did this week. Build the prompt, run it in Claude (inside your project), and note what changed.",
  "hw.note": "Submissions go to your private channel, titled FirstNameLastName_Assignment1. Homework is required to stay in the course.",
  "ft2.t": "Optional: take the full Claude tour",
  "ft2.d": "Want to go further before Class 2? This longer tour adds prompting, web search and connectors, model choice, responsible use in public health, and a first NTD artifact of your own. It skims what you covered in class. Allow 45–60 minutes; you can stop and pick up the same chat later.",
  "ft2.how": "It uses the details you typed into the guided tour in section 2. Copy the prompt, open your project, start a new chat and paste it.",
  "ft2.copy": "Copy full tour prompt",
  "ft2.edit": "Edit your details",
  "ft2.preview": "See the full prompt",

  "faq.h": "Quick answers",
  "faq.q1": "What if I miss a live class?",
  "faq.a1": "Watch the recording in the module channel, do the homework anyway, and ask on Slack. Don't disappear — the course moves every two weeks.",
  "faq.q2": "What if Claude gives me something wrong?",
  "faq.a2": "Treat it as a prompt problem first: iterate (the I in P-T-C-F-I is you). Verify every number against a source. If it keeps happening, post the prompt and output on Slack — debugging prompts is a group sport.",
  "faq.q3": "Can I work in French?",
  "faq.a3": "Yes. Write to Claude and on Slack in whichever language you think in; instructors read both. (This page toggles with EN/FR at the top.)",
  "faq.q4": "Where do I find everything?",
  "faq.a4": "One place: Slack. Slides, templates, recordings, and homework feedback all live there — this page is the only exception.",

  "ft.credit": "AMPLIFY 2027 · Sightsavers · Cohort 2",
  "ft.note": "This page is itself a Class 1 demo: a plain HTML file, no backend. View its source, and bring your questions to class.",
  "ft.link2": "Download Claude",
  "ft.link3": "Slack Help Center", "ft.link4": "Google Meet Help",

  "quiz.channel.title": "Skill check — Where does it go?",
  "quiz.channel.sub": "Five messages just came in. Choose the right home for each.",
  "quiz.redline.title": "Skill check — Can this go in?",
  "quiz.redline.sub": "Five things someone wants to paste into Claude. Safe, or red line?",
  "quiz.missing.title": "Skill check — What's missing?",
  "quiz.missing.sub": "Four prompts from the field. Which P-T-C-F-I element is missing?",
  "quiz.pass": "Skill check passed",
  "q.try": "Not quite — try again.",
  "toast.copy": "Prompt copied — paste it into Claude.",
  "toast.quiz": "Nice — one skill check down.",
},

fr: {
  "brand.title": "AMPLIFY 2027",
  "brand.tagline": "Session d'apprentissage interactive 1 · Fondamentaux — Sightsavers",
  "nav.setup": "Organisation", "nav.slack": "Slack", "nav.claude": "Claude",
  "nav.problem": "Votre projet", "nav.prompt": "Prompt parfait", "nav.homework": "Devoirs",
  "nav.checks": "Tests",

  "hero.kicker": "Sightsavers · Cohorte 2 · 2027",
  "hero.title": "Session d'apprentissage interactive 1 — Fondamentaux",
  "hero.lead": "Bienvenue à AMPLIFY. Pendant quatre mois, vous prendrez un livrable réel que vous devez produire — un rapport, un support de formation, un tableau de bord — et vous le construirez avec l'IA, avec les skills et les prompts réutilisables qui le sous-tendent — jusqu'à la présentation de groupe. Ce premier cours vous installe sur les outils, vous montre comment le cours fonctionne, et vous transmet l'habitude sur laquelle tout le reste repose : écrire des prompts qui vous donnent ce que vous voulez vraiment.",
  "hero.chip.freq": "Toutes les 2 semaines", "hero.chip.dur": "90 minutes",
  "hero.chip.meet": "Google Meet", "hero.chip.count": "Cours 1 sur 8",
  "hero.note": "Cette page fait partie du cours. Tout y est interactif — changez de langue en haut, cochez la liste d'installation, réussissez les deux tests de compétences, et construisez votre premier prompt. Votre progression est enregistrée uniquement dans votre navigateur.",

  "setup.h2": "1 · Comment fonctionne le cours",
  "pre.t": "Avant le cours 1 : remplissez votre fiche de démarrage de projet",
  "pre.d": "Six questions courtes sur le livrable réel que vous construirez pendant le cours. Comptez environ 15 minutes. Téléchargez vos réponses et publiez le fichier dans votre canal Slack privé avant le cours 1.",
  "pre.btn": "Ouvrir la fiche de démarrage",
  "seed.s1.starter": "Vous avez rempli la fiche de démarrage ? Collez vos réponses dans la conversation juste après ce prompt, pour que l'entretien parte de là.",
  "setup.lead": "Quatre mois, huit cours, un projet qui grandit. Apprenez les règles de la route avant de commencer.",
  "setup.meet.t": "Nous nous retrouvons sur Google Meet",
  "setup.meet.d": "Toutes les deux semaines, 90 minutes, en direct. Vous devez avoir un compte Google et être connecté·e — les sous-titres et l'interprétation ne fonctionnent que si vous l'êtes. Rejoignez la réunion cinq minutes en avance pour tester votre micro et votre caméra.",
  "setup.slack.t": "Tout le reste se passe sur Slack",
  "setup.slack.d": "Supports, questions, devoirs, retours — tout sur Slack. Pas d'e-mail. Pas de WhatsApp. Si vous nous écrivez ailleurs, nous vous renverrons ici.",
  "setup.rhythm.t": "Chaque cours suit le même rythme",
  "setup.rhythm.i1": "Un·e étudiant·e présente les devoirs du cours précédent (10 min)",
  "setup.rhythm.i2": "Le sujet de la semaine, avec pratique",
  "setup.rhythm.i3": "Une démonstration du « projet de l'instructeur »",
  "setup.rhythm.i4": "Votre prochain devoir",
  "setup.hw.t": "Les devoirs ne sont pas facultatifs — c'est ainsi que vous restez dans le cours",
  "setup.hw.d": "Un devoir suit chaque cours. Chacun vous fait pratiquer les thèmes que nous venons de couvrir et vous les applique à votre propre projet. Chaque cours commence par la présentation des devoirs d'un·e étudiant·e. Vous présenterez tou·te·s au fil du cours — les devoirs sont votre billet pour la présentation finale.",
  "setup.banned.label": "Les outils qu'on laisse à la porte :",
  "setup.banned.slack": "Slack uniquement",
  "setup.chk.t": "À préparer avant le cours 1",
  "setup.chk.hint": "Cochez au fur et à mesure — la progression est enregistrée sur cet appareil et apparaît dans l'anneau en haut.",
  "chk.meet": "Mon compte Google fonctionne — je peux me connecter et rejoindre un appel test Google Meet",
  "chk.slack": "J'ai rejoint l'espace Slack AMPLIFY",
  "chk.intro": "J'ai publié ma présentation sur #all-amplify",
  "chk.app": "L'application de bureau Claude est installée sur mon ordinateur",
  "chk.login": "Je peux me connecter à Claude avec mon compte Teams",
  "chk.project": "J'ai ouvert le lien Projects (Projets) et trouvé mon projet",


  "claude.h2": "2 · Claude — votre coéquipier IA",
  "claude.lead": "Chaque étudiant·e reçoit un compte Claude Teams. Aujourd'hui : installer, se connecter, trouver votre projet et faire la visite guidée. Au cours 2, nous comparerons Chat, Cowork et Code (la CLI) — le bon outil pour la bonne tâche.",
  "claude.s1.t": "Acceptez l'invitation Teams",
  "claude.s1.d": "Votre instructeur vous a envoyé une invitation au plan Claude Teams d'AMPLIFY. Acceptez-la avec l'e-mail que vous nous avez donné — ce compte est votre identifiant pour le cours.",
  "claude.s2.t": "Installez l'application de bureau",
  "claude.s2.d": "Récupérez l'application pour macOS ou Windows sur",
  "claude.s2.link": "claude.ai/download",
  "claude.s2.d2": "Des applications mobiles existent aussi — installez ce que vous préférez.",
  "claude.s3.t": "Connectez-vous et faites la visite",
  "claude.s3.d": "Ouvrez l'application et connectez-vous avec votre compte Teams. Trouvez Projects grâce à la carte ci-dessous, puis lancez la visite guidée : Claude vous fait découvrir l'outil dans votre propre projet.",
  "tour.t": "Faites la visite guidée — Claude vous montre l'essentiel",
  "tour.hint": "Environ 15 à 20 minutes. Remplissez vos informations, copiez le prompt, puis ouvrez votre projet dans l'application Claude, démarrez une nouvelle conversation et collez-le. Claude vous guide à travers cinq étapes et vous attend après chacune.",
  "tour.f.name": "Votre prénom", "tour.ph.name": "ex. Amina",
  "tour.f.prog": "Pays ou programme", "tour.ph.prog": "ex. programme national MNT du Niger",
  "tour.f.ntds": "Maladies sur lesquelles vous travaillez", "tour.ph.ntds": "ex. FL, schistosomiase, trachome",
  "tour.f.exp": "Expérience des outils d'IA",
  "tour.exp0": "Je n'ai jamais utilisé d'outil d'IA", "tour.exp1": "J'ai essayé ChatGPT ou un outil similaire quelques fois", "tour.exp2": "J'utilise régulièrement des outils d'IA",
  "tour.stop1": "Se repérer dans l'application", "tour.stop2": "Votre compte Team", "tour.stop3": "Votre projet, et ce qui n'y entre jamais", "tour.stop4": "Téléverser un fichier et vérifier un chiffre", "tour.stop5": "Votre premier artefact : une fiche de référence",
  "tour.copy": "Copier le prompt de la visite",
  "tour.note": "Les champs vides restent à compléter. Si un bouton n'est pas là où Claude l'indique, dites-lui ce que vous voyez — les menus changent selon les versions.",
  "claude.rule.t": "La règle du projet : le travail du projet se fait dans votre projet",
  "claude.rule.d": "Nous créons un projet pour chaque étudiant·e. Ouvrez-le depuis Projects dans la barre latérale et commencez là chaque fois que vous touchez à votre projet du cours — vos fichiers, votre contexte et vos meilleurs prompts restent ensemble, et Claude s'améliore chaque semaine. Autre chose à faire ? L'espace principal suffit.",
  "claude.next.t": "Au cours 2 — le bon outil pour la bonne tâche",
  "claude.chat.d": "Demander, réfléchir, rédiger. Une conversation dans une fenêtre — ce que vous avez utilisé aujourd'hui.",
  "claude.cowork.d": "Confiez une tâche entière à Claude : il travaille dans vos fichiers et vos applications, puis vous rend des comptes.",
  "claude.code.d": "Claude travaille directement dans votre terminal et vos fichiers de projet — des outils puissants pour de vraies constructions.",
  "claude.next.note": "Pour aujourd'hui : connectez-vous, trouvez Projects, explorez. Être à l'aise suffit — nous approfondissons au prochain cours.",
  "red.t": "Lignes rouges — ce qui ne va jamais dans Claude (ni dans aucun outil IA public)",
  "red.l1": "Noms de patients, numéros de téléphone ou registres qui identifient des personnes",
  "red.l2": "Mots de passe, clés API ou identifiants, quel qu'ils soient",
  "red.l3": "Documents stratégiques non publiés ou brouillons confidentiels",
  "red.safe": "Autorisé : directives publiées, données publiques du programme, chiffres agrégés anonymisés, vos propres brouillons.",

  "mock.t": "Repérez-vous — cliquez sur les points qui pulsent",
  "mock.side.search": "Rechercher des discussions…",
  "mock.side.new": "+ Nouvelle discussion",
  "mock.side.chat1": "Brouillon du tableau de couverture LF",
  "mock.side.chat2": "Questions sur le devoir de la semaine 1",
  "mock.side.chat3": "Résumé d'une directive publiée",
  "mock.side.projects": "Projets",
  "mock.side.settings": "Paramètres (Claude Teams)",
  "mock.spot.search.t": "Recherche",
  "mock.spot.search.d": "Chaque conversation que vous avez eue est consultable ici — dans quelques mois, vous retrouverez ce prompt dont vous vous souvenez à moitié.",
  "mock.spot.new.t": "Nouvelle discussion",
  "mock.spot.new.d": "Une conversation neuve. Utilisez-la dans l'espace principal pour les questions rapides hors projet.",
  "mock.spot.projects.t": "Projects — votre maison pour le cours",
  "mock.spot.projects.d": "Un projet par étudiant·e, créé par vos instructeurs. Votre énoncé de projet, vos fichiers et vos prompts réutilisables vivent ici. Commencez ici pour tout le travail de projet.",
  "mock.spot.chat.t": "La conversation",
  "mock.spot.chat.d": "Là où vous écrivez vos prompts. Collez du contexte, joignez des fichiers, et itérez — le P-T-C-F-I vit ici.",
  "mock.chat.user": "Résume les données de couverture des districts de cette année pour la revue nationale…",
  "mock.chat.bot": "Voici un tableau de couverture par district. Deux districts dépassent 100 % de couverture…",
  "mock.hint": "(Illustration — la vraie application est un peu différente, mais les éléments sont ceux-là.)",

  "problem.h2": "4 · Votre projet — un premier brouillon",
  "problem.lead": "Vous n'avez pas besoin d'un énoncé de projet parfait pour commencer. Il vous faut quelque chose d'assez réel pour tester le prompting d'aujourd'hui — et d'assez honnête pour l'améliorer. Votre projet, c'est un livrable réel que vous devez remettre entre le 18 février et le 27 mai 2027 — un rapport, un support de formation, un tableau de bord — construit avec l'IA, avec les skills et les prompts réutilisables qui le sous-tendent. Chaque cours d'AMPLIFY affine le même projet ; le brouillon d'aujourd'hui est la matière première, pas la réponse finale.",
  "problem.sharpen.t": "Il s'affine à chaque cours — pas besoin de tout avoir maintenant",
  "problem.sharpen.d": "Cours 1 vous le nommez. Cours 2 vous apprenez à le prompter. Cours 3–4 vous le reliez à vos vraies données. Cours 5–7 vous construisez le livrable, les contrôles et l'argumentaire. Cours 8 vous présentez. Chaque couche révèle ce qui manquait — nous gardons donc le brouillon de l'énoncé de projet et y revenons. Vouloir la perfection maintenant cacherait la prochaine leçon.",
  "problem.strip1": "1 · Le nommer",
  "problem.strip2": "2 · Le prompter",
  "problem.strip3": "3–4 · Relier les données",
  "problem.strip4": "5–8 · Construire & pitcher",
  "seed.t": "Trouvez votre projet en trois prompts",
  "seed.hint": "Environ 25 minutes. Lancez les trois prompts dans l'ordre, dans la même conversation Claude, et notez ce que vous trouvez dans les cases ci-dessous. Vos réponses sont enregistrées dans ce navigateur au fil de la saisie. À la fin, téléchargez votre fichier projet.",
  "seed.s1.t": "Laissez l'IA vous interviewer",
  "seed.s1.time": "environ 15 min",
  "seed.s1.d": "Cela vous fait parler de votre vrai travail avant de penser à la façon de le construire. Remplissez les trois cases — elles s'insèrent directement dans le prompt.",
  "seed.f.role": "Votre rôle",
  "seed.f.role.ph": "ex. chargé·e de suivi-évaluation",
  "seed.f.prog": "Programme / maladie",
  "seed.f.prog.ph": "ex. élimination du trachome",
  "seed.f.place": "Pays / district",
  "seed.f.place.ph": "ex. Niger, Maradi",
  "seed.p1": "Je travaille comme [rôle] sur [programme/maladie] dans [pays/district]. Je commence un cours où j'utiliserai l'IA pour produire un vrai livrable dont j'ai besoin dans mon travail — par exemple un rapport, un support de formation ou un tableau de bord — à remettre entre le 18 février et le 27 mai 2027. Je ne l'ai pas encore choisi. Interviewe-moi pour m'aider à le trouver. Pose-moi une question à la fois sur ce que je dois produire dans les mois à venir : pour qui, pour quand, et quelles parties sont lentes, répétitives ou difficiles à réussir. Ne propose pas encore d'outils d'IA. Après environ 6 questions, arrête-toi. Ensuite, rédige un court résumé que je peux copier de ce que l'entretien a fait ressortir, et nomme les 2 ou 3 livrables qui sont revenus le plus.",
  "seed.s1.notes": "Collez ici le résumé de Claude — ce que l'entretien a fait ressortir et les 2 ou 3 livrables qui sont revenus le plus.",
  "seed.s2.t": "Transformez les réponses en options",
  "seed.s2.time": "environ 5 min",
  "seed.p2": "À partir de mes réponses, décris 3 projets possibles, du plus modeste au plus ambitieux, chacun réalisable d'ici le 27 mai 2027. Pour chacun, écris une phrase simple : quel est le livrable, à qui il est destiné, et ce qui le rend difficile aujourd'hui. Ne propose pas encore d'outils d'IA ni de façon de le construire. Ensuite, demande-moi lequel me paraît le plus réel.",
  "seed.s2.paste": "Collez ici les trois options de Claude",
  "seed.s2.pick": "Laquelle vous paraît la plus réelle ?",
  "seed.s2.opt": "Option",
  "seed.s3.t": "Rédigez votre énoncé de projet",
  "seed.s3.time": "environ 5 min",
  "seed.p3": "À partir de l'option que j'ai choisie, écris mon énoncé de projet sous cette forme, à la première personne : « D'ici le cours 8, je produirai [livrable] pour [public] afin qu'ils puissent [décision ou action]. Aujourd'hui, cela prend [temps] et c'est difficile parce que [principale difficulté]. » Écris-le simplement, sans proposer d'outils d'IA ni de façon de le construire. Ensuite, demande-moi si cela ressemble à mon travail.",
  "seed.s3.paste": "Qu'a dit Claude ? Collez sa réponse — cela devient votre énoncé de projet.",
  "seed.copy": "Copier le prompt",
  "seed.ex.t": "Téléchargez votre fichier projet",
  "seed.ex.d": "Vos formateurs examinent ce fichier et vous font un retour. Gardez-le : à la session 2, vous le téléversez et la section suivante s'appuie sur l'option que vous avez choisie.",
  "seed.ex.name": "Votre nom",
  "seed.ex.name.ph": "Prénom et nom",
  "seed.ex.s1": "Étape 1 · Entretien",
  "seed.ex.s2": "Étape 2 · Options",
  "seed.ex.s3": "Étape 3 · Énoncé",
  "seed.ex.done": "terminé",
  "seed.ex.todo": "à finir",
  "seed.ex.btn": "Télécharger mon fichier projet",
  "seed.ex.note": "Enregistre une page web (.html). Ouvrez-la dans n'importe quel navigateur pour la vérifier, puis publiez-la sur Slack comme devoir.",
  "seed.ex.missing": "Certaines étapes ne sont pas terminées — le fichier les indiquera comme incomplètes.",
  "seed.ex.toast": "Fichier projet téléchargé.",
  "seed.rep.title": "Fichier projet",
  "seed.rep.sub": "Session d'apprentissage interactive 1 — Fondamentaux",
  "seed.rep.student": "Participant·e",
  "seed.rep.date": "Exporté le",
  "seed.rep.prompt": "Prompt envoyé à Claude",
  "seed.rep.chosen": "Option choisie",
  "seed.rep.empty": "(non rempli)",
  "seed.rep.foot": "Créé sur amplify-course.com. Gardez ce fichier — vous le téléverserez à la session 2.",
  "seen.label": "Page entière · toutes les sections",
  "seen.full": "toutes les sections lues",
  "seen.sections": "sections lues",
  "seen.rep.t": "Revue de la page",
  "seen.rep.note": "Marqué automatiquement au fil du défilement de chaque section de cette page.",
  "seen.rep.count": "Sections lues",
  "seen.rep.read": "lue",
  "seen.rep.todo": "non atteinte",
  "skill.rep.completed": "terminés",
  "seed.rep.review": "Revue de la session 1",
  "seed.rep.problem": "Projet",
  "seed.rep.q1": "Qu'a fait ressortir l'entretien ? Notez les 2 ou 3 livrables revenus le plus souvent.",
  "seed.rep.q2": "Décrivez 3 projets possibles.",
  "seed.rep.q2b": "Quelle option vous paraît la plus réelle ?",
  "seed.rep.q3": "Qu'a dit Claude ? Collez sa réponse.",
  "seed.rep.statement": "Énoncé de projet",

  "prompt.h2": "3 · L'art du prompt parfait — la compétence clé du cours",
  "prompt.lead": "Avant qu'un outil ne compte, ceci compte. L'IA ne lit pas dans votre tête — vague en entrée, vague en sortie. Considérez Claude comme un·e collègue brillant·e qui n'a jamais vu votre programme : il lui faut une direction, du contexte et une définition claire de « terminé ». Cette section est le cœur du cours 1. Prenez-y le temps.",
  "prompt.why.t": "Pourquoi le prompting est tout le jeu",
  "prompt.why.p1": "Un grand modèle de langue ne « connaît » pas vos districts, vos versions de modèles ou votre date limite. Il prédit les prochains mots les plus plausibles vu ce que vous lui avez donné. Quand vous laissez un vide — pas de public, pas de format, pas de vérification — il le remplit avec une supposition confiante. C'est là que naissent les hallucinations et les discours génériques.",
  "prompt.chain1": "Vous omettez un détail",
  "prompt.chain2": "Le modèle devine",
  "prompt.chain3": "Semble juste, ne l'est pas",
  "prompt.chain4": "Vous l'expédiez",
  "prompt.chain5": "On retravaille plus tard",
  "prompt.why.p2": "Prompter, c'est donner juste assez de réalité pour que le modèle n'ait pas besoin d'inventer. Persona dit quel jugement adopter ; Task nomme le verbe ; Context donne les faits qu'il ne peut pas connaître ; Format dit à quoi ressemble « terminé » ; Iterate est votre filet — la vérification qui vous appartient, pas au modèle.",
  "prompt.why.c1t": "Persona = lentille",
  "prompt.why.c1d": "« En tant qu'agent S&E MNT » n'est pas de la flatterie — cela oriente le ton, le vocabulaire et quoi prioriser (seuils de couverture, pas conseils génériques).",
  "prompt.why.c2t": "Context = faits que vous détenez",
  "prompt.why.c2d": "Public, objectif, contraintes, données que vous avez vraiment. Le modèle ne les a jamais sauf si vous les donnez.",
  "prompt.why.c3t": "Iterate = confiance",
  "prompt.why.c3d": "La seule étape anti-hallucination fiable est la vôtre : « signale tout >100 % ; demande-moi avant de finaliser. » Intégrez-la au prompt.",
  "pt.P.t": "Persona",
  "pt.P.d": "Qui demande ? Donnez à l'IA un point de vue d'expert pour réfléchir.",
  "pt.P.e": "« Tu es un agent de suivi & évaluation des MNT… »",
  "pt.T.t": "Tâche",
  "pt.T.d": "Que faut-il faire exactement ? Un verbe clair : résumer, comparer, rédiger, vérifier.",
  "pt.T.e": "« Résume la couverture par district pour 2025. »",
  "pt.C.t": "Contexte",
  "pt.C.d": "Pourquoi et pour qui ? Public, objectif, contraintes, données en main.",
  "pt.C.e": "« Pour la revue nationale du programme ; données agrégées par district uniquement. »",
  "pt.F.t": "Format",
  "pt.F.d": "À quoi cela doit-il ressembler ? Tableau, puces, une page, français formel…",
  "pt.F.e": "« Un tableau et trois puces, formel. »",
  "pt.I.t": "Itérer",
  "pt.I.d": "C'était juste ? Évaluez, raffinez, relancez. Un bon prompt est une boucle, pas un vœu.",
  "pt.I.e": "« Signale les couvertures supérieures à 100 % ; demande-moi avant de finaliser. »",
  "worked.t": "Un exemple travaillé — en couleur",
  "worked.note": "Repérez les parties : persona → tâche → contexte → format → itération. On peut encore améliorer : « format facile à lire » reste vague. Dites quelles colonnes vous voulez.",
  "ba.t": "La même demande, deux prompts — voyez la différence",
  "ba.bad.label": "Vague", "ba.good.label": "Structuré",
  "ph.t": "Trois phrases à mémoriser",
  "ph.1": "« Réfléchis à ça avec moi, étape par étape. »",
  "ph.2": "« C'est utile, mais j'ai besoin que ce soit spécifique à mon contexte : … »",
  "ph.3": "« Pose-moi des questions pour clarifier mon objectif et faire émerger mes hypothèses — ne décide pas à ma place. »",
  "pb2.t": "Constructeur de prompts — écrivez votre premier prompt structuré",
  "pb2.hint": "Remplissez les cinq parties, regardez votre prompt s'assembler, puis copiez-le dans Claude et itérez. Les exemples ne sont que des idées — votre vraie tâche vaut mieux que n'importe quel exemple.",
  "pb2.ph.P": "Tu es un agent de suivi & évaluation des MNT…",
  "pb2.ph.T": "Résume la couverture CPM par district pour 2025…",
  "pb2.ph.C": "Pour la revue nationale du programme ; j'ai des données agrégées par district…",
  "pb2.ph.F": "Un tableau d'une page et trois puces, formel…",
  "pb2.ph.I": "Signale les couvertures supérieures à 100 % ou inférieures à 65 % ; demande-moi avant de finaliser…",
  "pb2.copy": "Copier le prompt",
  "sk.t": "Peut-on construire un skill pour le prompt parfait ?",
  "sk.d": "Oui — et c'est exactement le plan. Un skill est un ensemble d'instructions enregistré et réutilisable, appelable à la demande au lieu de retaper. Le constructeur ci-dessus en est l'ébauche : l'anatomie P-T-C-F-I plus vos règles de maison. Aujourd'hui, vous l'apprenez à la main.",
  "sk.d2": "Au cours 2, nous transformons vos meilleurs prompts en un vrai skill, nous cherchons des skills existants (ils sont partagés, par exemple, sur GitHub), et vous apprenez à distinguer les prompts réutilisables des prompts uniques. Préparation des devoirs : apportez une tâche que vous répétez chaque semaine — c'est votre premier candidat skill.",

  
  "lab.t": "Labo — voyez le résultat s'affiner à mesure que vous ajoutez du détail",
  "lab.hint": "Partez du vague. Ajoutez P-T-C-F-I un cran à la fois et voyez la sortie fictive passer du générique à l'utilisable. (Pas d'appel IA — juste la mécanique.)",
  "lab.chip.P": "Persona",
  "lab.chip.T": "Tâche",
  "lab.chip.C": "Contexte",
  "lab.chip.F": "Format",
  "lab.chip.I": "Itérer",
  "lab.preview.prompt": "Votre prompt maintenant :",
  "lab.output.none": "Pas encore de prompt — ajoutez une couche ci-dessus.",
  "autopsy.t": "Autopsie — trois vrais prompts du terrain",
  "autopsy.hint": "Ouvrez un cas, repérez ce qui manque, comparez à l'œil du coach. Pas de saisie — juste du diagnostic.",
  "coach.head": "Retour du coach IA",
  "coach.verdict.strong": "Prompt solide",
  "coach.verdict.decent": "Correct — un correctif l'affinerait",
  "coach.verdict.needs_work": "À retravailler",
  "coach.rewrite.t": "Réécriture suggérée",
  "coach.loading": "Vérification…",
  "coach.error": "Impossible de joindre le coach — réessayez. Votre prompt est toujours ci-dessous.",
  "coach.offline": "Démo hors ligne — retour heuristique (pas d'appel IA).",
  "free.t": "Essayez sur n'importe quel prompt — collez ce que vous enverriez vraiment",
  "free.hint": "Vous n'utilisez pas le constructeur ? Collez un vrai prompt de votre travail et obtenez le même diagnostic P-T-C-F-I. Avec IA quand en ligne ; heuristique sinon.",
  "free.ph": "Collez ou écrivez votre prompt ici — ex. « Résume ce rapport de district pour la revue… »",
  "free.cta": "Vérifier ce prompt",
  "sk.t": "Peut-on construire un skill pour le prompt parfait ?",

  
  "ptypes.t": "Six types de prompts que vous croiserez (au-delà de P-T-C-F-I)",
  "ptypes.hint": "P-T-C-F-I est comment vous composez. Ce sont des saveurs que vous reconnaîtrez sur Slack, GitHub et ailleurs — la plupart ne sont que du P-T-C-F-I bref. Repérez ceux que vous utilisez déjà.",
  "ptypes.h.type": "Type", "ptypes.h.when": "Quand l'utiliser", "ptypes.h.ex": "Exemple",
  "ptypes.zero.t": "Zero-shot", "ptypes.zero.d": "Instruction simple, sans exemples. Idéal pour un résumé ponctuel.", "ptypes.zero.ex": "\"Résume cet article en 5 puces.\"",
  "ptypes.few.t": "Few-shot", "ptypes.few.badge": "Essayez", "ptypes.few.d": "Donnez 2–3 exemples de la forme/ton souhaité, puis demandez le suivant dans le même style. Votre meilleur raccourci vers la cohérence.", "ptypes.few.ex": "\"Voici 2 résumés de district exemples. Rédigez un troisième dans le même style : [District A : ...] [District B : ...]\"",
  "ptypes.instr.t": "Instructionnel", "ptypes.instr.d": "Verbe direct + contraintes (rédiger / comparer / en moins de X mots).", "ptypes.instr.ex": "\"Rédigez un résumé exécutif. Tenez en moins de 100 mots, français formel.\"",
  "ptypes.role.t": "Basé sur le rôle", "ptypes.role.d": "Persona à dessein — « en tant qu'agent S&E... » oriente la perspective et le vocabulaire.", "ptypes.role.ex": "\"Vous êtes un professeur de MBA préparant un plan de cours...\"",
  "ptypes.ctx.t": "Contextuel", "ptypes.ctx.d": "Contexte + public avant la demande. C'est votre C.", "ptypes.ctx.ex": "\"Ceci est pour des volontaires communautaires. Reformulez en langage simple.\"",
  "ptypes.sys.t": "Système / Méta", "ptypes.sys.d": "Règles en arrière-plan pour le ton/la portée (« toujours citer les sources, ne jamais deviner »). Vous n'écrirez pas cela en cours 1 — mais vous les reconnaîtrez dans les skills.", "ptypes.sys.ex": "\"Toujours répondre formellement et citer des sources réelles. Ne jamais deviner.\"",
  "ptypes.foot": "Le few-shot est la pépite : collez 2 bons résultats que vous aimez, ajoutez « rédige le suivant comme ceux-ci ». Nous l'utiliserons en cours 2 pour transformer un prompt en skill réutilisable.",

  "ps.keep": "Continuez à le façonner", "ps.ready": "Prêt à publier !",
  "homework.h2": "Devoirs — à rendre avant le cours 2",
  "homework.sub": "Quatre étapes, toutes sur Slack. Le cours 2 commence par la présentation de l'un ou de l'une d'entre vous.",
  "hw.1.t": "Présentez-vous sur #all-amplify",
  "hw.1.d": "Nom, rôle, pays — et le livrable que vous construisez, avec sa date de remise.",
  "hw.2.t": "Publiez votre énoncé de projet",
  "hw.2.d": "Le fichier projet que vous avez téléchargé à l'issue de l'activité.",
  "hw.3.t": "Répondez à deux camarades",
  "hw.3.d": "Une chose qui vous intéresse dans leur projet, et une question en retour.",
  "hw.4.t": "Testez le constructeur de prompts sur une vraie tâche",
  "hw.4.d": "Choisissez quelque chose que vous avez vraiment fait cette semaine. Construisez le prompt, exécutez-le dans Claude (dans votre projet), et notez ce qui change.",
  "hw.note": "Les remises vont dans votre canal privé, avec le titre PrenomNom_Devoir1. Les devoirs sont obligatoires pour rester dans le cours.",
  "ft2.t": "Facultatif : faites la visite complète de Claude",
  "ft2.d": "Envie d'aller plus loin avant le cours 2 ? Cette visite plus longue ajoute l'écriture de prompts, la recherche web et les connecteurs, le choix du modèle, l'usage responsable en santé publique, et un premier artefact MNT bien à vous. Elle passe vite sur ce que vous avez vu en cours. Comptez 45 à 60 minutes ; vous pouvez vous arrêter et reprendre la même conversation plus tard.",
  "ft2.how": "Elle reprend les informations saisies dans la visite guidée de la section 2. Copiez le prompt, ouvrez votre projet, démarrez une nouvelle conversation et collez-le.",
  "ft2.copy": "Copier le prompt de la visite complète",
  "ft2.edit": "Modifier vos informations",
  "ft2.preview": "Voir le prompt complet",

  "faq.h": "Réponses rapides",
  "faq.q1": "Que faire si je manque un cours en direct ?",
  "faq.a1": "Regardez l'enregistrement dans le canal du module, faites le devoir quand même, et demandez sur Slack. Ne disparaissez pas — le cours avance toutes les deux semaines.",
  "faq.q2": "Que faire si Claude me donne quelque chose de faux ?",
  "faq.a2": "Traitez-le d'abord comme un problème de prompt : itérez (le I du P-T-C-F-I, c'est vous). Vérifiez chaque chiffre à la source. Si cela persiste, publiez le prompt et le résultat sur Slack — déboguer les prompts est un sport d'équipe.",
  "faq.q3": "Puis-je travailler en français ?",
  "faq.a3": "Oui. Écrivez à Claude et sur Slack dans la langue dans laquelle vous pensez ; les instructeurs lisent les deux. (Cette page se bascule avec EN/FR en haut.)",
  "faq.q4": "Où trouver tout ?",
  "faq.a4": "À un seul endroit : Slack. Diapositives, modèles, enregistrements et retours sur les devoirs y vivent — cette page est la seule exception.",

  "ft.credit": "AMPLIFY 2027 · Sightsavers · Cohorte 2",
  "ft.note": "Cette page est elle-même une démo du cours 1 : un simple fichier HTML, sans serveur. Regardez son code source et apportez vos questions en classe.",
  "ft.link2": "Télécharger Claude",
  "ft.link3": "Centre d'aide Slack", "ft.link4": "Aide Google Meet",

  "quiz.channel.title": "Test de compétences — Où va ce message ?",
  "quiz.channel.sub": "Cinq messages viennent d'arriver. Choisissez la bonne maison pour chacun.",
  "quiz.redline.title": "Test de compétences — Peut-on l'envoyer ?",
  "quiz.redline.sub": "Cinq choses que quelqu'un veut coller dans Claude. Autorisé, ou ligne rouge ?",
  "quiz.missing.title": "Test de compétences — Qu'est-ce qui manque ?",
  "quiz.missing.sub": "Quatre prompts du terrain. Quel élément du P-T-C-F-I manque ?",
  "quiz.pass": "Test réussi",
  "q.try": "Pas tout à fait — réessayez.",
  "toast.copy": "Prompt copié — collez-le dans Claude.",
  "toast.quiz": "Bravo — un test de compétences de moins.",
},
};

/* ---------------------------------------------------------------- data (bilingual) */
const L = () => S.lang;
const bi = (en, fr) => ({ en, fr });

const TIMELINE = [
  bi("Named", "Nommé"),
  bi("Sharper", "Affiné"),
  bi("Organized", "Organisé"),
  bi("Connected", "Connecté"),
  bi("Decisive", "Décisif"),
  bi("Pitched", "Argumenté"),
  bi("Presented", "Présenté"),
  bi("Reflected", "Repensé"),
];
const TIMELINE_D = [
  bi("You post it on Slack; the whole cohort knows what you're solving.", "Vous le publiez sur Slack ; toute la cohorte sait ce que vous résolvez."),
  bi("Refine it by prompting; find or build your first skill.", "Vous l'affinez avec des prompts ; vous trouvez ou construisez votre premier skill."),
  bi("A knowledge notebook gathers everything around it.", "Un carnet de connaissances rassemble tout ce qui l'entoure."),
  bi("Connectors reach your real data.", "Des connecteurs accèdent à vos données réelles."),
  bi("A data-to-action framework drives it.", "Un cadre « des données à l'action » le fait avancer."),
  bi("You draft the pitch of your solution.", "Vous rédigez l'argumentaire de votre solution."),
  bi("Showcase-ready, with dashboards.", "Prêt pour la présentation finale, avec des tableaux de bord."),
  bi("Blind spots closed; you know what comes next.", "Les angles morts sont comblés ; vous savez ce qui vient ensuite."),
];
const TL_CLASS = bi("Class", "Cours");
const TL_TODAY = bi("today", "aujourd'hui");

const WORKED = [
  ["P", bi("You are an NTD monitoring and evaluation officer.", "Tu es un agent de suivi et évaluation des maladies tropicales négligées (MNT).")],
  ["T", bi("I want to show the progress of our LF programme over the past 5 years.", "Je veux montrer les progrès de notre programme de filariose lymphatique sur les 5 dernières années.")],
  ["C", bi("I have data on baseline endemicity, MDA rounds by implementation unit (IU), coverage by IU and round, and total rounds with effective coverage. This is for the national programme review.", "J'ai des données sur l'endémicité de référence, les cycles de chimioprévention (CPM) par unité d'implémentation (UI), la couverture par UI et par cycle, et le nombre total de cycles avec couverture efficace. C'est pour la revue nationale du programme.")],
  ["F", bi("Produce a table showing year-by-year progress in an easy-to-read format, plus a dataset I can use for a map.", "Produis un tableau des progrès année par année, facile à lire, plus un jeu de données utilisable pour une carte.")],
  ["I", bi("Before finalizing, double-check that IU counts are consistent across years and flag anything that looks off.", "Avant de finaliser, revérifie que le nombre d'UI est cohérent d'une année à l'autre et signale tout ce qui semble étrange.")],
];

const BA_BAD_PROMPT = bi("How can AI help my NTD programme?", "Comment l'IA peut-elle aider mon programme MNT ?");
const BA_GOOD_PROMPT = [
  ["P", bi("You are an NTD M&E officer for the national programme.", "Tu es un agent de suivi & évaluation des MNT pour le programme national.")],
  ["T", bi("Summarize 2025 MDA coverage by district and flag districts below the 65% effective-coverage threshold.", "Résume la couverture CPM 2025 par district et signale les districts sous le seuil de couverture efficace de 65 %.")],
  ["C", bi("I have the district workbook with aggregate numbers. This goes to the annual programme review; no patient-level data.", "J'ai le classeur des districts avec des chiffres agrégés. C'est pour la revue annuelle du programme ; pas de données au niveau des patients.")],
  ["F", bi("One table: district, coverage %, flag. Then 3 bullets for the review. In French.", "Un tableau : district, couverture %, signal. Puis 3 puces pour la revue. En français.")],
  ["I", bi("Check every district against last year before finalizing; ask me if any number looks impossible.", "Compare chaque district à l'an dernier avant de finaliser ; demande-moi si un chiffre semble impossible.")],
];
const BA_GENERIC_TITLE = bi("Typical output", "Réponse typique");
const BA_GENERIC = [
  bi("\"AI can streamline your data workflows and automate your reporting…\"", "« L'IA peut fluidifier vos flux de données et automatiser votre reporting… »"),
  bi("\"Consider adopting a dashboard tool for insights…\"", "« Pensez à adopter un outil de tableau de bord pour vos analyses… »"),
  bi("Generic, unattributed — nothing about your districts, your data, or your report.", "Générique, sans source — rien sur vos districts, vos données ou votre rapport."),
];
const BA_GOOD_TITLE = bi("What the structured prompt gets you", "Ce que le prompt structuré vous obtient");
const BA_GOOD = [
  bi("A table of all districts, with the ones below 65% flagged — ready for the review.", "Un tableau de tous les districts, ceux sous 65 % signalés — prêt pour la revue."),
  bi("In French, in your programme's vocabulary, right length for one slide.", "En français, dans le vocabulaire de votre programme, à la bonne longueur pour une diapositive."),
  bi("Checked against last year: a 112% coverage district surfaced before it reached a partner.", "Vérifié par rapport à l'an dernier : un district à 112 % de couverture repéré avant d'atteindre un partenaire."),
];

const BUILDER_LABELS = {
  P: { label: bi("Persona:", "Persona :"), empty: bi("( Persona — who is asking? )", "( Persona — qui demande ? )") },
  T: { label: bi("Task:", "Tâche :"), empty: bi("( Task — what exactly? )", "( Tâche — quoi exactement ? )") },
  C: { label: bi("Context:", "Contexte :"), empty: bi("( Context — why and for whom? )", "( Contexte — pourquoi et pour qui ? )") },
  F: { label: bi("Format:", "Format :"), empty: bi("( Format — how should it look? )", "( Format — à quoi cela doit-il ressembler ? )") },
  I: { label: bi("Before finalizing:", "Avant de finaliser :"), empty: bi("( Iterate — your checks and loop )", "( Itérer — vos vérifications et votre boucle )") },
};


const LAB_BASE = bi("How can AI help my NTD programme?", "Comment l'IA peut-elle aider mon programme MNT ?");
const LAB_LAYERS = {
  P: bi("You are an NTD M&E officer for the national programme.", "Tu es un·e agent·e de S&E des MNT pour le programme national."),
  T: bi("Summarize 2025 MDA coverage by district and flag districts below 65%.", "Résume la couverture CPM 2025 par district et signale les districts sous 65 %."),
  C: bi("I have the district workbook with aggregate numbers. This goes to the annual review; no patient-level data.", "J'ai le classeur des districts avec des chiffres agrégés. C'est pour la revue annuelle ; pas de données patients."),
  F: bi("One table: district, coverage %, flag — then 3 bullets for the review. In French.", "Un tableau : district, couverture %, signal — puis 3 puces pour la revue. En français."),
  I: bi("Check every district against last year before finalising; ask me if any number looks impossible.", "Compare chaque district à l'an dernier avant de finaliser ; demande-moi si un chiffre semble impossible."),
};
const LAB_OUTPUTS = {
  0: bi(["Generic advice: \"AI can streamline your data…\"", "No district, no number, no table — nothing to ship."], ["Conseil générique : « L'IA peut fluidifier vos données… »", "Aucun district, aucun chiffre, aucun tableau — rien à livrer."]),
  1: bi(["A bit more focused, still guessing your format and thresholds.", "The model picks a tone but you still can't paste the result."], ["Un peu plus ciblé, mais le modèle devine encore votre format et vos seuils.", "Le modèle choisit un ton, mais vous ne pouvez toujours pas livrer le résultat."]),
  2: bi(["A table appears, but without context the numbers aren't trusted.", "You can see the shape of the answer, but will check everything by hand anyway."], ["Un tableau apparaît, mais sans contexte les chiffres ne sont pas fiables.", "Vous voyez la forme de la réponse, mais vous revérifierez tout à la main."]),
  3: bi(["Now the audience and purpose are clear — the answer uses your programme's language.", "Coverage thresholds appear, but format is still vague."], ["Le public et l'objectif sont clairs — la réponse utilise le langage de votre programme.", "Les seuils de couverture apparaissent, mais le format reste vague."]),
  4: bi(["Columns, language, and length match the review. Ready to paste near-final.", "Add the iterate check and it's shippable."], ["Colonnes, langue et longueur correspondent à la revue. Prêt à coller en quasi-définitif.", "Ajoutez la boucle de vérification et c'est livrable."]),
  5: bi(["Table + flags + 3 bullets, in French, verified against last year — flagged 112% before it reached a partner.", "Ship with confidence; the loop is built in."], ["Tableau + signaux + 3 puces, en français, vérifié vs l'an dernier — 112 % signalé avant d'atteindre un partenaire.", "Livrez en confiance ; la boucle est intégrée."]),
};

const AUTOPSY = [
  {
    q: bi("“Clean my data.”", "« Nettoie mes données. »"),
    prompt: bi("Clean my data. The file is attached.", "Nettoie mes données. Le fichier est joint."),
    missing: "T",
    why: bi("Persona is implied, but what does “clean” mean here? Deduplicate? Fix 112% coverage? Recode district names? No verb, no “done”. The model will pick the cheapest reading.", "Le persona est implicite, mais que veut dire « nettoyer » ? Dédupliquer ? Corriger 112 % de couverture ? Recoder les districts ? Pas de verbe, pas de « terminé ». Le modèle choisira la lecture la plus simple."),
    fix: bi("Add one verb and one check: “Find coverage >100% or <65%, flag the rows, and list what you changed before finalising.”", "Ajoutez un verbe et une vérification : « Trouve les couvertures >100 % ou <65 %, signale les lignes et liste ce que tu as changé avant de finaliser. »"),
  },
  {
    q: bi("“You are an NTD expert. I have 38 district Excel files, two templates, 9 WhatsApp photos, for the national review in 2 weeks.”", "« Tu es un expert MNT. J'ai 38 fichiers Excel de district, deux modèles, 9 photos WhatsApp, pour la revue nationale dans 2 semaines. »"),
    prompt: bi("You are an NTD expert. I have 38 district Excel files (two template versions), 9 WhatsApp photos of paper forms, phone call notes. This is for the national programme review in two weeks. Coverage thresholds are 65% effective, flag >100%.", "Tu es un expert MNT. J'ai 38 fichiers Excel de district (deux versions de modèle), 9 photos WhatsApp de fiches papier, des notes d'appels. C'est pour la revue nationale dans deux semaines. Seuils : 65 % efficace, signaler >100 %."),
    missing: "T",
    why: bi("Rich Persona + Context, but no Task — what should it actually do? Draft a plan? Build the table? List missing files? Without a verb, the model summarises and stops.", "Persona + Contexte riches, mais pas de tâche — que doit-il faire ? Rédiger un plan ? Construire le tableau ? Lister les fichiers manquants ? Sans verbe, le modèle résume et s'arrête."),
    fix: bi("Name the verb: “Compile a checklist of expected vs received files, then draft the coverage table shell I'll fill.”", "Nommez le verbe : « Dressez une checklist attendu vs reçu, puis ébauchez le squelette du tableau de couverture à remplir. »"),
  },
  {
    q: bi("“You are an NTD M&E officer for the Burkina Faso programme. Summarize 2025 MDA coverage by district. I have the district workbook. For the annual review, formal French. One table plus 3 bullets.”", "« Tu es un agent S&E des MNT du Burkina Faso. Résume la couverture CPM 2025 par district. J'ai le classeur des districts. Pour la revue annuelle, français formel. Un tableau plus 3 puces. »"),
    prompt: bi("You are an NTD M&E officer for the Burkina Faso national programme. Summarize 2025 MDA coverage by district. I have the district workbook with aggregate numbers. This goes to the annual programme review. Return one table (district, coverage %, flag) plus 3 bullets for the review, formal French.", "Tu es un agent S&E des MNT du Burkina Faso. Résume la couverture CPM 2025 par district. J'ai le classeur des districts avec des chiffres agrégés. C'est pour la revue annuelle. Rends un tableau (district, couverture %, signal) + 3 puces pour la revue, français formel."),
    missing: "I",
    why: bi("P-T-C-F all present — this already delivers. The missing piece is the safety net: no instruction to check 112% vs last year or to ask before finalising, so an error slides straight to the partner.", "P-T-C-F tous présents — ça délivre déjà. Il manque le filet de sécurité : pas d'instruction de vérifier 112 % vs l'an dernier ou de demander avant de finaliser, donc une erreur glisse jusqu'au partenaire."),
    fix: bi("Close the loop: “Before finalising, compare each district to 2024 and flag anything >100% or <65%; ask me if a number looks impossible.”", "Fermez la boucle : « Avant de finaliser, compare chaque district à 2024 et signale tout >100 % ou <65 % ; demande-moi si un chiffre semble impossible. »"),
  },
];


const CHAN_PRIV = bi("Your private channel", "Votre canal privé");
const SAFE_OPT = bi("Safe — paste away", "Autorisé — allez-y");
const REDLINE_OPT = bi("No — red line", "Non — ligne rouge");

const QUIZZES = {
channel: {
  title: "quiz.channel.title", sub: "quiz.channel.sub",
  questions: [
    { q: bi("You found a great article about AI in public health and want to share it with everyone.", "Vous avez trouvé un excellent article sur l'IA en santé publique et vous voulez le partager avec tout le monde."),
      opts: [bi("#all-amplify", "#all-amplify"), CHAN_PRIV, bi("#module-1", "#module-1")], correct: 0,
      expl: bi("Sharing helps the whole community — post it where everyone reads.", "Le partage aide toute la communauté — publiez là où tout le monde lit.") },
    { q: bi("You can't open the homework template posted this morning.", "Vous n'arrivez pas à ouvrir le modèle de devoir publié ce matin."),
      opts: [bi("#all-amplify", "#all-amplify"), CHAN_PRIV, bi("#module-1", "#module-1")], correct: 0,
      expl: bi("Probably not just you — post it publicly so anyone can help fast, and the answer helps everyone who hit the same problem.", "Ce n'est probablement pas que vous — publiez-le pour que n'importe qui aide vite, et la réponse servira à tous ceux qui ont le même problème.") },
    { q: bi("You want to submit Assignment 1.", "Vous voulez rendre le Devoir 1."),
      opts: [bi("#all-amplify", "#all-amplify"), CHAN_PRIV, bi("#module-1", "#module-1")], correct: 1,
      expl: bi("Homework uploads go to your private channel, titled FirstNameLastName_Assignment1 — not a public channel.", "Les devoirs se déposent dans votre canal privé, avec le titre PrenomNom_Devoir1 — pas dans un canal public.") },
    { q: bi("You have a question about your own report — it contains numbers that are not yet public.", "Vous avez une question sur votre propre rapport — il contient des chiffres pas encore publics."),
      opts: [bi("#all-amplify", "#all-amplify"), CHAN_PRIV, bi("#module-1", "#module-1")], correct: 1,
      expl: bi("Never paste unpublished or sensitive material in a public channel — that's a red line. Your private channel is you plus the instructors.", "Ne collez jamais de contenu non publié ou sensible dans un canal public — c'est une ligne rouge. Votre canal privé, c'est vous et les instructeurs.") },
    { q: bi("You missed the live class and want the recording.", "Vous avez manqué le cours en direct et vous voulez l'enregistrement."),
      opts: [bi("#all-amplify", "#all-amplify"), CHAN_PRIV, bi("#module-1", "#module-1")], correct: 2,
      expl: bi("Each class's slides, templates, and recordings live in its module channel.", "Les diapositives, modèles et enregistrements de chaque cours vivent dans son canal de module.") },
  ],
},
redline: {
  title: "quiz.redline.title", sub: "quiz.redline.sub",
  questions: [
    { q: bi("Anonymised district coverage numbers, downloaded from a public programme portal.", "Des chiffres de couverture par district anonymisés, téléchargés depuis un portail public du programme."),
      opts: [SAFE_OPT, REDLINE_OPT], correct: 0,
      expl: bi("Public, aggregate, anonymised — good to go.", "Public, agrégé, anonymisé — aucun problème.") },
    { q: bi("A photo of a paper treatment register with patient names.", "La photo d'un registre de traitement papier avec des noms de patients."),
      opts: [SAFE_OPT, REDLINE_OPT], correct: 1,
      expl: bi("Identifiable patient data — never, in any channel, in any tool.", "Données de patients identifiantes — jamais, dans aucun canal, dans aucun outil.") },
    { q: bi("Your password or API key.", "Votre mot de passe ou votre clé API."),
      opts: [SAFE_OPT, REDLINE_OPT], correct: 1,
      expl: bi("Credentials are never pasted anywhere — report a suspected leak to your instructor immediately.", "Les identifiants ne se collent nulle part — signalez immédiatement toute fuite suspectée à votre instructeur.") },
    { q: bi("Your national programme's draft strategic plan, not yet published.", "Le projet de plan stratégique national de votre programme, pas encore publié."),
      opts: [SAFE_OPT, REDLINE_OPT], correct: 1,
      expl: bi("Unpublished, confidential material — red line.", "Contenu confidentiel non publié — ligne rouge.") },
    { q: bi("A published programme guideline PDF.", "Le PDF d'une directive publiée."),
      opts: [SAFE_OPT, REDLINE_OPT], correct: 0,
      expl: bi("Published, public, safe.", "Publié, public, sans risque.") },
  ],
},
missing: {
  title: "quiz.missing.title", sub: "quiz.missing.sub",
  questions: [
    { q: bi("\"Summarize this 20-page programme guideline in simple words for community volunteers, in three short paragraphs.\"", "« Résume cette directive de 20 pages en mots simples pour des agents communautaires, en trois courts paragraphes. »"),
      opts: [bi("Persona", "Persona"), bi("Task", "Tâche"), bi("Context", "Contexte"), bi("Format", "Format"), bi("Iterate", "Itérer")], correct: 0,
      expl: bi("Task, context, and format are there — but who should the AI be? Add a persona.", "La tâche, le contexte et le format sont là — mais qui l'IA doit-elle être ? Ajoutez un persona.") },
    { q: bi("\"You are an M&E officer. Turn this year's coverage data into a one-page table.\"", "« Tu es un agent de suivi & évaluation. Transforme les données de couverture de cette année en un tableau d'une page. »"),
      opts: [bi("Persona", "Persona"), bi("Task", "Tâche"), bi("Context", "Contexte"), bi("Format", "Format"), bi("Iterate", "Itérer")], correct: 2,
      expl: bi("Persona, task, and format are set — but why, for whom, and which data years? Context is missing.", "Persona, tâche et format sont là — mais pourquoi, pour qui, et quelles années de données ? Le contexte manque.") },
    { q: bi("\"You are an NTD expert. I have a pile of district Excel files about the 2025 MDA, and our annual review is in two weeks.\"", "« Tu es un expert des MNT. J'ai une pile de fichiers Excel des districts sur la CPM 2025, et notre revue annuelle est dans deux semaines. »"),
      opts: [bi("Persona", "Persona"), bi("Task", "Tâche"), bi("Context", "Contexte"), bi("Format", "Format"), bi("Iterate", "Itérer")], correct: 1,
      expl: bi("Rich persona and context — but no verb. What exactly should it do? State the task.", "Persona et contexte fournis — mais aucun verbe. Que doit-il faire exactement ? Énoncez la tâche.") },
    { q: bi("Claude's table looks off — the totals don't add up. You paste it straight into the national report anyway.", "Le tableau de Claude semble faux — les totaux ne correspondent pas. Vous le collez quand même tel quel dans le rapport national."),
      opts: [bi("Persona", "Persona"), bi("Task", "Tâche"), bi("Context", "Contexte"), bi("Format", "Format"), bi("Iterate", "Itérer")], correct: 4,
      expl: bi("Never ship unverified output. The loop is yours: go back, flag the issue, ask for a re-check.", "N'expédiez jamais un résultat non vérifié. La boucle est à vous : revenez, signalez le problème, demandez une revérification.") },
  ],
},
};

/* ---------------------------------------------------------------- state */
const LS_KEY = "c1_state_v2";
const DEFAULTS = () => ({
  lang: "en",
  checks: {},
  ps: {},
  quizzes: { channel: {}, redline: {}, missing: {} },
  ba: "bad",
  builder: { P: "", T: "", C: "", F: "", I: "" },
  tour: { name: "", prog: "", ntds: "", exp: "1" },
  lab: { P: 0, T: 0, C: 1, F: 0, I: 0 },
  autopsy: 1,
  seed: { name: "", role: "", prog: "", place: "", notes: "", options: "", chosen: "", statement: "" },
  seen: {},
});
let S = DEFAULTS();

function save() {
  try { localStorage.setItem(LS_KEY, JSON.stringify(S)); } catch (e) { /* private mode */ }
}
function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(LS_KEY) || "{}");
    S = Object.assign(DEFAULTS(), raw);
    S.checks = Object.assign({}, (raw && raw.checks) || {});
    S.ps = Object.assign({}, (raw && raw.ps) || {});
    S.builder = Object.assign(DEFAULTS().builder, (raw && raw.builder) || {});
    S.tour = Object.assign(DEFAULTS().tour, (raw && raw.tour) || {});
    S.lab = Object.assign(DEFAULTS().lab, (raw && raw.lab) || {});
    S.autopsy = raw && raw.autopsy ? raw.autopsy : 1;
    S.seed = Object.assign(DEFAULTS().seed, (raw && raw.seed) || {});
    S.seen = Object.assign({}, (raw && raw.seen) || {});
    S.quizzes = {};
    for (const id of Object.keys(QUIZZES)) S.quizzes[id] = Object.assign({}, raw && raw.quizzes && raw.quizzes[id]);
  } catch { S = DEFAULTS(); }
}

/* ---------------------------------------------------------------- helpers */
const $ = (s) => document.querySelector(s);
const $$ = (s) => Array.from(document.querySelectorAll(s));
const t = (k) => (DICT[S.lang] && DICT[S.lang][k]) || DICT.en[k] || k;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const v = (b) => (typeof b === "string" ? b : b[S.lang] || b.en); // bilingual value
// Inline SVG status icons (lucide-style) — replaces check/cross glyphs.
const ICON_PATHS = { check: '<path d="M20 6 9 17l-5-5"/>', x: '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>' };
const icon = (name) => '<svg class="i" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON_PATHS[name] + "</svg>";
const withCheck = (txt) => icon("check") + " " + esc(txt);

function showToast(msg, ico) {
  const el = $("#toast");
  el.innerHTML = (ico ? icon(ico) + " " : "") + esc(msg);
  el.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove("show"), 2000);
}

/* ---------------------------------------------------------------- i18n */
function applyI18n() {
  document.documentElement.lang = S.lang;
  $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  $$("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
  updateLangBtns();
  updateNavChecks();
  updateRings();
}
function updateLangBtns() {
  $("#lang-en").classList.toggle("active", S.lang === "en");
  $("#lang-fr").classList.toggle("active", S.lang === "fr");
  $("#lang-en").setAttribute("aria-pressed", S.lang === "en");
  $("#lang-fr").setAttribute("aria-pressed", S.lang === "fr");
}
function setLang(l) {
  S.lang = l;
  save();
  applyI18n();
  renderDynamic();
}

/* ---------------------------------------------------------------- setup checklist + rings */
const CHECK_IDS = ["meet", "slack", "intro", "app", "login", "project"];
function setupChecksFromState() {
  $$("#setup-checklist input[type=checkbox]").forEach((box) => {
    box.checked = !!S.checks[box.dataset.check];
  });
}
function wireChecklist() {
  $$("#setup-checklist input[type=checkbox]").forEach((box) => {
    box.addEventListener("change", () => {
      if (box.checked) S.checks[box.dataset.check] = 1;
      else delete S.checks[box.dataset.check];
      save();
      updateRings();
    });
  });
}
function updateRings() {
  const n = CHECK_IDS.filter((id) => S.checks[id]).length;
  const frac = n / CHECK_IDS.length;
  const small = $("#ring-fg"), big = $("#ring-fg-big");
  const cSmall = 2 * Math.PI * 17, cBig = 2 * Math.PI * 28;
  [ [small, cSmall], [big, cBig] ].forEach(([el, c]) => {
    if (!el) return;
    el.style.strokeDasharray = c;
    el.style.strokeDashoffset = c * (1 - frac);
  });
  const rl = $("#ring-label"); if (rl) rl.textContent = n + "/" + CHECK_IDS.length;
  const rlb = $("#ring-label-big"); if (rlb) rlb.textContent = n + "/" + CHECK_IDS.length;
  const mb = $("#map-bar"); if (mb) mb.style.width = (frac * 100) + "%";
}

/* ---------------------------------------------------------------- nav skill-checks chip */
const QUIZ_IDS = ["redline", "missing"];
function quizPassed(id) {
  return QUIZZES[id].questions.every((_, i) => S.quizzes[id][i]);
}
function updateNavChecks() {
  const n = QUIZ_IDS.filter(quizPassed).length;
  const el = $("#nav-checks");
  el.textContent = t("nav.checks") + " " + n + "/" + QUIZ_IDS.length;
  el.classList.toggle("done", n === QUIZ_IDS.length);
}

/* ---------------------------------------------------------------- quizzes */
function renderQuiz(id) {
  const def = QUIZZES[id]; if (!def) return;
  const el = $("#quiz-" + id); if (!el) return;
  const st = S.quizzes[id];
  const done = def.questions.filter((_, i) => st[i]).length;
  const all = done === def.questions.length;
  el.innerHTML =
    '<div class="quiz-head"><div><h3>' + esc(t(def.title)) + '</h3>' +
    '<p class="hint">' + esc(t(def.sub)) + '</p></div>' +
    '<span class="score-chip' + (all ? " full" : "") + '">' + done + "/" + def.questions.length + "</span></div>" +
    '<div class="quiz-body">' +
    def.questions.map((q, i) => {
      const answered = !!st[i];
      return (
        '<div class="q-item' + (answered ? " q-done" : "") + '" data-q="' + i + '">' +
        '<p class="q-msg"><span class="q-n">Q' + (i + 1) + '</span> ' + esc(v(q.q)) + "</p>" +
        '<div class="q-opts">' +
        q.opts.map((o, j) =>
          '<button type="button" class="q-opt' + (answered && j === q.correct ? " correct" : "") + '"' +
          (answered ? " disabled" : "") + ' data-opt="' + j + '">' + esc(v(o)) + "</button>"
        ).join("") +
        "</div>" +
        '<p class="q-expl' + (answered ? " show" : "") + '">' + (answered ? esc(v(q.expl)) : esc(v(q.expl))) + "</p>" +
        '<p class="q-try">' + esc(t("q.try")) + "</p>" +
        "</div>"
      );
    }).join("") +
    '</div>' +
    '<div class="quiz-passed' + (all ? " show" : "") + '">' + withCheck(t("quiz.pass")) + "</div>";
}
function wireQuizzes() {
  QUIZ_IDS.forEach((id) => {
    const root = $("#quiz-" + id); if (!root) return;
    root.addEventListener("click", (e) => {
      const btn = e.target.closest(".q-opt");
      if (!btn || btn.disabled) return;
      const item = btn.closest(".q-item");
      const qIdx = +item.dataset.q;
      const optIdx = +btn.dataset.opt;
      const q = QUIZZES[id].questions[qIdx];
      if (S.quizzes[id][qIdx]) return;
      if (optIdx === q.correct) {
        S.quizzes[id][qIdx] = 1;
        save();
        renderQuiz(id);
        updateNavChecks();
        if (quizPassed(id)) showToast(t("toast.quiz"), "check");
      } else {
        btn.classList.add("wrong");
        item.classList.remove("q-wrong");
        void item.offsetWidth;           // restart the shake animation
        item.classList.add("q-wrong");
        item.querySelector(".q-try").style.display = "block";
      }
    });
  });
}

/* ---------------------------------------------------------------- timeline */
function renderTimeline() {
  const tl = $("#timeline"); if (!tl) return;
  tl.innerHTML = TIMELINE.map((verb, i) =>
    '<div class="tl-step' + (i === 0 ? " now" : "") + '">' +
    '<span class="tl-class">' + esc(v(TL_CLASS)) + " " + (i + 1) + (i === 0 ? " · " + esc(v(TL_TODAY)) : "") + "</span>" +
    '<p class="tl-verb">' + esc(v(verb)) + "</p>" +
    '<p class="tl-desc">' + esc(v(TIMELINE_D[i])) + "</p>" +
    "</div>"
  ).join("");
}

/* ---------------------------------------------------------------- worked example + before/after */
function promptLines(lines) {
  return lines.map(([k, txt]) =>
    '<p class="w-line w-' + k + '"><span class="w-tag">' + k + "</span> " + esc(v(txt)) + "</p>"
  ).join("");
}
function renderWorked() { $("#worked").innerHTML = promptLines(WORKED); }

function renderBA() {
  const good = S.ba === "good";
  $("#ba-bad").classList.toggle("active", !good);
  $("#ba-good").classList.toggle("active", good);
  $("#ba-prompt").className = "ba-prompt" + (good ? " good" : "");
  if (good) {
    $("#ba-prompt").innerHTML = promptLines(BA_GOOD_PROMPT);
    $("#ba-out").className = "ba-out focused";
    $("#ba-out").innerHTML =
      "<h4>" + esc(v(BA_GOOD_TITLE)) + "</h4><ul>" +
      BA_GOOD.map((x) => "<li>" + esc(v(x)) + "</li>").join("") + "</ul>";
  } else {
    $("#ba-prompt").textContent = v(BA_BAD_PROMPT);
    $("#ba-out").className = "ba-out generic";
    $("#ba-out").innerHTML =
      "<h4>" + esc(v(BA_GENERIC_TITLE)) + "</h4><ul>" +
      BA_GENERIC.map((x) => "<li>" + esc(v(x)) + "</li>").join("") + "</ul>";
  }
}
function wireBA() {
  $("#ba-bad").addEventListener("click", () => { S.ba = "bad"; save(); renderBA(); });
  $("#ba-good").addEventListener("click", () => { S.ba = "good"; save(); renderBA(); });
}

/* ---------------------------------------------------------------- self-check meter */
const PS_IDS = ["c1", "c2", "c3", "c4", "c5", "c6"];
function wireSelfCheck() {
  $$('input[data-ps]').forEach((box) => {
    box.addEventListener("change", () => {
      if (box.checked) S.ps[box.dataset.ps] = 1;
      else delete S.ps[box.dataset.ps];
      save();
      updatePsMeter();
    });
  });
}
function setupSelfCheckFromState() {
  const els = $$('input[data-ps]'); if (!els.length) return;
  els.forEach((box) => { box.checked = !!S.ps[box.dataset.ps]; });
}
function updatePsMeter() {
  const elScore = $("#ps-score"); if (!elScore) return;
  const n = PS_IDS.filter((id) => S.ps[id]).length;
  const full = n === PS_IDS.length;
  elScore.textContent = n + "/" + PS_IDS.length;
  elScore.classList.toggle("full", full);
  const elLabel = $("#ps-label"); if (elLabel) { elLabel.classList.toggle("full", full); elLabel.textContent = t(full ? "ps.ready" : "ps.keep"); }
  const firstMissing = PS_IDS.find((id) => !S.ps[id]);
  const specific = firstMissing && (DICT[S.lang]["ps.h." + firstMissing] || DICT.en["ps.h." + firstMissing]);
  const hint = $("#ps-hint"); if (hint) hint.textContent = full ? t("ps.h.done") : t(specific ? "ps.h." + firstMissing : "ps.h.generic");
}

/* ---------------------------------------------------------------- prompt builder */
function renderBuilderMeter() {
  const m = $("#builder-meter"); if (!m) return;
  const keys = ["P","T","C","F","I"];
  const filled = keys.filter((k) => (S.builder[k]||"").trim().length > 3).length;
  m.innerHTML = '<span class="meter-mini">' + filled + '/5 \u00b7 ' + (filled===5 ? t("ps.ready") : t("ps.keep")) + '</span>' + '<div class="meter-bar"><span style="width:'+ (filled/5*100) +'%"></span></div>';
}
function renderBuilderOut() {
  const out = $("#builder-out"); if (!out) return;
  renderBuilderMeter();
  const lines = ["P", "T", "C", "F", "I"].map((k) => {
    const val = (S.builder[k] || "").trim();
    const lab = v(BUILDER_LABELS[k].label);
    const empty = v(BUILDER_LABELS[k].empty);
    return (
      '<div class="b-l b-' + k + '"><span class="b-part">' + esc(lab) + "</span> " +
      (val ? esc(val) : '<span class="b-empty">' + esc(empty) + "</span>") +
      "</div>"
    );
  }).join("\n");
  out.innerHTML = lines + "\n";
}
function builderPlainText() {
  return ["P", "T", "C", "F", "I"]
    .map((k) => {
      const val = (S.builder[k] || "").trim();
      if (!val) return null;
      return v(BUILDER_LABELS[k].label) + " " + val;
    })
    .filter(Boolean)
    .join("\n\n");
}
function wireBuilder() {
  ["P", "T", "C", "F", "I"].forEach((k) => {
    const inp = $("#b-" + k);
    inp.value = S.builder[k] || "";
    inp.addEventListener("input", () => {
      S.builder[k] = inp.value;
      save();
      renderBuilderOut();
    });
  });
  $("#builder-copy").addEventListener("click", async () => {
    const text = builderPlainText();
    if (!text) return;
    await copyText(text);
    showToast(t("toast.copy"));
  });
}

async function copyText(text) {
  let ok = false;
  try { await navigator.clipboard.writeText(text); ok = true; } catch (e) { /* fallback below */ }
  if (!ok) {
    const ta = document.createElement("textarea");
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    ta.remove();
  }
  return ok;
}

/* ---------------------------------------------------------------- guided tour prompt (section 2) */
const TOUR_PROMPT = {
en: `You are my guide for the AMPLIFY course. I'm new to Claude: the course gave me a Claude Team account and I'm using the Claude desktop app. My instructors set up a Project for me, and this chat is inside it. During the course we'll build artifacts (interactive pages, tools and visuals) for neglected tropical disease (NTD) programmes.

About me:
- Name: {name}
- Country or programme I work with: {prog}
- NTDs I focus on: {ntds}
- Experience with AI tools: {exp}

Give me a short, hands-on tour of five things, about 15 to 20 minutes in all. Go one stop at a time: explain it in 3 to 5 plain sentences, tell me where to click in the desktop app, give me one small thing to try, then stop and wait until I say "done" or ask a question. Use examples from my NTD work. If you aren't sure where a button is in the current version of the app, say so and tell me what to look for instead of guessing.

1. Getting around the app: new chat, the sidebar, finding old chats, search and settings. The desktop app and claude.ai on the web share the same account.
2. My Team account: a shared course workspace managed by our instructors; my chats are private unless I share them; how usage limits work and what to do if I hit one.
3. My Project: what project files and project instructions are, and why every course chat starts here. What never goes in: patient names or registers that identify people, passwords or keys, unpublished or confidential documents.
4. Files: have me upload a short public document, such as a published WHO fact sheet on one of my diseases, ask two questions about it, and check one number against the original.
5. Artifacts: make me a one-page reference card of this tour as an artifact, then show me how to change it by chatting and how to go back to an earlier version.

When we finish, tell me that the next part of today's class is about writing good prompts, and stop there.

Start now with a short welcome and stop 1.`,
fr: `Tu es mon guide pour le cours AMPLIFY. Je découvre Claude : le cours m'a donné un compte Claude Team et j'utilise l'application de bureau Claude. Mes formateurs ont créé un Projet pour moi, et cette conversation se trouve dedans. Pendant le cours, nous créerons des artefacts (pages interactives, outils et visuels) pour des programmes de lutte contre les maladies tropicales négligées (MNT).

Réponds-moi en français.

À propos de moi :
- Prénom : {name}
- Pays ou programme : {prog}
- MNT sur lesquelles je travaille : {ntds}
- Expérience des outils d'IA : {exp}

Fais-moi une visite courte et pratique de cinq points, environ 15 à 20 minutes au total. Avance un point à la fois : explique-le en 3 à 5 phrases simples, dis-moi où cliquer dans l'application de bureau, donne-moi une petite chose à essayer, puis arrête-toi et attends que je réponde « fait » ou que je pose une question. Prends des exemples dans mon travail sur les MNT. Si tu n'es pas sûr de l'emplacement d'un bouton dans la version actuelle de l'application, dis-le et indique-moi quoi chercher au lieu de deviner.

1. Se repérer dans l'application : nouvelle conversation, barre latérale, retrouver d'anciennes conversations, recherche et paramètres. L'application de bureau et claude.ai sur le web partagent le même compte.
2. Mon compte Team : un espace de travail partagé pour le cours, géré par nos formateurs ; mes conversations restent privées sauf si je les partage ; comment fonctionnent les limites d'utilisation et que faire si j'en atteins une.
3. Mon Projet : ce que sont les fichiers et les instructions du projet, et pourquoi chaque conversation du cours commence ici. Ce qui n'y entre jamais : noms de patients ou registres qui identifient des personnes, mots de passe ou clés, documents non publiés ou confidentiels.
4. Fichiers : fais-moi téléverser un court document public, par exemple un aide-mémoire de l'OMS sur l'une de mes maladies, poser deux questions dessus et vérifier un chiffre dans l'original.
5. Artefacts : crée-moi une fiche de référence d'une page sur cette visite, sous forme d'artefact, puis montre-moi comment la modifier en discutant et comment revenir à une version précédente.

À la fin, dis-moi que la suite du cours d'aujourd'hui porte sur l'écriture de bons prompts, et arrête-toi là.

Commence maintenant par un court mot d'accueil et le point 1.`,
};
const TOUR_PH = {
  en: { name: "[your name]", prog: "[your country or programme]", ntds: "[the NTDs you focus on]" },
  fr: { name: "[votre prénom]", prog: "[votre pays ou programme]", ntds: "[les MNT sur lesquelles vous travaillez]" },
};
function tourValue(k) {
  if (k === "exp") return t("tour.exp" + (S.tour.exp || "1"));
  return (S.tour[k] || "").trim() || (TOUR_PH[S.lang] || TOUR_PH.en)[k];
}
function tourPlainText() {
  return (TOUR_PROMPT[S.lang] || TOUR_PROMPT.en).replace(/\{(\w+)\}/g, (m, k) => tourValue(k));
}
function renderTour() {
  const out = $("#tour-out"); if (!out) return;
  out.innerHTML = esc(TOUR_PROMPT[S.lang] || TOUR_PROMPT.en).replace(/\{(\w+)\}/g, (m, k) => '<mark class="tour-fill">' + esc(tourValue(k)) + "</mark>");
}

const FULL_TOUR_PROMPT = {
en: `You are my guide for the AMPLIFY course. I'm new to Claude: the course gave me a Claude Team account and I'm using the Claude desktop app. My instructors set up a Project for me, and this chat is inside it. During the course we'll build artifacts (interactive pages, tools, dashboards and visuals) for neglected tropical disease (NTD) programmes.

About me:
- Name: {name}
- Country or programme I work with: {prog}
- NTDs I focus on: {ntds}
- Experience with AI tools: {exp}

In class I already did a short tour of stops 1, 2, 3, 5 and 6 below. Go quickly through those (a two-line recap and one new tip each) and spend most of the time on the others.

Run the walkthrough like this:
1. First, build a small interactive artifact I can keep open beside our chat: a "tour map" checklist of the stops below, with one line about each and a box I can tick when it's done.
2. Then take me through one stop at a time in the chat. For each stop: explain it in 3 to 5 plain sentences, tell me where to click in the desktop app, give me one small thing to try right now, then stop and wait for me to say "done" or ask a question. Don't move on until I reply.
3. Use examples from my NTD work, not generic business examples.
4. If you aren't sure where a button is in the current version of the app, say so and tell me what to look for instead of guessing. Point me to support.claude.com for anything you can't confirm.

The stops:
1. Getting around the desktop app: new chat, the sidebar, finding old chats, search, settings, and how the desktop app and claude.ai on the web share the same account.
2. My Team account: a shared workspace managed by our course instructors; my chats are private unless I share them; how usage limits work and what to do if I hit one; how a Team plan handles my data.
3. My Project: project files (knowledge) and project instructions, why every course chat starts inside my project, how to add reports, spreadsheets and PDFs, and what never goes in (patient names or registers that identify people, passwords or keys, unpublished or confidential documents).
4. Talking to Claude well: giving context, audience and format; asking follow-up questions; editing a message and trying again; asking Claude to ask me questions before it starts.
5. Files and data: uploading a PDF or spreadsheet, asking questions about it, and checking that Claude read the numbers correctly.
6. Artifacts: what they are, how to ask for one, how to change one by chatting, going back to earlier versions, and how to share one with classmates or my instructors.
7. Search and connectors: when Claude searches the web, how to ask for sources, and which connectors (outside tools linked to Claude) are switched on for our class. Show me where to see them.
8. Models and thinking options: what the model picker and any thinking or effort settings do, in plain terms, and when the choice matters.
9. Using AI responsibly in public health: Claude can be wrong, especially with figures, dates and disease data, so I always check against the source (WHO, ESPEN, programme reports); I never upload personal or patient-identifiable data; I say when AI helped with my work.
10. Mini-project: help me build my first NTD artifact in my project, for example a one-page explainer of a mass drug administration (MDA) campaign for community drug distributors, or a simple programme coverage calculator (people treated ÷ people eligible). Then help me improve it with two rounds of feedback and show me how to share it.

To finish, make me a one-page cheat sheet of what I learned, as an artifact I can come back to.

Start now with a short welcome and the tour map.`,
fr: `Tu es mon guide pour le cours AMPLIFY. Je découvre Claude : le cours m'a donné un compte Claude Team et j'utilise l'application de bureau Claude. Mes formateurs ont créé un Projet pour moi, et cette conversation se trouve dedans. Pendant le cours, nous créerons des artefacts (pages interactives, outils, tableaux de bord et visuels) pour des programmes de lutte contre les maladies tropicales négligées (MNT).

Réponds-moi en français.

À propos de moi :
- Prénom : {name}
- Pays ou programme : {prog}
- MNT sur lesquelles je travaille : {ntds}
- Expérience des outils d'IA : {exp}

En cours, j'ai déjà fait une courte visite des points 1, 2, 3, 5 et 6 ci-dessous. Passe vite sur ceux-là (un rappel en deux lignes et une nouvelle astuce pour chacun) et consacre l'essentiel du temps aux autres.

Déroule la visite ainsi :
1. Commence par créer un petit artefact interactif que je peux garder ouvert à côté de notre conversation : une « carte de la visite » sous forme de liste des points ci-dessous, avec une ligne pour chacun et une case à cocher quand c'est fait.
2. Ensuite, avance un point à la fois dans la conversation. Pour chaque point : explique-le en 3 à 5 phrases simples, dis-moi où cliquer dans l'application de bureau, donne-moi une petite chose à essayer tout de suite, puis arrête-toi et attends que je réponde « fait » ou que je pose une question. Ne passe pas à la suite avant ma réponse.
3. Prends des exemples dans mon travail sur les MNT, pas des exemples génériques d'entreprise.
4. Si tu n'es pas sûr de l'emplacement d'un bouton dans la version actuelle de l'application, dis-le et indique-moi quoi chercher au lieu de deviner. Renvoie-moi vers support.claude.com pour ce que tu ne peux pas confirmer.

Les points :
1. Se repérer dans l'application de bureau : nouvelle conversation, barre latérale, retrouver d'anciennes conversations, recherche, paramètres, et le fait que l'application de bureau et claude.ai sur le web partagent le même compte.
2. Mon compte Team : un espace de travail partagé géré par nos formateurs ; mes conversations restent privées sauf si je les partage ; comment fonctionnent les limites d'utilisation et que faire si j'en atteins une ; comment une offre Team traite mes données.
3. Mon Projet : les fichiers (connaissances) et les instructions du projet, pourquoi chaque conversation du cours commence dans mon projet, comment ajouter rapports, tableurs et PDF, et ce qui n'y entre jamais (noms de patients ou registres qui identifient des personnes, mots de passe ou clés, documents non publiés ou confidentiels).
4. Bien parler à Claude : donner le contexte, le public et le format ; poser des questions de suivi ; modifier un message et réessayer ; demander à Claude de me poser des questions avant de commencer.
5. Fichiers et données : téléverser un PDF ou un tableur, poser des questions dessus, et vérifier que Claude a bien lu les chiffres.
6. Artefacts : ce que c'est, comment en demander un, comment le modifier en discutant, revenir à une version précédente, et le partager avec mes camarades ou mes formateurs.
7. Recherche et connecteurs : quand Claude cherche sur le web, comment demander des sources, et quels connecteurs (outils externes reliés à Claude) sont activés pour notre classe. Montre-moi où les voir.
8. Modèles et options de réflexion : ce que font le sélecteur de modèle et les éventuels réglages de réflexion ou d'effort, en termes simples, et quand ce choix compte.
9. Utiliser l'IA de façon responsable en santé publique : Claude peut se tromper, surtout sur les chiffres, les dates et les données de maladies, donc je vérifie toujours à la source (OMS, ESPEN, rapports de programme) ; je ne téléverse jamais de données personnelles ou permettant d'identifier des patients ; je signale quand l'IA m'a aidé.
10. Mini-projet : aide-moi à créer mon premier artefact MNT dans mon projet, par exemple une page qui explique une campagne de traitement de masse (TDM) aux distributeurs communautaires, ou un simple calculateur de couverture du programme (personnes traitées ÷ personnes éligibles). Puis aide-moi à l'améliorer en deux tours de commentaires et montre-moi comment le partager.

Pour finir, crée-moi un aide-mémoire d'une page de ce que j'ai appris, sous forme d'artefact que je peux retrouver.

Commence maintenant par un court mot d'accueil et la carte de la visite.`,
};
function fullTourPlainText() {
  return (FULL_TOUR_PROMPT[S.lang] || FULL_TOUR_PROMPT.en).replace(/\{(\w+)\}/g, (m, k) => tourValue(k));
}
function renderFullTour() {
  const out = $("#full-tour-out"); if (!out) return;
  out.innerHTML = esc(FULL_TOUR_PROMPT[S.lang] || FULL_TOUR_PROMPT.en).replace(/\{(\w+)\}/g, (m, k) => '<mark class="tour-fill">' + esc(tourValue(k)) + "</mark>");
}
function wireTour() {
  if (!$("#tour-out")) return;
  ["name", "prog", "ntds", "exp"].forEach((k) => {
    const el = $("#tour-" + k);
    el.value = S.tour[k] || (k === "exp" ? "1" : "");
    el.addEventListener(k === "exp" ? "change" : "input", () => { S.tour[k] = el.value; save(); renderTour(); renderFullTour(); });
  });
  $("#tour-copy").addEventListener("click", async () => {
    await copyText(tourPlainText());
    showToast(t("toast.copy"));
  });
  const fc = $("#full-tour-copy");
  if (fc) fc.addEventListener("click", async () => {
    await copyText(fullTourPlainText());
    showToast(t("toast.copy"));
  });
}

/* ---------------------------------------------------------------- 5 · find your project (three prompts + project file) */
const SEED_TOKENS = {
  en: { role: "[role]", prog: "[programme/disease]", place: "[country/district]" },
  fr: { role: "[rôle]", prog: "[programme/maladie]", place: "[pays/district]" },
};
const seedVal = (k) => String(S.seed[k] || "").trim().replace(/[.\s]+$/, "");

function seedPrompt(n) {
  const tok = SEED_TOKENS[S.lang] || SEED_TOKENS.en;
  if (n === 1) {
    let p = t("seed.p1");
    ["role", "prog", "place"].forEach((k) => { if (seedVal(k)) p = p.replace(tok[k], seedVal(k)); });
    return p;
  }
  if (n === 3) return t("seed.p3");
  return t("seed.p2");
}
function seedStepsDone() {
  const has = (k) => !!seedVal(k);
  return [
    ["role", "prog", "place", "notes"].every(has),
    has("options") && !!S.seed.chosen,
    has("statement"),
  ];
}

function pageSections() {
  return $$("section.section[id]");
}
function pageSeenData() {
  const list = pageSections().map((sec) => ({
    id: sec.id,
    title: ((sec.querySelector("h2") || {}).textContent || sec.id).replace(/^\s*\d+\s*·\s*/, "").trim(),
    seen: !!S.seen[sec.id],
  }));
  const n = list.filter((x) => x.seen).length;
  return { sections: list, total: list.length, seen: n, complete: list.length > 0 && n === list.length };
}
function wirePageSeen() {
  const secs = pageSections();
  if (!secs.length) return;
  // a section counts as read only after its top AND its end have been on screen,
  // and it has spent at least MIN_DWELL ms in the viewport — anchor/End-key jumps
  // smooth-glide past every section in well under that time
  const stats = {};
  const MIN_DWELL = 900;
  let ticking = false, lastT = 0;
  function check() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const vh = window.innerHeight, now = performance.now();
      const dt = lastT ? Math.min(now - lastT, 2000) : 0; // cap: tab sleep must not bank time
      lastT = now;
      let dirty = false, pending = false;
      secs.forEach((sec) => {
        if (S.seen[sec.id]) return;
        const st = stats[sec.id] || (stats[sec.id] = { top: false, bottom: false, ms: 0 });
        const r = sec.getBoundingClientRect();
        const inView = r.top < vh && r.bottom > 0;
        if (inView) st.ms += dt;
        if (r.top >= 0 && r.top < vh) st.top = true;
        if (r.bottom > -40 && r.bottom <= vh + 120) st.bottom = true;
        if (st.top && st.bottom && st.ms >= MIN_DWELL) { S.seen[sec.id] = 1; dirty = true; }
        else if (inView) pending = true; // keep sampling while an unread section is on screen
      });
      if (dirty) { save(); renderSeed(); }
      if (pending && !check._t) check._t = setTimeout(() => { check._t = null; check(); }, 250);
    });
  }
  window.addEventListener("scroll", check, { passive: true });
  check();
}

function setupSeedFromState() {
  $$("[data-seed]").forEach((el) => {
    const k = el.dataset.seed;
    if (el.type === "radio") el.checked = S.seed[k] === el.value;
    else el.value = S.seed[k] || "";
  });
}
function renderSeed() {
  const p1 = $("#seed-p1"); if (!p1) return;
  p1.textContent = seedPrompt(1);
  $("#seed-p2").textContent = seedPrompt(2);
  const p3 = $("#seed-p3"); if (p3) p3.textContent = seedPrompt(3);
  const done = seedStepsDone();
  $$("[data-seed-status]").forEach((el) => {
    const ok = done[+el.dataset.seedStatus - 1];
    el.classList.toggle("ok", ok);
    el.querySelector(".st").innerHTML = ok ? withCheck(t("seed.ex.done")) : esc(t("seed.ex.todo"));
  });
  $("#seed-missing").hidden = done.every(Boolean);
  const pageLi = $("[data-seen-page]");
  if (pageLi) {
    const pg = pageSeenData();
    pageLi.classList.toggle("ok", pg.complete);
    pageLi.querySelector(".st").innerHTML = pg.complete ? withCheck(t("seen.full")) : esc(pg.seen + "/" + pg.total + " " + t("seen.sections"));
  }
}
function wireSeed() {
  const root = $(".seed"); if (!root) return;
  root.addEventListener("input", (e) => {
    const el = e.target.closest("[data-seed]"); if (!el) return;
    S.seed[el.dataset.seed] = el.value;
    save();
    renderSeed();
  });
  $$("[data-seed-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      await copyText(seedPrompt(+btn.dataset.seedCopy));
      showToast(t("toast.copy"));
    });
  });
  $("#seed-export").addEventListener("click", exportProblemFile);
}

function problemFileData() {
  const s = S.seed, done = seedStepsDone();
  return {
    format: "amplify-problem-file", version: 2, session: 1,
    exportedAt: new Date().toISOString(), lang: S.lang,
    student: { name: s.name.trim() },
    stepsComplete: { interview: done[0], options: done[1], statement: done[2] },
    interview: { role: s.role.trim(), programme: s.prog.trim(), place: s.place.trim(), notes: s.notes.trim(), prompt: seedPrompt(1) },
    options: { pasted: s.options.trim(), chosen: s.chosen ? +s.chosen : null, prompt: seedPrompt(2) },
    statement: { pasted: s.statement.trim(), prompt: seedPrompt(3) },
    page: pageSeenData(),
    skillChecks: { passed: QUIZ_IDS.filter(quizPassed).length, total: QUIZ_IDS.length },
  };
}
function problemFileHtml(d) {
  const val = (x) => x ? '<div class="v">' + esc(x) + "</div>" : '<div class="v empty">' + esc(t("seed.rep.empty")) + "</div>";
  const row = (label, x) => '<div class="row"><div class="k">' + esc(label) + "</div>" + val(x) + "</div>";
  const prompt = (x) => '<details><summary>' + esc(t("seed.rep.prompt")) + "</summary><pre>" + esc(x) + "</pre></details>";
  const status = (ok) => '<span class="badge ' + (ok ? "ok" : "todo") + '">' + (ok ? withCheck(t("seed.ex.done")) : esc(t("seed.ex.todo"))) + "</span>";
  const date = new Date(d.exportedAt).toLocaleString(d.lang === "fr" ? "fr-FR" : "en-GB", { dateStyle: "long", timeStyle: "short" });
  const json = JSON.stringify(d).replace(/</g, "\\u003c");
  return '<!doctype html><html lang="' + d.lang + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
    "<title>AMPLIFY 2027 · " + esc(t("seed.rep.title")) + (d.student.name ? " · " + esc(d.student.name) : "") + "</title><style>" +
    ":root{--fg:#1d2433;--muted:#5d6678;--line:#dfe3ea;--accent:#2f55d4;--soft:#eef2fc;--ok:#1f7a4d;--warn:#a35a00}" +
    "*{box-sizing:border-box}body{margin:0;background:#f4f6f9;color:var(--fg);font:15px/1.55 system-ui,-apple-system,Segoe UI,sans-serif}" +
    "main{max-width:760px;margin:0 auto;padding:32px 16px 48px}header{border-bottom:2px solid var(--accent);padding-bottom:14px;margin-bottom:20px}" +
    "h1{margin:0 0 2px;font-size:26px}.sub{color:var(--muted);font-size:14px;margin:0 0 6px}.badge .i{width:1em;height:1em;vertical-align:-.125em}" +
    ".meta{color:var(--muted);font-size:14px}.final{background:var(--soft);border:1px solid var(--accent);border-radius:10px;padding:14px 16px;margin:0 0 20px}" +
    ".final .k{font-size:12px;text-transform:uppercase;letter-spacing:.06em;color:var(--accent);font-weight:700}.final p{margin:6px 0 0;font-size:17px}" +
    "section{background:#fff;border:1px solid var(--line);border-radius:10px;padding:14px 16px;margin:0 0 14px}" +
    "h2{font-size:17px;margin:0 0 10px;display:flex;justify-content:space-between;gap:10px;align-items:baseline;flex-wrap:wrap}" +
    ".badge{font-size:12px;font-weight:600;padding:2px 10px;border-radius:999px}.badge.ok{background:#e3f4ea;color:var(--ok)}.badge.todo{background:#fdf0dd;color:var(--warn)}" +
    ".row{padding:8px 0;border-top:1px dotted var(--line)}.row:first-of-type{border-top:0}.k{font-size:13px;color:var(--muted);font-weight:600}" +
    ".v{white-space:pre-wrap;overflow-wrap:anywhere}.v.empty{color:var(--warn);font-style:italic}" +
    "details{margin-top:8px;font-size:13px;color:var(--muted)}pre{white-space:pre-wrap;background:#f4f6f9;border-radius:8px;padding:10px;font:13px/1.5 inherit}" +
    "footer{color:var(--muted);font-size:13px;margin-top:20px}@media print{body{background:#fff}details{display:none}}" +
    "</style></head><body><main><header>" +
    "<h1>" + esc(t("seed.rep.title")) + "</h1><p class=\"sub\">AMPLIFY 2027 · " + esc(t("seed.rep.sub")) + "</p><div class=\"meta\">" + esc(t("seed.rep.student")) + ": <strong>" + esc(d.student.name || t("seed.rep.empty")) + "</strong> · " +
    esc(t("seed.rep.date")) + ": " + esc(date) + "</div></header>" +
    (d.statement.pasted
      ? '<div class="final"><div class="k">' + esc(t("seed.rep.statement")) + "</div><p>" + esc(d.statement.pasted) + "</p></div>"
      : "") +
    "<section><h2>1 · " + esc(t("seed.rep.review")) + status(d.page.complete && d.skillChecks.passed >= d.skillChecks.total) + "</h2>" +
    '<div class="meta">' + esc(t("seen.rep.note")) + "</div>" +
    row(t("seen.rep.count"), d.page.seen + "/" + d.page.total) +
    row(t("nav.checks"), d.skillChecks.passed + "/" + d.skillChecks.total + " " + t("skill.rep.completed")) + "</section>" +
    "<section><h2>2 · " + esc(t("seed.rep.problem")) + status(d.stepsComplete.interview && d.stepsComplete.options && d.stepsComplete.statement) + "</h2>" +
    row(t("seed.f.role"), d.interview.role) + row(t("seed.f.prog"), d.interview.programme) + row(t("seed.f.place"), d.interview.place) +
    row("1 · " + t("seed.rep.q1"), d.interview.notes) + prompt(d.interview.prompt) +
    row("2 · " + t("seed.rep.q2"), d.options.pasted) + row(t("seed.rep.q2b"), d.options.chosen ? t("seed.s2.opt") + " " + d.options.chosen : "") +
    prompt(d.options.prompt) +
    row("3 · " + t("seed.rep.q3"), d.statement.pasted) + prompt(d.statement.prompt) + "</section>" +
    "<footer>" + esc(t("seed.rep.foot")) + "</footer></main>" +
    '<script type="application/json" id="amplify-problem-data">' + json + "</script></body></html>";
}
function exportProblemFile() {
  const d = problemFileData();
  const slug = d.student.name.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "student";
  const blob = new Blob([problemFileHtml(d)], { type: "text/html;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "AMPLIFY-project-file-session1-" + slug + ".html";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  showToast(t("seed.ex.toast"));
}


/* ---------------------------------------------------------------- Prompt Lab */
function renderLab() {
  const chipRow = $("#lab-chips"); if (!chipRow) return;
  // reflect state onto chips
  $$("#lab-chips .lab-chip").forEach((b) => {
    const k = b.dataset.lab;
    b.classList.toggle("active", !!S.lab[k]);
  });
  const order = ["P","T","C","F","I"];
  const active = order.filter((k) => S.lab[k]);
  const parts = [];
  if (!active.length) parts.push(v(LAB_BASE));
  else {
    active.forEach((k) => parts.push(v(LAB_LAYERS[k])));
  }
  const txt = parts.join(" ");
  const built = $("#lab-built");
  const out = $("#lab-output");
  const pro = $("#lab-prompt-text");
  if (built) built.textContent = txt;
  if (pro) pro.textContent = txt;
  if (out) {
    const lvl = active.length;
    const lines = v(LAB_OUTPUTS[lvl] || LAB_OUTPUTS[5]);
    out.innerHTML = '<h4>' + esc(lvl >= 4 ? v(BA_GOOD_TITLE) : v(BA_GENERIC_TITLE)) + '</h4><ul>' + lines.map((x)=>"<li>"+esc(x)+"</li>").join("") + "</ul>";
    out.className = "lab-output " + (lvl >= 4 ? "focused" : lvl >= 2 ? "" : "generic");
  }
}
function wireLab() {
  const chips = $$("#lab-chips .lab-chip");
  if (!chips.length) return;
  chips.forEach((b) => {
    b.addEventListener("click", () => {
      const k = b.dataset.lab;
      S.lab[k] = S.lab[k] ? 0 : 1;
      save();
      renderLab();
    });
  });
  renderLab();
}

/* ---------------------------------------------------------------- Prompt Autopsy */
function renderAutopsy() {
  const pane = $("#autopsy-pane"); if (!pane) return;
  const idx = (S.autopsy || 1) - 1;
  const c = AUTOPSY[idx];
  if (!c) return;
  $$("#autopsy-tabs .au-tab").forEach((b) => {
    const on = +b.dataset.au === S.autopsy;
    b.classList.toggle("active", on);
    b.setAttribute("aria-selected", String(on));
  });
  pane.innerHTML =
    '<div class="au-prompt"><span class="au-label">Prompt</span><p class="au-q">' + esc(v(c.prompt)) + '</p></div>' +
    '<div class="au-choices" role="group" aria-label="What is missing?">' +
    ["P","T","C","F","I"].map((ltr)=>
      '<button type="button" class="au-choice" data-pick="'+ltr+'"><span class="b-letter bl-'+ltr+'">'+ltr+'</span> '+esc(t("pt."+ltr+".t"))+'</button>'
    ).join("") +
    '</div><div class="au-feedback" id="au-feedback" hidden></div>';
  // wire choices
  $$(".au-choice").forEach((btn) => {
    btn.addEventListener("click", () => {
      const pick = btn.dataset.pick;
      const fb = $("#au-feedback");
      const ok = pick === c.missing;
      fb.hidden = false;
      fb.className = "au-feedback " + (ok ? "ok" : "bad");
      fb.innerHTML = ok
        ? '<strong>'+withCheck(t("quiz.pass"))+' — '+esc(c.missing)+' '+esc(t("pt."+c.missing+".t"))+'</strong><p>'+esc(v(c.why))+'</p><p class="au-fix"><em>'+esc(v(c.fix))+'</em></p>'
        : '<strong>'+icon("x")+' '+esc(t("q.try"))+' — '+esc(t("pt."+pick+".t"))+' is not the biggest gap here.</strong><p>'+esc(v(c.why))+'</p><p class="au-fix"><em>'+esc(v(c.fix))+'</em></p>';
      fb.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  });
}
function wireAutopsy() {
  const tabs = $$("#autopsy-tabs .au-tab");
  if (!tabs.length) return;
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      S.autopsy = +tab.dataset.au;
      save();
      renderAutopsy();
    });
  });
  renderAutopsy();
}

/* ---------------------------------------------------------------- Prompt coach (AI) */
let _promptBusy = false;
function scoreClass(s) { return s === 2 ? "good" : s === 1 ? "mid" : "bad"; }
function renderCoachPanel(panelId, data) {
  const pane = $("#" + panelId); if (!pane) return;
  if (!data) { pane.hidden = true; return; }
  pane.hidden = false;
  const verdictEl = pane.querySelector(".coach-verdict");
  const scoresEl = pane.querySelector(".coach-scores");
  const fbEl = pane.querySelector(".coach-feedback");
  const sugEl = pane.querySelector(".coach-suggestions");
  const rwEl = pane.querySelector("#free-rewrite");
  const verdictKey = "coach.verdict." + data.verdict;
  if (verdictEl) { verdictEl.textContent = t(verdictKey); verdictEl.className = "coach-verdict v-" + data.verdict; }
  if (scoresEl) {
    scoresEl.innerHTML = ["P","T","C","F","I"].map((k) => {
      const sc = data.scores[k] ?? 0;
      return '<span class="ptcf-score s-'+scoreClass(sc)+'">'+k+' '+sc+'/2</span>';
    }).join("");
  }
  if (fbEl) fbEl.textContent = data.feedback || "";
  if (sugEl) sugEl.innerHTML = (data.suggestions || []).map((s)=>"<li>"+esc(s)+"</li>").join("");
  if (rwEl) rwEl.textContent = data.rewrite || "";
}

async function callPromptCoach(promptText, panelBase) {
  if (_promptBusy) return;
  const p = String(promptText || "").trim();
  if (!p) { showToast(t("coach.error")); return; }
  const btn = $("#free-coach");
  const statusEl = $("#free-status");
  _promptBusy = true;
  if (btn) { btn.disabled = true; btn.textContent = t("coach.loading"); }
  if (statusEl) statusEl.textContent = t("coach.loading");
  try {
    const sid = (S._sid || (S._sid = Math.random().toString(36).slice(2,10), save(), S._sid));
    // try API, fall back to heuristic mock on failure
    let res, data;
    try {
      res = await fetch("/api/prompt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: p, problem_hint: builderPlainText().slice(0,600), lang: S.lang, session_id: sid }),
      });
      data = await res.json();
    } catch (e) { res = null; }
    if (!res || !res.ok) {
      const errText = res ? (data && (data.error?.message || JSON.stringify(data).slice(0,200))) : 'no response';
      console.warn('prompt coach fallback:', res && res.status, errText);
      // heuristic locally (same as server mock)
      const heur = (() => {
        const s = p.toLowerCase(); const has=(re)=>re.test(s);
        const P = has(/you are|you're|act as|as an|expert|officer/)?1:0;
        const T = has(/summar|draft|compare|check|flag|write|create|extract|analyse|analyze|clean|compile|turn.*into/)? (s.length>60?2:1):0;
        const C = has(/for |because|so that|audience|review|report|district|data|programme|program/) ? (has(/for (the|my|our)/)?2:1):0;
        const F = has(/table|bullet|paragraph|format|in french|en fran|one page|slide|list/)?2:0;
        const I = has(/flag|check|verify|ask me|before final|double-check/)?2:0;
        const tot=P+T+C+F+I;
        return { scores:{P,T,C,F,I}, verdict: tot>=7?"strong":tot>=4?"decent":"needs_work", feedback: 'Heuristic check — "'+p.slice(0,48)+'" — '+(F?'format helps':'add format + a check so the model stops guessing')+'.', suggestions: [(["P","T","C","F","I"].filter((k)=>({P,T,C,F,I}[k]<2)).slice(0,2).join(" & ")||"Iterate")+' — name audience, verb, and what “done” looks like.'], rewrite: "You are an NTD M&E officer.\nTask: "+p.slice(0,120)+" [add audience + purpose].\nReturn: a table plus 3 bullets, in [English/French].\nBefore finalising, flag coverage >100% and ask me if a number looks off." };
      })();
      data = heur;
      if (statusEl) statusEl.textContent = t("coach.offline");
    } else {
      if (statusEl) statusEl.textContent = "";
      if (data && data.error) throw new Error(data.error.message || "coach error");
    }
    const panelId = "free-coach-panel";
    renderCoachPanel(panelId, data);
    const rwDetails = document.querySelector("#" + panelId + " .coach-rewrite");
    if (rwDetails && data.verdict !== "strong") rwDetails.open = true;
  } catch (err) {
    showToast(t("coach.error"));
  } finally {
    _promptBusy = false;
    if (btn) { btn.disabled = false; btn.textContent = t("free.cta"); }
    if (statusEl && !statusEl.textContent.includes("Offline")) statusEl.textContent = "";
  }
}

function wirePromptCoach() {
  const fBtn = $("#free-coach");
  if (fBtn) fBtn.addEventListener("click", async () => {
    const txt = $("#free-prompt")?.value || "";
    await callPromptCoach(txt, "free");
  });
}


/* ---------------------------------------------------------------- Claude UI hotspots */
function wireSpots() {
  const spots = $$(".spot");
  spots.forEach((s) => {
    s.setAttribute("aria-expanded", "false");
    s.addEventListener("click", (e) => {
      e.stopPropagation();
      const open = s.classList.contains("open");
      spots.forEach((o) => { o.classList.remove("open"); o.setAttribute("aria-expanded", "false"); });
      if (!open) { s.classList.add("open"); s.setAttribute("aria-expanded", "true"); }
    });
  });
  document.addEventListener("click", () => {
    spots.forEach((o) => { o.classList.remove("open"); o.setAttribute("aria-expanded", "false"); });
  });
}

/* ---------------------------------------------------------------- scroll: progress bar + scrollspy */
function wireScroll() {
  const bar = $("#progress-bar");
  const links = $$(".map ol a, .mainnav a");
  const sections = links
    .map((a) => document.getElementById(a.getAttribute("href").slice(1)))
    .filter(Boolean);
  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
      let current = null;
      sections.forEach((sec) => {
        if (sec.getBoundingClientRect().top <= 120) current = sec.id;
      });
      links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ---------------------------------------------------------------- init */
function renderDynamic() {
  renderTimeline();
  renderWorked();
  renderBA();
  renderBuilderOut();
  renderTour();
  renderFullTour();
  renderLab();
  renderAutopsy();
  updatePsMeter();
  renderSeed();
  QUIZ_IDS.forEach(renderQuiz);
  updateNavChecks();
}

function init() {
  load();
  // language buttons
  $("#lang-en").addEventListener("click", () => setLang("en"));
  $("#lang-fr").addEventListener("click", () => setLang("fr"));
  applyI18n();
  setupChecksFromState();
  setupSelfCheckFromState();
  wireChecklist();
  wireSelfCheck();
  wireBuilder();
  wireTour();
  setupSeedFromState();
  wireSeed();
  wireBA();
  wireLab();
  wireAutopsy();
  wirePromptCoach();
  wireSpots();
  wireQuizzes();
  wireScroll();
  wirePageSeen();
  renderDynamic();
  updateRings();
}

init();