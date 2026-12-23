/* AMPLIFY 2027 · Interactive learning session 2 — Chat vs agents and prompts to skills.
   Static page logic, same pattern as course-1: EN/FR, two skill-check quizzes, the chat-vs-agent
   hands-on, a skill builder that packages SKILL.md as an uploadable ZIP, the project breakout,
   and a downloadable session file. No backend.
   English text for static elements lives in index.html and is read from the page at start-up;
   DICT.en only holds text the script builds. DICT.fr holds every French string. */
"use strict";

/* ---------------------------------------------------------------- i18n dict */
const DICT = {
en: {
  "nav.checks": "Skill checks",
  "copy": "Copy prompt",
  "toast.copy": "Copied",
  "toast.quiz": "Skill check passed",
  "q.try": "Not quite. Try another answer.",
  "quiz.pass": "Skill check passed",
  "quiz.agent.title": "Skill check 1 · Chat or agent?",
  "quiz.agent.sub": "Pick the better fit for each task. Some are debatable: go with what saves you the most courier work without losing control.",
  "quiz.borrow.title": "Skill check 2 · Would you install this skill?",
  "quiz.borrow.sub": "A skill is instructions Claude will follow. Decide what to do with each one.",
  "sb.ask": "Here is a prompt I have refined until it reliably gives a good answer:\n\n{prompt}\n\nTurn it into a skill. First ask me what you need to know, one question at a time: when the skill should be used, what good output looks like, and what it must always check. Then write the SKILL.md, with a name in lowercase with hyphens and a description that says when to use it. Keep my instructions; don’t add steps I didn’t ask for.",
  "sb.ask.empty": "[paste your prompt above]",
  "sb.name.bad": "Use lowercase letters, numbers and hyphens only, up to 64 characters. Suggested: {s}",
  "sb.name.ok": "Folder and skill name: {s}",
  "sb.name.empty": "Give the skill a name.",
  "sb.need": "Add a name, a description and at least one step to download.",
  "sb.desc.long": "The description is over 1,024 characters: shorten it.",
  "sb.ready": "Ready. The ZIP holds the folder {s}/ with SKILL.md inside.",
  "sb.h.steps": "Steps",
  "sb.h.checks": "Before you finish",
  "sb.h.example": "Example of good output",
  "sb.dl": "Downloaded",
  "pj.prompt": "Here is my project statement for the AMPLIFY course:\n\n{v1}\n\nAsk me hard questions about it, one at a time, until the output, the audience, the decision it supports and how I will know it worked are all specific. Don’t suggest AI tools or how to build it. When I say I’m done, rewrite the statement in the same form, in first person, using my own words where you can.",
  "pj.prompt.empty": "[paste your project statement above]",
  "pj.r": "Repeats",
  "pj.o": "Once",
  "pj.del": "Remove",
  "pj.sum": "{n} steps · {r} repeat · {o} once · {u} not sorted yet",
  "pj.pick.none": "Mark at least one step as “Repeats” in step 2 to choose it here.",
  "pj.file.ok": "Loaded your Session 1 statement.",
  "pj.file.none": "No project statement found in that file. Paste it in the box instead.",
  "pj.file.bad": "That doesn’t look like a Session 1 project file.",
  "pj.from.c1": "Filled in from your Session 1 page in this browser.",
  "pj.tobuilder.none": "Choose a repeating step first.",
  "pj.desc.from": "Use when I need to: {s}",
  "ex.s.handson": "Hands-on · chat vs Cowork",
  "ex.s.skill": "Skill drafted",
  "ex.s.v2": "Statement · version 2",
  "ex.s.sort": "Steps sorted",
  "ex.s.pick": "Step chosen for a skill",
  "ex.s.page": "Full page · all sections read",
  "ex.done": "done", "ex.todo": "not finished",
  "ex.sections": "sections read",
  "ex.toast": "Session file downloaded",
  "rep.title": "Session 2 file",
  "rep.sub": "Interactive learning session 2 — Chat vs agents and prompts to skills",
  "rep.student": "Student", "rep.date": "Exported", "rep.empty": "not filled in",
  "rep.statement": "Project statement · version 2",
  "rep.s1": "Page and skill checks", "rep.s1.note": "A section counts as read once its whole length has been on screen.",
  "rep.s2": "Hands-on: chat vs Cowork",
  "rep.s3": "Skill", "rep.skillmd": "SKILL.md", "rep.test": "Test on a new case",
  "rep.s4": "Project", "rep.v1": "Version 1", "rep.v2": "Version 2", "rep.changed": "What changed",
  "rep.steps": "Steps (R = repeats, O = once)", "rep.pick": "Step chosen for the first skill",
  "rep.prompt": "Prompt used",
  "rep.espen": "Real data from ESPEN: what you found and checked",
  "rep.foot": "Post this file in your private Slack channel as FirstNameLastName_Assignment2, with your skill ZIP.",
  "rep.completed": "completed",
  "lab.prompt": "Build a one-page website for the Ministry of Health of {c}. It is for the public and for district health teams. Include what the ministry does, the NTD programme, the next MDA campaign and how to contact us. Make it memorable and unmistakably {c}, and easy to read on a phone. Where you don’t know a fact, write a clear placeholder. Label the page ‘Practice draft’ and do not use official logos. Save it as one HTML file in this folder.",
  "sb.md.need": "It should start with a name and a description, between two lines of ---.",
  "sb.md.ok": "Looks complete: {s}",
  "lab.noskill": "Do not use any skills for this task.",
  "lab.country.empty": "[your country]",
  "wx.name": "Name",
  "wx.desc": "Description",
  "wx.desc.d": "When to use it: the trigger",
  "wx.pc": "Who Claude is, and for whom",
  "wx.tf": "The numbered steps and the output",
  "wx.i": "The checks it must always run",
  "rep.lab": "Breakout 1: what the borrowed skill changed",
},
fr: {
  "brand.title": "AMPLIFY 2027",
  "brand.tagline": "Session interactive 2 · Chat ou agents et des prompts aux skills — Sightsavers",
  "nav.ring": "activité",
  "nav.agents": "Chat ou agents", "nav.skills": "Des prompts aux skills", "nav.project": "Votre projet", "nav.homework": "Devoirs",
  "nav.back": "← amplify-course.com",
  "nav.checks": "Vérifications",
  "hero.title": "Session interactive 2 — Chat ou agents et des prompts aux skills",
  "hero.kicker": "Sightsavers · Cohorte 2 · 2027",
  "hero.lead": "Jusqu’ici, l’IA s’utilise surtout en chat : une question, une réponse. Un agent fonctionne autrement : il prend un objectif, le découpe en étapes et les exécute, en vérifiant son propre travail au fur et à mesure. Aujourd’hui, vous comparez les deux sur la même tâche, pour savoir quand une réponse en chat suffit et quand une tâche vaut la peine d’être confiée à un agent. Ensuite, vous convertissez ce qui marche déjà : un prompt affiné jusqu’à donner une bonne réponse de façon fiable peut devenir un skill que Claude applique sans qu’on le lui réexplique.",
  "hero.chip.freq": "Toutes les 2 semaines", "hero.chip.dur": "90 minutes", "hero.chip.meet": "Google Meet", "hero.chip.count": "Cours 2 sur 8",
  "hero.note": "Cette page fait partie du cours. Faites la même tâche en chat puis avec un agent, réussissez les deux vérifications, créez votre premier skill et affûtez votre projet. Vos réponses sont enregistrées dans ce navigateur uniquement. À la fin, téléchargez votre fichier de session pour Slack.",

  "agents.h2": "1 · Chat ou agents",
  "agents.lead": "Les deux utilisent les mêmes modèles Claude. La différence n’est pas l’intelligence : c’est qui fait le travail de suivi, vous ou Claude.",
  "agents.chat.t": "Une question, une réponse",
  "agents.chat.p1": "Vous demandez", "agents.chat.p2": "Claude répond", "agents.chat.p3": "Vous faites l’étape suivante",
  "agents.chat.l1": "Chaque réponse vous attend",
  "agents.chat.l2": "Vous emportez le résultat là où se fait le travail : Excel, Word, e-mail",
  "agents.chat.l3": "Idéal pour réfléchir, rédiger, expliquer et décider",
  "agents.agent.chip": "Agent",
  "agents.agent.t": "Un objectif, plusieurs étapes",
  "agents.agent.p1": "Vous fixez un objectif", "agents.agent.p2": "Claude planifie, agit, vérifie", "agents.agent.p3": "Vous relisez le résultat",
  "agents.agent.l1": "Enchaîne les étapes sans vous attendre",
  "agents.agent.l2": "Ouvre vos fichiers, en crée d’autres et les enregistre dans le dossier",
  "agents.agent.l3": "Idéal pour un travail en plusieurs étapes, avec des fichiers et un livrable fini",
  "loop.t": "Comment fonctionne un agent",
  "loop.hint": "Vous rédigez toujours la consigne, et P-T-C-F-I s’applique toujours. La différence, c’est ce qui se passe après avoir appuyé sur Entrée. Un objectif flou donne un résultat flou, simplement plus vite et avec plus de fichiers.",
  "loop.1.t": "Objectif · vous", "loop.1.d": "« Regroupe les 12 rapports de couverture des districts de ce dossier en un tableau de synthèse et une note d’une page. »",
  "loop.2.t": "Planifier · Claude", "loop.2.d": "Découpe l’objectif en étapes et vous pose d’abord les questions nécessaires.",
  "loop.3.t": "Agir · Claude", "loop.3.d": "Ouvre chaque fichier, construit le tableau, rédige la note et les enregistre dans le dossier.",
  "loop.4.t": "Vérifier · Claude", "loop.4.d": "Compare les totaux aux fichiers sources, corrige ce qui ne correspond pas et revient en arrière si besoin.",
  "loop.5.t": "Rendre compte · puis vous relisez", "loop.5.d": "Vous dit ce qu’il a fait et ce qu’il n’a pas pu vérifier. Vous contrôlez avant toute utilisation.",
  "app.t": "Dans l’application de bureau Claude",
  "app.chat.t": "Réfléchit avec vous",
  "app.chat.d": "Questions, brouillons, explications, analyse des fichiers que vous téléversez. La réponse reste dans la conversation jusqu’à ce que vous la copiiez. Ce que vous avez utilisé en session 1.",
  "app.cowork.t": "L’agent : travaille dans vos fichiers",
  "app.cowork.d": "Vous choisissez un dossier et décrivez l’objectif. Claude planifie, lit et écrit des documents, tableurs et diapositives dans ce dossier, et vérifie son travail pendant que vous faites autre chose. Au cœur d’aujourd’hui.",
  "app.code.t": "Construit des outils qui se relancent",
  "app.code.d": "Écrit et exécute des scripts, des pages web et des automatisations. C’est aussi un agent, pour construire des outils. À connaître seulement : aucune programmation dans ce cours.",
  "app.note": "Cowork nécessite l’application de bureau Claude (claude.ai/download) ; il ne fonctionne pas dans un onglet du navigateur. Les menus peuvent changer d’une version à l’autre : si quelque chose est différent, demandez sur Slack.",
  "safe1.t": "Les agents modifient des fichiers",
  "safe1.d": "Entraînez-vous sur des copies dans un nouveau dossier, jamais sur votre seul exemplaire de vraies données de programme. Les lignes rouges de la session 1 s’appliquent toujours.",
  "ho.t": "Pratique : la même tâche en chat, puis dans Cowork",
  "ho.hint": "Environ 12 minutes. Les fichiers d’exercice sont 12 rapports de districts fictifs : tous les noms et chiffres sont inventés, vous pouvez donc les utiliser sans risque avec n’importe quel outil d’IA.",
  "ho.s1.t": "Préparer · 2 min", "ho.s1.d": "Téléchargez les fichiers d’exercice et décompressez-les dans un nouveau dossier sur votre bureau.",
  "ho.s1.btn": "Télécharger les fichiers d’exercice (.zip)",
  "ho.s2.t": "Chat · 4 min", "ho.s2.d": "Dans une nouvelle conversation de votre projet AMPLIFY, téléversez les fichiers et collez la tâche. Notez chaque fois que vous devez copier, corriger ou redemander.",
  "ho.s3.t": "Cowork · 6 min", "ho.s3.d": "Passez à Cowork, choisissez le dossier d’exercice et collez la même tâche. Répondez à ses questions, lisez chaque demande d’autorisation, puis ouvrez les fichiers qu’il a créés.",
  "ho.task.l": "La tâche (la même dans les deux cas)",
  "ho.task": "Regroupe ces 12 rapports de DMM des districts en un tableau de couverture, signale les districts sous 65 % ou au-dessus de 100 %, et rédige une note d’une page pour la revue nationale.",
  "copy": "Copier le prompt",
  "ho.r.chat": "En chat : qu’avez-vous dû copier, corriger ou redemander ?",
  "ho.r.cowork": "Dans Cowork : que vous a-t-il demandé, et quels fichiers a-t-il créés ?",
  "ho.r.trust": "Quel résultat enverriez-vous à votre responsable de programme, et pourquoi ?",
  "ho.r.caught": "Les fichiers cachent des problèmes de données. Lesquels le chat ou Cowork ont-ils repérés ?",
  "ho.key.t": "Après avoir essayé : ce qui était caché dans les fichiers",
  "ho.key.1": "Sabaka : une unité de mise en œuvre déclare plus de personnes traitées que d’habitants (112 %). Le total du district semble normal : seule une vérification attentive le repère.",
  "ho.key.2": "Tarsani : une unité de mise en œuvre n’a pas de chiffre de personnes traitées, sa couverture ne peut donc pas être vérifiée.",
  "ho.key.3": "Ostala : le fichier utilise d’autres noms de colonnes que les autres.",
  "ho.key.4": "Lindora : un rapport rédigé en texte, pas un tableau.",
  "ho.key.5": "Kovu Hills (60,8 %) et Nyamro (61,2 %) sont sous le seuil de 65 %.",
  "es.t": "Avec de vraies données : trois ans de couverture onchocercose depuis le portail ESPEN",
  "es.hint": "Environ 15 minutes. Les données ESPEN sont publiques et présentées par unité de mise en œuvre (UMO), sans donnée personnelle : vous pouvez les utiliser sans risque avec l’IA. Choisissez votre pays si l’onchocercose y est endémique ; sinon, prenez le Cameroun.",
  "es.s1": "Créez sur votre bureau un nouveau dossier nommé ESPEN-oncho.",
  "es.s2": "Allez sur espen.afro.who.int, ouvrez Maps & data, puis Country Maps and Data, et choisissez votre pays.",
  "es.s3": "Cliquez sur l’onglet ONC, puis sur Data. Sous IU Level Data, réglez From sur 2022 et To sur 2022, puis cliquez sur Download CSV.",
  "es.s4": "Faites de même pour 2023 seulement et 2024 seulement. Enregistrez les trois fichiers dans le dossier ESPEN-oncho.",
  "es.s5": "Ouvrez Cowork, choisissez le dossier ESPEN-oncho et collez le prompt ci-dessous. Remplacez [pays] par votre pays.",
  "es.link": "Ouvrir le portail ESPEN",
  "es.prompt.l": "Le prompt",
  "es.prompt": "Ce dossier contient trois fichiers ESPEN sur l’onchocercose pour [pays], au niveau des unités de mise en œuvre (UMO) : un pour 2022, un pour 2023 et un pour 2024. Regroupe-les en un seul tableau avec une ligne par UMO. Fais correspondre les UMO d’une année à l’autre avec la colonne IU_ID, pas avec le nom. Garde la région (ADMIN1), le nom de l’UMO et IU_ID, puis ajoute une colonne de couverture par année : la couverture programmatique (Cov) pour 2022, 2023 et 2024, puis la couverture épidémiologique (EpiCov) pour chaque année. Laisse la cellule vide quand une UMO n’a pas eu de DMM cette année-là ; n’écris pas 0. Enregistre le résultat en fichier Excel. Ensuite, dis-moi combien d’UMO il y a dans chaque fichier et dans le tableau regroupé, liste les UMO présentes certaines années seulement, et liste toute couverture au-dessus de 100 %.",
  "es.c.t": "Vérifiez avant de vous y fier",
  "es.c1": "Ouvrez un fichier source et comparez trois UMO avec le tableau regroupé.",
  "es.c2": "Le nombre d’UMO annoncé correspond-il aux lignes de chaque fichier ?",
  "es.c3": "Des UMO ont-elles été divisées, fusionnées ou renommées d’une année à l’autre ? La correspondance par IU_ID le montre.",
  "es.r": "Qu’avez-vous trouvé, et qu’avez-vous dû vérifier ou corriger ?",
  "es.note": "Les années récentes peuvent être encore incomplètes sur le portail. S’il manque une année pour votre pays, prenez 2021 et précisez-le dans le prompt.",
  "rep.espen": "Données réelles ESPEN : ce que vous avez trouvé et vérifié",
  "when.chat.t": "Restez en chat quand",
  "when.chat.1": "Vous avez besoin d’une réponse que vous lirez et jugerez tout de suite",
  "when.chat.2": "Vous êtes en train de réfléchir, rédiger ou décider et voulez piloter chaque étape",
  "when.chat.3": "Les éléments tiennent dans un message ou deux fichiers",
  "when.chat.4": "Vous êtes encore en train de formuler la question",
  "when.agent.t": "Confiez-la à un agent quand",
  "when.agent.1": "Il y a beaucoup d’étapes ou beaucoup de fichiers",
  "when.agent.2": "Le résultat est un fichier : un tableur, un document ou une présentation",
  "when.agent.3": "Sinon, vous feriez le coursier en copiant d’une étape à l’autre",
  "when.agent.4": "Le travail doit être vérifié par rapport aux sources",
  "when.trade": "Le compromis : les agents prennent plus de temps, consomment davantage votre quota d’utilisation et agissent sur vos fichiers. Donnez-leur un objectif clair et gardez les questions rapides pour le chat.",
  "safe.t": "Travailler en sécurité avec les agents",
  "safe.1.t": "Donnez-lui un seul dossier", "safe.1.d": "Un dossier créé pour la tâche, avec des copies. Pas votre dossier Documents, pas tout votre disque.",
  "safe.2.t": "Lisez chaque demande d’autorisation", "safe.2.d": "Avant d’autoriser, lisez tout le message : quel fichier, quelle action. Si vous ne comprenez pas, arrêtez et posez la question.",
  "safe.3.t": "Les lignes rouges s’appliquent toujours", "safe.3.d": "Aucune donnée personnelle ou permettant d’identifier un patient, et rien que votre ministère n’a pas autorisé. Un agent lit tout le contenu du dossier.",
  "safe.4.t": "Observez, et arrêtez-le si besoin", "safe.4.d": "Vous pouvez suivre chaque étape. S’il part dans la mauvaise direction, arrêtez-le et corrigez la consigne.",
  "safe.5.t": "Sa vérification n’est pas la vôtre", "safe.5.d": "Contrôlez les chiffres par rapport à la source avant que quoi que ce soit ne quitte votre bureau.",
  "safe.6.t": "Garder, réessayer ou jeter", "safe.6.d": "L’habitude de la session 1 reste valable : jugez le résultat, puis gardez-le, essayez autre chose ou jetez-le.",

  "skills.h2": "2 · Des prompts aux skills",
  "skills.lead": "Un prompt que vous avez affiné jusqu’à obtenir une bonne réponse de façon fiable peut devenir un skill que Claude applique sans qu’on le lui réexplique. Vous pouvez le créer vous-même ou l’emprunter à quelqu’un d’autre.",
  "sk.what.t": "Qu’est-ce qu’un skill ?",
  "sk.what.d": "Un skill est un petit dossier d’instructions : un fichier SKILL.md, avec des exemples et des modèles si vous le souhaitez. Claude lit sa description et l’utilise dès qu’une tâche correspond, en Chat comme dans Cowork. En session 1, vous avez appris qu’un skill est un prompt enregistré. Aujourd’hui, vous en enregistrez un.",
  "sk.a.name": "Nom", "sk.a.name.d": "Court, en minuscules, avec des tirets : mda-coverage-summary",
  "sk.a.desc": "Description", "sk.a.desc.d": "Quand l’utiliser. Claude la lit pour décider : écrivez-la avec les mots que vous utiliseriez pour demander.",
  "sk.a.instr": "Instructions", "sk.a.instr.d": "Votre P-T-C-F-I : qui est Claude, les étapes, le résultat, les vérifications.",
  "sk.a.ex": "Exemples et modèles", "sk.a.ex.d": "Facultatif. Un exemple de bon résultat est le moyen le plus rapide de fixer le format et le ton.",
  "sk.w1.t": "En lancer un avec une commande /",
  "sk.w1.d": "Tapez / au début de la zone de message pour voir vos skills et commandes, choisissez-en un, puis ajoutez votre demande. Claude utilise aussi les skills de lui-même quand votre demande correspond à leur description.",
  "sk.w2.t": "En emprunter un créé par d’autres",
  "sk.w2.d": "Skills intégrés pour Word, Excel, PowerPoint et PDF ; skills partagés dans l’espace AMPLIFY ; bibliothèques publiques. Lisez avant d’installer.",
  "sk.w3.t": "Créer le vôtre",
  "sk.w3.d": "Prenez le prompt que vous affinez depuis la session 1 et laissez Claude en faire un skill, dans le générateur ci-dessous. Puis testez-le sur un nouveau cas.",
  "sk.add.t": "Ajouter un skill dans l’application de bureau",
  "sk.add.1": "Ouvrez Personnaliser, puis Skills.",
  "sk.add.2": "Cliquez sur +, puis téléversez le ZIP. Le ZIP contient un dossier qui porte le nom du skill, avec SKILL.md à l’intérieur.",
  "sk.add.3": "Vérifiez que le skill est activé.",
  "sk.add.4": "Essayez-le : tapez / dans une nouvelle conversation, ou demandez simplement la tâche.",
  "sk.add.note": "Dans les versions récentes, ouvrez plutôt Plugins dans la barre latérale, puis cliquez sur Add et Upload plugin. Les skills que vous téléversez restent privés jusqu’à ce que vous les partagiez.",
  "sk.check.t": "Avant d’installer le skill de quelqu’un d’autre",
  "sk.check.1": "Qui l’a créé ? Préférez des sources de confiance.",
  "sk.check.2": "Lisez le SKILL.md. C’est du texte simple : vous voyez chaque instruction que Claude suivra.",
  "sk.check.3": "Exécute-t-il des scripts ou accède-t-il à Internet ? Demandez à Claude de vous expliquer ce qu’ils font.",
  "sk.check.4": "Testez-le sur des copies avant de l’utiliser sur un vrai travail.",
  "sk.check.src": "Bibliothèque publique d’exemples : github.com/anthropics/skills",
  "sb.t": "Générateur de skills : transformez votre prompt en skill",
  "sb.hint": "Commencez par la façon A : Claude vous pose des questions et rédige le skill pour vous. Vous obtenez un SKILL.md à vérifier, tester et téléverser.",
  "sb.a.t": "Commencez ici : laissez Claude le créer (façon A)",
  "sb.a.l": "Collez le prompt que vous avez affiné (de la session 1 ou de votre travail)",
  "sb.a.note": "Lancez-le dans votre projet AMPLIFY et répondez à ses questions. Si Claude propose d’enregistrer le skill dans votre compte, acceptez. Collez ensuite ci-dessous le SKILL.md qu’il a rédigé, pour que votre formateur·rice puisse le voir.",
  "sb.f.name": "Nom", "sb.f.name.ph": "ex. mda-coverage-summary",
  "sb.f.desc": "Description : quand Claude doit-il l’utiliser ?",
  "sb.f.desc.ph": "À utiliser quand l’utilisateur partage des rapports de traitement DMM des districts et veut une synthèse de couverture pour une revue.",
  "sb.f.role": "Qui est Claude, et pour qui (P · C)",
  "sb.f.role.ph": "Tu es chargé·e de S&E MTN et prépares les chiffres pour un comité national de revue.",
  "sb.f.steps": "Les étapes et le résultat, une par ligne (T · F)",
  "sb.f.steps.ph": "Lis chaque rapport de district. Liste ceux que tu ne peux pas lire.\nConstruis un tableau : district, UMO, personnes ciblées, personnes traitées, couverture %.",
  "sb.f.checks": "Les vérifications à faire à chaque fois (I)",
  "sb.f.checks.ph": "Signale les couvertures sous 65 % et au-dessus de 100 %. Revérifie les totaux par rapport aux fichiers sources.",
  "sb.f.example": "Exemple de bon résultat (facultatif)",
  "sb.load": "Charger l’exemple", "sb.clear": "Effacer",
  "sb.zip": "Télécharger le ZIP à téléverser", "sb.md": "Télécharger SKILL.md", "sb.copy": "Copier SKILL.md",
  "sb.test.t": "Puis testez-le sur un nouveau cas",
  "sb.test.d": "Téléversez-le, ouvrez une nouvelle conversation et lancez-le sur des données qu’il n’a jamais vues. Notez ce qu’il a mal fait et ce que vous avez changé dans le skill. Un skill qui n’a vu qu’un seul exemple n’a pas été testé.",
  "sb.test.l": "Que s’est-il passé, et qu’avez-vous corrigé ?",
  "ro.r.t": "Se répète : un skill peut s’en charger",
  "ro.r.1": "Nettoyer chaque fichier de district de la même façon",
  "ro.r.2": "Construire le tableau de couverture et les alertes 65 % / 100 %",
  "ro.r.3": "Rédiger la synthèse dans le style de votre programme",
  "ro.r.4": "Produire les versions française et anglaise",
  "ro.o.t": "Une seule fois : vous, avec le chat ou un agent",
  "ro.o.1": "Décider ce que le rapport doit aider le comité à trancher",
  "ro.o.2": "S’accorder sur les seuils et les définitions avec les collègues",
  "ro.o.3": "Choisir la structure et le public",
  "ro.o.4": "Le jugement final et la validation",
  "ro.rule.t": "Règle pratique",
  "ro.rule.d": "Si vous avez donné deux fois les mêmes instructions à Claude, la troisième fois devrait être un skill. L’exemple ci-dessus est un rapport annuel de couverture FL ; dans la section suivante, vous triez les étapes de votre propre projet.",

  "project.h2": "3 · Votre projet : affûtez-le, puis trouvez ce qui se répète",
  "project.lead": "Environ 15 minutes dans l’atelier 2. Demandez à l’IA d’interroger votre énoncé de projet jusqu’à ce qu’il soit plus précis que la version publiée, puis séparez les étapes qui se répètent de celles qui ne se font qu’une fois. Une étape qui se répète devient votre premier skill.",
  "pj.s0.t": "Reprenez votre énoncé de la session 1",
  "pj.s0.d": "Chargez le fichier de projet téléchargé en session 1, ou collez votre énoncé dans la case ci-dessous.",
  "pj.s0.btn": "Charger mon fichier de projet de la session 1",
  "pj.s1.t": "Laissez l’IA l’interroger", "pj.s1.time": "environ 7 min",
  "pj.v1": "Votre énoncé de projet, version 1",
  "pj.s1.hint": "Lancez-le dans votre projet AMPLIFY. Discutez les questions plutôt que d’accepter la réécriture : l’objectif est un énoncé plus précis, avec vos propres mots.",
  "pj.v2": "Votre énoncé de projet, version 2",
  "pj.changed": "Qu’est-ce qui a changé depuis la version 1, en une ligne ?",
  "pj.s2.t": "Découpez la tâche", "pj.s2.time": "environ 5 min",
  "pj.s2.d": "Listez les étapes pour produire votre livrable. Pour chacune : se répète-t-elle, ou ne la faites-vous qu’une fois ?",
  "pj.s2.ph": "ex. Nettoyer le fichier Excel de chaque district",
  "pj.s2.add": "Ajouter l’étape",
  "pj.s3.t": "Choisissez-en une", "pj.s3.time": "environ 3 min",
  "pj.s3.d": "Choisissez une étape qui se répète : petite, fréquente et facile à vérifier, c’est un bon premier skill. Ce sera votre devoir.",
  "pj.s3.btn": "Commencer un skill à partir de cette étape",
  "ex.t": "Téléchargez votre fichier de session",
  "ex.d": "Vos formateur·rice·s examinent ce fichier et vous répondent sur Slack. Il montre ce que vous avez trouvé pendant la pratique, le skill que vous avez rédigé, votre énoncé affûté et l’étape choisie.",
  "ex.name": "Votre nom", "ex.name.ph": "Prénom et nom",
  "ex.missing": "Certaines étapes ne sont pas terminées : le fichier les indiquera comme incomplètes.",
  "ex.btn": "Télécharger mon fichier de session",
  "ex.note": "Enregistre une page web (.html). Ouvrez-la dans un navigateur pour la vérifier, puis publiez-la sur Slack avec le ZIP de votre skill.",

  "hw.h2": "Devoirs : à rendre avant la session 3",
  "hw.sub": "Quatre étapes, toutes sur Slack. Votre formateur·rice vous répond.",
  "hw.1.t": "Publiez la version 2 de votre énoncé", "hw.1.d": "L’énoncé affûté pendant l’atelier, et une ligne sur ce qui a changé depuis la version 1.",
  "tag.key": "Essentiel", "hw.2.t": "Créez et testez un skill", "hw.2.d": "À partir de l’étape qui se répète que vous avez choisie. Testez-le sur un nouveau cas et notez ce que vous avez dû corriger. Peu de temps ? Commencez par cette étape.",
  "hw.3.t": "Confiez une tâche à un agent", "hw.3.d": "Une vraie tâche en plusieurs étapes dans Cowork, sur des copies. Notez le temps passé et ce que vous avez vérifié.",
  "hw.4.t": "Essayez un skill emprunté", "hw.4.d": "Terminez l’exercice du site web avec Impeccable, ou essayez un skill intégré, comme Excel ou PowerPoint, ou un skill partagé sur Slack, sur un travail dont vous avez besoin ces deux semaines.",
  "hw.note": "Déposez dans votre canal privé sous le nom PrénomNom_Devoir2, avec le fichier de session de cette page et le ZIP de votre skill. Les devoirs sont obligatoires pour rester dans le cours.",
  "faq.h": "Réponses rapides",
  "faq.q1": "Je n’ai pas l’application de bureau, ou Cowork n’apparaît pas",
  "faq.a1": "Installez l’application depuis claude.ai/download et connectez-vous avec votre compte Teams. En attendant, faites la partie chat de l’exercice et suivez la partie Cowork sur l’écran partagé. Demandez sur Slack si Cowork n’apparaît toujours pas.",
  "faq.q2": "Claude n’utilise pas mon skill",
  "faq.a2": "Vérifiez que le skill est activé, puis précisez la description pour qu’elle reprenne les mots que vous tapez vraiment pour demander la tâche. Vous pouvez aussi l’appeler directement avec /.",
  "faq.q3": "Mes collègues peuvent-ils utiliser mon skill ?",
  "faq.a3": "Les skills que vous téléversez sont privés jusqu’à ce que vous les partagiez. Publiez le ZIP sur Slack : les autres pourront le téléverser, après l’avoir lu.",
  "faq.q4": "Puis-je confier sans risque mes fichiers de programme à Cowork ?",
  "faq.a4": "Les mêmes lignes rouges qu’en chat s’appliquent. Donnez-lui un dossier de copies sans rien d’identifiant, et lisez chaque demande d’autorisation.",
  "ft.credit": "AMPLIFY 2027 · Sightsavers · Cohorte 2",
  "ft.link0": "← Retour à AMPLIFY", "ft.slides": "Diapositives de la session 2", "ft.link2": "Télécharger Claude",

  "toast.copy": "Copié",
  "toast.quiz": "Vérification réussie",
  "q.try": "Pas tout à fait. Essayez une autre réponse.",
  "quiz.pass": "Vérification réussie",
  "quiz.agent.title": "Vérification 1 · Chat ou agent ?",
  "quiz.agent.sub": "Choisissez ce qui convient le mieux à chaque tâche. Certaines se discutent : retenez ce qui vous épargne le plus de travail de coursier sans perdre le contrôle.",
  "quiz.borrow.title": "Vérification 2 · Installeriez-vous ce skill ?",
  "quiz.borrow.sub": "Un skill, ce sont des instructions que Claude suivra. Décidez quoi faire de chacun.",
  "sb.ask": "Voici un prompt que j’ai affiné jusqu’à obtenir une bonne réponse de façon fiable :\n\n{prompt}\n\nTransforme-le en skill. Pose-moi d’abord les questions nécessaires, une à la fois : quand le skill doit être utilisé, à quoi ressemble un bon résultat et ce qu’il doit toujours vérifier. Puis rédige le SKILL.md, avec un nom en minuscules avec des tirets et une description qui dit quand l’utiliser. Garde mes instructions ; n’ajoute pas d’étapes que je n’ai pas demandées.",
  "sb.ask.empty": "[collez votre prompt ci-dessus]",
  "sb.name.bad": "Uniquement des minuscules, des chiffres et des tirets, 64 caractères au plus. Suggestion : {s}",
  "sb.name.ok": "Nom du dossier et du skill : {s}",
  "sb.name.empty": "Donnez un nom au skill.",
  "sb.need": "Ajoutez un nom, une description et au moins une étape pour télécharger.",
  "sb.desc.long": "La description dépasse 1 024 caractères : raccourcissez-la.",
  "sb.ready": "Prêt. Le ZIP contient le dossier {s}/ avec SKILL.md à l’intérieur.",
  "sb.h.steps": "Étapes",
  "sb.h.checks": "Avant de terminer",
  "sb.h.example": "Exemple de bon résultat",
  "sb.dl": "Téléchargé",
  "pj.prompt": "Voici mon énoncé de projet pour le cours AMPLIFY :\n\n{v1}\n\nPose-moi des questions exigeantes, une à la fois, jusqu’à ce que le livrable, le public, la décision qu’il appuie et la façon de savoir s’il a marché soient tous précis. Ne propose pas d’outils d’IA ni de façon de le construire. Quand je dis que j’ai fini, réécris l’énoncé sous la même forme, à la première personne, en reprenant mes propres mots autant que possible.",
  "pj.prompt.empty": "[collez votre énoncé de projet ci-dessus]",
  "pj.r": "Se répète",
  "pj.o": "Une fois",
  "pj.del": "Retirer",
  "pj.sum": "{n} étapes · {r} se répètent · {o} une fois · {u} pas encore triées",
  "pj.pick.none": "Marquez au moins une étape « Se répète » à l’étape 2 pour pouvoir la choisir ici.",
  "pj.file.ok": "Votre énoncé de la session 1 a été chargé.",
  "pj.file.none": "Aucun énoncé de projet dans ce fichier. Collez-le plutôt dans la case.",
  "pj.file.bad": "Ce fichier ne ressemble pas à un fichier de projet de la session 1.",
  "pj.from.c1": "Repris de votre page de la session 1 dans ce navigateur.",
  "pj.tobuilder.none": "Choisissez d’abord une étape qui se répète.",
  "pj.desc.from": "À utiliser quand je dois : {s}",
  "ex.s.handson": "Pratique · chat ou Cowork",
  "ex.s.skill": "Skill rédigé",
  "ex.s.v2": "Énoncé · version 2",
  "ex.s.sort": "Étapes triées",
  "ex.s.pick": "Étape choisie pour un skill",
  "ex.s.page": "Page complète · toutes les sections lues",
  "ex.done": "terminé", "ex.todo": "pas terminé",
  "ex.sections": "sections lues",
  "ex.toast": "Fichier de session téléchargé",
  "rep.title": "Fichier de la session 2",
  "rep.sub": "Session interactive 2 — Chat ou agents et des prompts aux skills",
  "rep.student": "Participant·e", "rep.date": "Exporté le", "rep.empty": "non rempli",
  "rep.statement": "Énoncé de projet · version 2",
  "rep.s1": "Page et vérifications", "rep.s1.note": "Une section compte comme lue une fois qu’elle a été entièrement affichée à l’écran.",
  "rep.s2": "Pratique : chat ou Cowork",
  "rep.s3": "Skill", "rep.skillmd": "SKILL.md", "rep.test": "Test sur un nouveau cas",
  "rep.s4": "Projet", "rep.v1": "Version 1", "rep.v2": "Version 2", "rep.changed": "Ce qui a changé",
  "rep.steps": "Étapes (R = se répète, U = une fois)", "rep.pick": "Étape choisie pour le premier skill",
  "rep.prompt": "Prompt utilisé",
  "rep.foot": "Publiez ce fichier dans votre canal Slack privé sous le nom PrénomNom_Devoir2, avec le ZIP de votre skill.",
  "rep.completed": "réussies",
  "tag.class": "En classe",
  "key.class": "À faire en direct pendant la session",
  "tag.home": "Devoirs",
  "key.home": "À terminer avant la session 3",
  "tag.opt": "Facultatif",
  "key.opt": "Pour aller plus loin, si vous le souhaitez",
  "es.open": "Afficher l’exercice",
  "lab.t": "Atelier 1 : créez deux fois le même site web, sans puis avec un skill emprunté",
  "lab.hint": "Environ 15 minutes : nous installons le skill ensemble, puis vous créez les sites en atelier. Le skill s’appelle Impeccable, un skill de design gratuit de Paul Bakaus. Il télécharge et lance un petit programme : utilisez un nouveau dossier vide et des informations publiques uniquement. Sur un ordinateur du ministère, demandez d’abord au service informatique.",
  "lab.1.t": "Installer Impeccable · ensemble",
  "lab.1.a": "Dans l’application de bureau, ouvrez Personnaliser (Customize), puis Plugins.",
  "lab.1.b": "Cliquez sur Add, puis Add marketplace, puis Add from a repository.",
  "lab.1.c": "Collez pbakaus/impeccable, puis trouvez Impeccable dans la liste et cliquez sur Add.",
  "lab.1.d": "Lancez une nouvelle tâche Cowork et tapez / pour vérifier qu’impeccable apparaît.",
  "lab.1.copy": "Copier pbakaus/impeccable",
  "lab.2.t": "Tour 1, sans le skill · 3 min",
  "lab.2.a": "Créez un dossier vide nommé site-sans.",
  "lab.2.b": "Lancez une tâche Cowork dans ce dossier et collez le prompt du tour 1.",
  "lab.2.c": "N’attendez pas la fin : passez au tour 2.",
  "lab.3.t": "Tour 2, avec le skill · 6 min",
  "lab.3.a": "Créez un second dossier vide nommé site-avec.",
  "lab.3.b": "Lancez-y une nouvelle tâche Cowork, tapez /, choisissez impeccable et collez le prompt du tour 2.",
  "lab.3.c": "Répondez à ses questions. Choisissez la direction la plus audacieuse qui reste facile à lire. Trop sage ? Tapez /impeccable bolder.",
  "lab.country": "Votre pays",
  "lab.prompt.l": "Le prompt",
  "lab.copy1": "Copier pour le tour 1",
  "lab.copy2": "Copier pour le tour 2",
  "lab.copy.note": "Le tour 1 ajoute une phrase : « N’utilise aucun skill pour cette tâche. » Sans elle, Claude pourrait utiliser Impeccable de lui-même et vous n’auriez rien à comparer.",
  "lab.c.t": "Ouvrez les deux pages et comparez",
  "lab.c1": "Où un·e responsable de district se repérerait le plus vite ?",
  "lab.c2": "Lequel ressemble au ministère de votre pays, et lequel pourrait être celui de n’importe qui ?",
  "lab.c3": "L’un des deux a-t-il inventé une information ?",
  "lab.c4": "La différence valait-elle le temps supplémentaire ?",
  "lab.r": "Qu’est-ce que le skill a changé, et cela en valait-il la peine ?",
  "lab.warn": "Exercice uniquement : ne publiez aucune des deux pages. Elles ressembleraient à un site officiel du ministère.",
  "lab.noinstall": "Impeccable ne s’installe pas ? Faites le tour 1, puis suivez le tour 2 sur un écran partagé et comparez. Nous vous aiderons à l’installer après la session.",
  "lab.stuck": "Pas terminé ? Finissez chez vous : cela compte pour l’étape 4 des devoirs. Si vous ne voyez pas Add marketplace, les menus varient selon la version et l’espace de travail : demandez sur Slack.",
  "wx.t": "Un exemple complet : le prompt de couverture de la session 1, enregistré comme skill",
  "wx.d": "Rien de nouveau ici : c’est P-T-C-F-I, avec un nom et une description en tête. Lisez-le une fois avant de créer le vôtre.",
  "sb.b.open": "Vous préférez un formulaire ? Utilisez le générateur (façon B)",
  "fix.t": "Si ça ne marche pas",
  "fix.1.p": "Claude n’a pas utilisé le skill",
  "fix.1.f": "Réécrivez la description avec les mots que vous tapez pour demander. Ou appelez-le avec /.",
  "fix.2.p": "Le format ou le ton ne va pas",
  "fix.2.f": "Ajoutez un exemple de bon résultat.",
  "fix.3.p": "Il a sauté une étape ou en a trop fait",
  "fix.3.f": "Précisez cette étape, ou écrivez ce qu’il ne faut pas faire.",
  "fix.4.p": "Un chiffre était faux",
  "fix.4.f": "Ajoutez une vérification : comparer les totaux aux fichiers sources.",
  "fix.d": "Changez une seule chose à la fois. Enregistrez ou téléversez la nouvelle version, puis testez de nouveau dans une nouvelle conversation.",
  "lab.prompt": "Crée un site web d’une page pour le ministère de la Santé de mon pays ({c}). Il s’adresse au public et aux équipes de santé des districts. Présente le rôle du ministère, le programme MTN, la prochaine campagne de DMM et les contacts. Le site doit marquer les esprits, évoquer clairement mon pays et se lire facilement sur un téléphone. Si tu ne connais pas une information, mets un texte provisoire bien visible. Indique « Brouillon d’exercice » sur la page et n’utilise pas de logo officiel. Enregistre le tout en un seul fichier HTML dans ce dossier.",
  "sb.a.md": "Collez le SKILL.md terminé rédigé par Claude",
  "sb.a.zip": "Pas encore enregistré dans Claude ? Téléchargez-le en ZIP à téléverser",
  "sb.md.need": "Il doit commencer par un nom et une description, entre deux lignes de ---.",
  "sb.md.ok": "Il semble complet : {s}",
  "lab.noskill": "N’utilise aucun skill pour cette tâche.",
  "lab.country.empty": "[votre pays]",
  "wx.name": "Nom",
  "wx.desc": "Description",
  "wx.desc.d": "Quand l’utiliser : le déclencheur",
  "wx.pc": "Qui est Claude, et pour qui",
  "wx.tf": "Les étapes numérotées et le résultat",
  "wx.i": "Les vérifications à faire à chaque fois",
  "rep.lab": "Atelier 1 : ce que le skill emprunté a changé",
},
};

/* ---------------------------------------------------------------- data (bilingual) */
const bi = (en, fr) => ({ en, fr });
const CHAT = bi("Chat", "Chat"), AGENT = bi("Agent", "Agent");
const TRY = bi("Try it", "L’essayer"), READ = bi("Read it first", "Le lire d’abord"), NO = bi("Don’t install", "Ne pas l’installer");

const QUIZZES = {
agent: {
  when: ["c", "tag.class"], title: "quiz.agent.title", sub: "quiz.agent.sub",
  questions: [
    { q: bi("Explain the difference between TAS1 and TAS2 to a new district officer.", "Expliquer la différence entre TAS1 et TAS2 à un nouvel agent de district."),
      opts: [CHAT, AGENT], correct: 0,
      expl: bi("One answer you read and adapt: chat.", "Une réponse que vous lisez et adaptez : le chat.") },
    { q: bi("Rename and sort 40 district report files into folders by region and year.", "Renommer et classer 40 rapports de districts dans des dossiers par région et par année."),
      opts: [CHAT, AGENT], correct: 1,
      expl: bi("Many files, a clear rule and a result on disk. In chat you would rename 40 files by hand.", "Beaucoup de fichiers, une règle claire et un résultat sur le disque. En chat, vous renommeriez 40 fichiers à la main.") },
    { q: bi("Draft three versions of a WhatsApp reminder for drug distributors before MDA.", "Rédiger trois versions d’un rappel WhatsApp pour les distributeurs avant la DMM."),
      opts: [CHAT, AGENT], correct: 0,
      expl: bi("Drafting, where you want to steer the tone at each step: chat.", "De la rédaction, où vous voulez piloter le ton à chaque étape : le chat.") },
    { q: bi("Read 15 supervision reports and list every stock-out, with the source file for each.", "Lire 15 rapports de supervision et lister chaque rupture de stock, avec le fichier source."),
      opts: [CHAT, AGENT], correct: 1,
      expl: bi("Many files, checked against their sources: an agent.", "Beaucoup de fichiers, vérifiés par rapport à leurs sources : un agent.") },
    { q: bi("“Is my project statement clear? Ask me questions about it.”", "« Mon énoncé de projet est-il clair ? Pose-moi des questions. »"),
      opts: [CHAT, AGENT], correct: 0,
      expl: bi("A conversation you need to be part of: chat.", "Une conversation à laquelle vous devez participer : le chat.") },
    { q: bi("Every month: merge the new district files and update the coverage table and brief.", "Chaque mois : fusionner les nouveaux fichiers des districts et mettre à jour le tableau et la note."),
      opts: [CHAT, AGENT], correct: 1,
      expl: bi("An agent, and because it repeats, a skill too: that is the next section.", "Un agent, et comme elle se répète, un skill aussi : c’est la section suivante.") },
  ],
},
borrow: {
  when: ["h", "tag.home"], title: "quiz.borrow.title", sub: "quiz.borrow.sub",
  questions: [
    { q: bi("Anthropic’s built-in Excel skill, already switched on in your account.", "Le skill Excel intégré d’Anthropic, déjà activé dans votre compte."),
      opts: [TRY, READ, NO], correct: 0,
      expl: bi("Built in and from the maker of Claude: just ask for the spreadsheet.", "Intégré et fourni par le créateur de Claude : demandez simplement le tableur.") },
    { q: bi("A classmate’s skill shared on Slack. You read its SKILL.md: plain instructions for formatting district summaries.", "Le skill d’un·e collègue partagé sur Slack. Vous avez lu son SKILL.md : des instructions simples pour mettre en forme des synthèses de districts."),
      opts: [TRY, READ, NO], correct: 0,
      expl: bi("You know who made it and what it says. Try it, on copies first.", "Vous savez qui l’a créé et ce qu’il dit. Essayez-le, d’abord sur des copies.") },
    { q: bi("A popular public skill for building PDF reports. You haven’t opened it yet.", "Un skill public populaire pour produire des rapports PDF. Vous ne l’avez pas encore ouvert."),
      opts: [TRY, READ, NO], correct: 1,
      expl: bi("Popular is not the same as checked. Read the SKILL.md and any scripts before you install.", "Populaire ne veut pas dire vérifié. Lisez le SKILL.md et les scripts éventuels avant d’installer.") },
    { q: bi("A skill from a site you don’t know. Its SKILL.md tells Claude to send your files to an outside web address.", "Un skill d’un site inconnu. Son SKILL.md demande à Claude d’envoyer vos fichiers vers une adresse web extérieure."),
      opts: [TRY, READ, NO], correct: 2,
      expl: bi("Sending your files elsewhere is a reason to stop. Don’t install it.", "Envoyer vos fichiers ailleurs est une raison de s’arrêter. Ne l’installez pas.") },
    { q: bi("A skill that asks you to paste patient registers so it can “clean the names”.", "Un skill qui vous demande de coller des registres de patients pour « nettoyer les noms »."),
      opts: [TRY, READ, NO], correct: 2,
      expl: bi("Patient-identifiable data is a red line, whatever the tool. Don’t install it.", "Les données permettant d’identifier des patients sont une ligne rouge, quel que soit l’outil. Ne l’installez pas.") },
  ],
},
};
const QUIZ_IDS = ["agent", "borrow"];

const SKILL_EXAMPLE = {
  en: { name: "mda-coverage-summary",
    desc: "Use when the user shares district MDA treatment reports and wants a coverage summary for a programme review.",
    role: "You are an NTD M&E officer preparing figures for a national review committee.",
    steps: "Read every district report. List any you cannot read.\nBuild one table: district, IU, total population, people treated, coverage %.\nWrite three bullet points summarising the results, in the language of the request.",
    checks: "Flag coverage under 65% and over 100%, at district and IU level.\nRecheck the totals against the source files and say what you could not verify.",
    example: "" },
  fr: { name: "mda-coverage-summary",
    desc: "À utiliser quand l’utilisateur partage des rapports de traitement DMM des districts et veut une synthèse de couverture pour une revue de programme.",
    role: "Tu es chargé·e de S&E MTN et prépares les chiffres pour un comité national de revue.",
    steps: "Lis chaque rapport de district. Liste ceux que tu ne peux pas lire.\nConstruis un tableau : district, UMO, population totale, personnes traitées, couverture %.\nRédige trois puces de synthèse, dans la langue de la demande.",
    checks: "Signale les couvertures sous 65 % et au-dessus de 100 %, au niveau du district et de l’UMO.\nRevérifie les totaux par rapport aux fichiers sources et dis ce que tu n’as pas pu vérifier.",
    example: "" },
};

/* ---------------------------------------------------------------- state */
const LS_KEY = "c2_state_v1";
const DEFAULTS = () => ({
  lang: null,
  quizzes: { agent: {}, borrow: {} },
  r: { chat: "", cowork: "", trust: "", caught: "", espen: "", lab: "", country: "" },
  sb: { source: "", name: "", desc: "", role: "", steps: "", checks: "", example: "", test: "", md: "" },
  pj: { v1: "", v2: "", changed: "", name: "" },
  steps: [],          // [{ id, text, kind: "r" | "o" | "" }]
  chosen: null,       // step id
  seen: {},
});
let S = DEFAULTS();

function save() { try { localStorage.setItem(LS_KEY, JSON.stringify(S)); } catch (e) { /* private mode */ } }
function load() {
  let raw = null;
  try { raw = JSON.parse(localStorage.getItem(LS_KEY) || "null"); } catch (e) { raw = null; }
  const d = DEFAULTS();
  if (raw && typeof raw === "object") {
    S = Object.assign(d, raw);
    ["r", "sb", "pj"].forEach((k) => { S[k] = Object.assign(DEFAULTS()[k], raw[k] || {}); });
    S.quizzes = {};
    QUIZ_IDS.forEach((id) => { S.quizzes[id] = Object.assign({}, raw.quizzes && raw.quizzes[id]); });
    S.steps = Array.isArray(raw.steps) ? raw.steps.filter((x) => x && typeof x.text === "string") : [];
    S.seen = Object.assign({}, raw.seen || {});
  } else {
    S = d;
  }
  if (S.lang !== "en" && S.lang !== "fr") {
    let l = "en";
    try {
      const q = new URLSearchParams(location.search).get("lang"), saved = localStorage.getItem("amplify-lang");
      if (q === "fr" || q === "en") l = q;
      else if (saved === "fr" || saved === "en") l = saved;
      else if (/^fr\b/i.test(navigator.language || "")) l = "fr";
    } catch (e) { /* ignore */ }
    S.lang = l;
  }
}

/* ---------------------------------------------------------------- helpers */
const $ = (s) => document.querySelector(s);
const $$ = (s) => Array.from(document.querySelectorAll(s));
const t = (k) => (DICT[S.lang] && DICT[S.lang][k] != null ? DICT[S.lang][k] : DICT.en[k] != null ? DICT.en[k] : k);
const tf = (k, o) => t(k).replace(/\{(\w+)\}/g, (_, n) => (o[n] != null ? o[n] : ""));
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const v = (b) => (typeof b === "string" ? b : b[S.lang] || b.en);
const trim = (s) => String(s || "").trim();
const ICON_PATHS = { check: '<path d="M20 6 9 17l-5-5"/>' };
const icon = (name) => '<svg class="i" width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICON_PATHS[name] + "</svg>";
const withCheck = (txt) => icon("check") + " " + esc(txt);

function showToast(msg, ico) {
  const el = $("#toast");
  el.innerHTML = (ico ? icon(ico) + " " : "") + esc(msg);
  el.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => el.classList.remove("show"), 2000);
}
async function copyText(text) {
  let ok = false;
  try { await navigator.clipboard.writeText(text); ok = true; } catch (e) { /* fallback */ }
  if (!ok) {
    const ta = document.createElement("textarea");
    ta.value = text; document.body.appendChild(ta); ta.select();
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    ta.remove();
  }
  return ok;
}
function download(name, blob) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = name;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

/* ---------------------------------------------------------------- i18n */
function harvestEnglish() {
  $$("[data-i18n]").forEach((el) => { const k = el.dataset.i18n; if (DICT.en[k] == null) DICT.en[k] = el.textContent.trim(); });
  $$("[data-i18n-ph]").forEach((el) => { const k = el.dataset.i18nPh; if (DICT.en[k] == null) DICT.en[k] = el.getAttribute("placeholder") || ""; });
}
function applyI18n() {
  document.documentElement.lang = S.lang;
  $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  $$("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
  ["en", "fr"].forEach((l) => {
    const b = $("#lang-" + l);
    b.classList.toggle("active", S.lang === l);
    b.setAttribute("aria-pressed", S.lang === l);
  });
  $("#practice-dl").href = S.lang === "fr" ? "practice/AMPLIFY-fichiers-exercice.zip" : "practice/AMPLIFY-practice-files.zip";
}
function setLang(l) {
  S.lang = l; save();
  try { localStorage.setItem("amplify-lang", l); } catch (e) { /* ignore */ }
  applyI18n(); renderDynamic();
}

/* ---------------------------------------------------------------- quizzes */
function quizPassed(id) { return QUIZZES[id].questions.every((_, i) => S.quizzes[id][i]); }
function updateNavChecks() {
  const n = QUIZ_IDS.filter(quizPassed).length, el = $("#nav-checks");
  el.textContent = t("nav.checks") + " " + n + "/" + QUIZ_IDS.length;
  el.classList.toggle("done", n === QUIZ_IDS.length);
}
function renderQuiz(id) {
  const def = QUIZZES[id], el = $("#quiz-" + id); if (!def || !el) return;
  const st = S.quizzes[id];
  const done = def.questions.filter((_, i) => st[i]).length, all = done === def.questions.length;
  el.innerHTML =
    '<div class="quiz-head"><div><h3>' + esc(t(def.title)) + ' <span class="when w-' + def.when[0] + '">' + esc(t(def.when[1])) + '</span></h3><p class="hint">' + esc(t(def.sub)) + "</p></div>" +
    '<span class="score-chip' + (all ? " full" : "") + '">' + done + "/" + def.questions.length + "</span></div>" +
    '<div class="quiz-body">' + def.questions.map((q, i) => {
      const answered = !!st[i];
      return '<div class="q-item' + (answered ? " q-done" : "") + '" data-q="' + i + '">' +
        '<p class="q-msg"><span class="q-n">Q' + (i + 1) + "</span> " + esc(v(q.q)) + "</p>" +
        '<div class="q-opts">' + q.opts.map((o, j) =>
          '<button type="button" class="q-opt' + (answered && j === q.correct ? " correct" : "") + '"' + (answered ? " disabled" : "") + ' data-opt="' + j + '">' + esc(v(o)) + "</button>").join("") +
        "</div>" +
        '<p class="q-expl' + (answered ? " show" : "") + '">' + esc(v(q.expl)) + "</p>" +
        '<p class="q-try">' + esc(t("q.try")) + "</p></div>";
    }).join("") + "</div>" +
    '<div class="quiz-passed' + (all ? " show" : "") + '">' + withCheck(t("quiz.pass")) + "</div>";
}
function wireQuizzes() {
  QUIZ_IDS.forEach((id) => {
    const root = $("#quiz-" + id); if (!root) return;
    root.addEventListener("click", (e) => {
      const btn = e.target.closest(".q-opt"); if (!btn || btn.disabled) return;
      const item = btn.closest(".q-item"), qIdx = +item.dataset.q, q = QUIZZES[id].questions[qIdx];
      if (S.quizzes[id][qIdx]) return;
      if (+btn.dataset.opt === q.correct) {
        S.quizzes[id][qIdx] = 1; save(); renderQuiz(id); updateNavChecks(); updateProgress();
        if (quizPassed(id)) showToast(t("toast.quiz"), "check");
      } else {
        btn.classList.add("wrong");
        item.classList.remove("q-wrong"); void item.offsetWidth; item.classList.add("q-wrong");
        item.querySelector(".q-try").style.display = "block";
      }
    });
  });
}

/* ---------------------------------------------------------------- hands-on reflections */
function wireHandsOn() {
  $$("[data-r]").forEach((el) => {
    el.value = S.r[el.dataset.r] || "";
    el.addEventListener("input", () => { S.r[el.dataset.r] = el.value; save(); renderLab(); updateProgress(); });
  });
  $("#ho-copy").addEventListener("click", async () => { await copyText(t("ho.task")); showToast(t("toast.copy")); });
  $("#es-copy").addEventListener("click", async () => { await copyText(t("es.prompt")); showToast(t("toast.copy")); });
}
/* breakout 1: same prompt both rounds; round 1 adds the "no skills" line because Impeccable is already installed */
const labPrompt = () => tf("lab.prompt", { c: trim(S.r.country) || t("lab.country.empty") });
function renderLab() { $("#lab-prompt").textContent = labPrompt(); }
function wireLab() {
  const copy = (id, text) => $(id).addEventListener("click", async () => { await copyText(text()); showToast(t("toast.copy")); });
  copy("#lab-copy-repo", () => "pbakaus/impeccable");
  copy("#lab-copy-1", () => labPrompt() + "\n\n" + t("lab.noskill"));
  copy("#lab-copy-2", labPrompt);
}
/* worked example: each part of the file next to the P-T-C-F-I letters it comes from */
function renderWorked() {
  const ex = SKILL_EXAMPLE[S.lang] || SKILL_EXAMPLE.en;
  const letters = (s) => s.split("").map((l) => '<span class="wx-l" style="background:var(--c-' + l + "-bg);color:var(--c-" + l + ')">' + l + "</span>").join("");
  const row = (head, sub, code) => '<div class="wx-row"><div class="wx-k">' + head + (sub ? "<span>" + esc(sub) + "</span>" : "") + "</div><pre>" + esc(code) + "</pre></div>";
  $("#wx-rows").innerHTML =
    row("<b>" + esc(t("wx.name")) + "</b>", "", "name: " + ex.name) +
    row("<b>" + esc(t("wx.desc")) + "</b>", t("wx.desc.d"), "description: " + ex.desc) +
    row(letters("PC"), t("wx.pc"), ex.role) +
    row(letters("TF"), t("wx.tf"), lines(ex.steps).map((x, i) => (i + 1) + ". " + x).join("\n")) +
    row(letters("I"), t("wx.i"), lines(ex.checks).map((x) => "- " + x).join("\n"));
}
const handsOnDone = () => ["chat", "cowork", "trust", "caught"].filter((k) => trim(S.r[k])).length >= 3;

/* ---------------------------------------------------------------- skill builder */
const slugify = (s) => String(s || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
  .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 64).replace(/-+$/, "");
const nameValid = (s) => /^[a-z0-9]+(-[a-z0-9]+)*$/.test(s) && s.length <= 64;
const lines = (s) => String(s || "").split(/\r?\n/).map((x) => x.replace(/^\s*(?:[-*•]|\d+[.)])\s*/, "").trim()).filter(Boolean);

function yamlValue(s) {
  const one = String(s).replace(/\s+/g, " ").trim();
  return /[:#"'\[\]{}&*!|>%@`,]|^[-?]/.test(one) ? JSON.stringify(one) : one;
}
function skillReady() {
  const b = S.sb;
  return nameValid(trim(b.name)) && !!trim(b.desc) && trim(b.desc).length <= 1024 && lines(b.steps).length > 0;
}
/* Way A: the SKILL.md Claude wrote, pasted back in. Tolerates a surrounding code fence. */
function pastedSkill() {
  const md = trim(S.sb.md).replace(/^```[a-z]*\s*\n/i, "").replace(/\n```\s*$/, "").trim();
  const fm = md.match(/^---\s*\n([\s\S]*?)\n---/), name = fm && fm[1].match(/^name:\s*["']?([^"'\n]+?)["']?\s*$/m);
  const ok = !!name && nameValid(name[1]) && /^description:\s*\S/m.test(fm[1]) && md.length > fm[0].length;
  return { md, ok, name: ok ? name[1] : "" };
}
const skillDone = () => pastedSkill().ok || skillReady();
function skillMd() {
  const b = S.sb, name = trim(b.name) || "my-skill";
  const title = name.split("-").map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
  let md = "---\nname: " + name + "\ndescription: " + yamlValue(trim(b.desc) || "…") + "\n---\n\n# " + title + "\n";
  if (trim(b.role)) md += "\n" + trim(b.role) + "\n";
  const st = lines(b.steps);
  if (st.length) md += "\n## " + t("sb.h.steps") + "\n\n" + st.map((x, i) => (i + 1) + ". " + x).join("\n") + "\n";
  const ch = lines(b.checks);
  if (ch.length) md += "\n## " + t("sb.h.checks") + "\n\n" + ch.map((x) => "- " + x).join("\n") + "\n";
  if (trim(b.example)) md += "\n## " + t("sb.h.example") + "\n\n" + trim(b.example) + "\n";
  return md;
}
function renderBuilder() {
  const src = trim(S.sb.source);
  $("#sb-ask").textContent = tf("sb.ask", { prompt: src || t("sb.ask.empty") });
  const a = pastedSkill();
  $("#sb-md-status").textContent = !a.md ? "" : a.ok ? tf("sb.md.ok", { s: a.name }) : t("sb.md.need");
  $("#sb-a-zip").disabled = !a.ok;
  $("#sb-preview").textContent = skillMd();
  const name = trim(S.sb.name), msg = $("#sb-name-msg");
  msg.className = "sb-msg";
  if (!name) msg.textContent = t("sb.name.empty");
  else if (!nameValid(name)) { msg.textContent = tf("sb.name.bad", { s: slugify(name) || "my-skill" }); msg.classList.add("bad"); }
  else { msg.textContent = tf("sb.name.ok", { s: name }); msg.classList.add("ok"); }
  const status = $("#sb-status");
  if (trim(S.sb.desc).length > 1024) status.textContent = t("sb.desc.long");
  else status.textContent = skillReady() ? tf("sb.ready", { s: name }) : t("sb.need");
  ["#sb-zip", "#sb-md"].forEach((s) => { $(s).disabled = !skillReady(); });
}
function setupBuilderFromState() {
  $$("[data-sb]").forEach((el) => { el.value = S.sb[el.dataset.sb] || ""; });
}
function wireBuilder() {
  $("#builder").addEventListener("input", (e) => {
    const el = e.target.closest("[data-sb]"); if (!el) return;
    S.sb[el.dataset.sb] = el.value; save(); renderBuilder(); updateProgress();
  });
  $("#builder").addEventListener("change", (e) => {
    const el = e.target.closest('[data-sb="name"]'); if (!el) return;
    if (trim(el.value) && !nameValid(trim(el.value))) { el.value = slugify(el.value); S.sb.name = el.value; save(); renderBuilder(); updateProgress(); }
  });
  $("#sb-ask-copy").addEventListener("click", async () => { await copyText($("#sb-ask").textContent); showToast(t("toast.copy")); });
  $("#sb-example").addEventListener("click", () => {
    const ex = SKILL_EXAMPLE[S.lang] || SKILL_EXAMPLE.en;
    Object.assign(S.sb, { name: ex.name, desc: ex.desc, role: ex.role, steps: ex.steps, checks: ex.checks, example: ex.example });
    save(); setupBuilderFromState(); renderBuilder(); updateProgress();
  });
  $("#sb-clear").addEventListener("click", () => {
    Object.assign(S.sb, { name: "", desc: "", role: "", steps: "", checks: "", example: "" });
    save(); setupBuilderFromState(); renderBuilder(); updateProgress();
  });
  $("#sb-copy").addEventListener("click", async () => { await copyText(skillMd()); showToast(t("toast.copy")); });
  $("#sb-a-zip").addEventListener("click", () => {
    const a = pastedSkill(); if (!a.ok) return;
    download(a.name + ".zip", makeZip([{ path: a.name + "/", data: "" }, { path: a.name + "/SKILL.md", data: a.md + "\n" }]));
    showToast(t("sb.dl"));
  });
  $("#sb-md").addEventListener("click", () => {
    if (!skillReady()) return;
    download("SKILL.md", new Blob([skillMd()], { type: "text/markdown;charset=utf-8" }));
    showToast(t("sb.dl"));
  });
  $("#sb-zip").addEventListener("click", () => {
    if (!skillReady()) return;
    const name = trim(S.sb.name);
    download(name + ".zip", makeZip([{ path: name + "/", data: "" }, { path: name + "/SKILL.md", data: skillMd() }]));
    showToast(t("sb.dl"));
  });
}

/* Minimal ZIP writer (stored, no compression): enough for a skill folder. */
const CRC_TABLE = (() => { const tb = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; tb[n] = c >>> 0; } return tb; })();
function crc32(bytes) { let c = 0xffffffff; for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; }
function makeZip(entries) {
  const enc = new TextEncoder(), chunks = [], central = [];
  let offset = 0;
  const now = new Date();
  const dosTime = (now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() >> 1);
  const dosDate = ((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate();
  entries.forEach((e) => {
    const name = enc.encode(e.path), data = enc.encode(e.data), crc = crc32(data);
    const lh = new DataView(new ArrayBuffer(30));
    lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0x0800, true); lh.setUint16(8, 0, true);
    lh.setUint16(10, dosTime, true); lh.setUint16(12, dosDate, true); lh.setUint32(14, crc, true);
    lh.setUint32(18, data.length, true); lh.setUint32(22, data.length, true); lh.setUint16(26, name.length, true); lh.setUint16(28, 0, true);
    chunks.push(new Uint8Array(lh.buffer), name, data);
    const ch = new DataView(new ArrayBuffer(46));
    ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint16(8, 0x0800, true); ch.setUint16(10, 0, true);
    ch.setUint16(12, dosTime, true); ch.setUint16(14, dosDate, true); ch.setUint32(16, crc, true);
    ch.setUint32(20, data.length, true); ch.setUint32(24, data.length, true); ch.setUint16(28, name.length, true);
    ch.setUint16(30, 0, true); ch.setUint16(32, 0, true); ch.setUint16(34, 0, true); ch.setUint16(36, 0, true);
    ch.setUint32(38, e.path.endsWith("/") ? 0x10 : 0, true); ch.setUint32(42, offset, true);
    central.push(new Uint8Array(ch.buffer), name);
    offset += 30 + name.length + data.length;
  });
  const cdSize = central.reduce((n, c) => n + c.length, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true); end.setUint16(8, entries.length, true); end.setUint16(10, entries.length, true);
  end.setUint32(12, cdSize, true); end.setUint32(16, offset, true);
  return new Blob([...chunks, ...central, new Uint8Array(end.buffer)], { type: "application/zip" });
}

/* ---------------------------------------------------------------- project breakout */
function projectPrompt() { return tf("pj.prompt", { v1: trim(S.pj.v1) || t("pj.prompt.empty") }); }
function setupProjectFromState() {
  $$("[data-pj]").forEach((el) => { el.value = S.pj[el.dataset.pj] || ""; });
}
function prefillFromSession1() {
  if (trim(S.pj.v1)) return;
  try {
    const c1 = JSON.parse(localStorage.getItem("c1_state_v2") || "null");
    const st = c1 && c1.seed && trim(c1.seed.statement);
    if (st) { S.pj.v1 = st; save(); $("#pj-file-msg").textContent = t("pj.from.c1"); }
  } catch (e) { /* ignore */ }
}
function renderSteps() {
  const ul = $("#pj-steps");
  ul.innerHTML = S.steps.map((s) =>
    '<li data-id="' + s.id + '"><span class="st-text">' + esc(s.text) + "</span>" +
    '<span class="ro-group" role="group">' +
    '<button type="button" class="ro-btn' + (s.kind === "r" ? " on r" : "") + '" data-kind="r" aria-pressed="' + (s.kind === "r") + '">' + esc(t("pj.r")) + "</button>" +
    '<button type="button" class="ro-btn' + (s.kind === "o" ? " on o" : "") + '" data-kind="o" aria-pressed="' + (s.kind === "o") + '">' + esc(t("pj.o")) + "</button>" +
    "</span>" +
    '<button type="button" class="ro-del" data-del aria-label="' + esc(t("pj.del")) + '">×</button></li>').join("");
  const r = S.steps.filter((s) => s.kind === "r").length, o = S.steps.filter((s) => s.kind === "o").length;
  $("#pj-steps-sum").textContent = S.steps.length ? tf("pj.sum", { n: S.steps.length, r, o, u: S.steps.length - r - o }) : "";
  const reps = S.steps.filter((s) => s.kind === "r");
  if (S.chosen && !reps.some((s) => s.id === S.chosen)) { S.chosen = null; save(); }
  $("#pj-pick").innerHTML = reps.length
    ? reps.map((s) => '<label class="seed-radio"><input type="radio" name="pj-pick" value="' + s.id + '"' + (S.chosen === s.id ? " checked" : "") + "> " + esc(s.text) + "</label>").join("")
    : '<p class="hint">' + esc(t("pj.pick.none")) + "</p>";
}
function wireProject() {
  $("#project").addEventListener("input", (e) => {
    const el = e.target.closest("[data-pj]"); if (!el) return;
    S.pj[el.dataset.pj] = el.value; save();
    if (el.dataset.pj === "v1") $("#pj-prompt").textContent = projectPrompt();
    updateProgress();
  });
  $("#pj-copy").addEventListener("click", async () => { await copyText(projectPrompt()); showToast(t("toast.copy")); });
  const add = () => {
    const inp = $("#pj-step-in"), txt = trim(inp.value); if (!txt) return;
    S.steps.push({ id: "s" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), text: txt.slice(0, 200), kind: "" });
    inp.value = ""; save(); renderSteps(); updateProgress(); inp.focus();
  };
  $("#pj-step-add").addEventListener("click", add);
  $("#pj-step-in").addEventListener("keydown", (e) => { if (e.key === "Enter") { e.preventDefault(); add(); } });
  $("#pj-steps").addEventListener("click", (e) => {
    const li = e.target.closest("li[data-id]"); if (!li) return;
    const step = S.steps.find((s) => s.id === li.dataset.id); if (!step) return;
    if (e.target.closest("[data-del]")) S.steps = S.steps.filter((s) => s !== step);
    else { const b = e.target.closest("[data-kind]"); if (!b) return; step.kind = step.kind === b.dataset.kind ? "" : b.dataset.kind; }
    save(); renderSteps(); updateProgress();
  });
  $("#pj-pick").addEventListener("change", (e) => {
    if (e.target.name !== "pj-pick") return;
    S.chosen = e.target.value; save(); updateProgress();
  });
  $("#pj-to-builder").addEventListener("click", () => {
    const step = S.steps.find((s) => s.id === S.chosen);
    if (!step) { showToast(t("pj.tobuilder.none")); return; }
    if (!trim(S.sb.name)) S.sb.name = slugify(step.text).split("-").slice(0, 5).join("-");
    if (!trim(S.sb.desc)) S.sb.desc = tf("pj.desc.from", { s: step.text });
    save(); setupBuilderFromState(); renderBuilder(); updateProgress();
    $("#sb-wayb").open = true;
    $("#builder").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  $("#pj-file").addEventListener("change", async (e) => {
    const f = e.target.files && e.target.files[0]; if (!f) return;
    const msg = $("#pj-file-msg");
    try {
      const html = await f.text();
      const m = html.match(/<script[^>]*id="amplify-problem-data"[^>]*>([\s\S]*?)<\/script>/);
      if (!m) { msg.textContent = t("pj.file.bad"); return; }
      const d = JSON.parse(m[1]);
      const st = d && d.statement && trim(d.statement.pasted);
      if (!st) { msg.textContent = t("pj.file.none"); return; }
      S.pj.v1 = st;
      if (!trim(S.pj.name) && d.student && trim(d.student.name)) S.pj.name = trim(d.student.name);
      save(); setupProjectFromState(); $("#pj-prompt").textContent = projectPrompt();
      msg.textContent = t("pj.file.ok"); updateProgress();
    } catch (err) { msg.textContent = t("pj.file.bad"); }
    e.target.value = "";
  });
  $("#ex-btn").addEventListener("click", exportFile);
}

/* ---------------------------------------------------------------- progress + page seen */
function activity() {
  return {
    handson: handsOnDone(),
    skill: skillDone(),
    v2: !!trim(S.pj.v2),
    sort: S.steps.length >= 3 && S.steps.every((s) => s.kind),
    pick: !!S.chosen && S.steps.some((s) => s.id === S.chosen && s.kind === "r"),
  };
}
function pageSeenData() {
  const list = $$("section.section[id]").map((sec) => ({ id: sec.id, title: ((sec.querySelector("h2") || {}).textContent || sec.id).replace(/^\s*\d+\s*·\s*/, "").trim(), seen: !!S.seen[sec.id] }));
  const n = list.filter((x) => x.seen).length;
  return { sections: list, total: list.length, seen: n, complete: list.length > 0 && n === list.length };
}
function updateProgress() {
  const a = activity(), keys = Object.keys(a), n = keys.filter((k) => a[k]).length, frac = n / keys.length;
  const ring = $("#ring-fg"), c = 2 * Math.PI * 17;
  ring.style.strokeDasharray = c; ring.style.strokeDashoffset = c * (1 - frac);
  $("#ring-label").textContent = n + "/" + keys.length;
  $("#map-bar").style.width = frac * 100 + "%";
  const pg = pageSeenData();
  const rows = keys.map((k) => [t("ex.s." + k), a[k], a[k] ? t("ex.done") : t("ex.todo")]);
  rows.push([t("ex.s.page"), pg.complete, pg.complete ? t("ex.done") : pg.seen + "/" + pg.total + " " + t("ex.sections")]);
  $("#ex-status").innerHTML = rows.map(([label, ok, st]) =>
    '<li class="' + (ok ? "ok" : "") + '"><span>' + esc(label) + '</span> <span class="st">' + (ok ? withCheck(st) : esc(st)) + "</span></li>").join("");
  $("#ex-missing").hidden = rows.every((r) => r[1]);
}
function wirePageSeen() {
  const secs = $$("section.section[id]"); if (!secs.length) return;
  const stats = {}, MIN_DWELL = 900;
  let ticking = false, lastT = 0;
  function check() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const vh = window.innerHeight, now = performance.now(), dt = lastT ? Math.min(now - lastT, 2000) : 0;
      lastT = now;
      let dirty = false, pending = false;
      secs.forEach((sec) => {
        if (S.seen[sec.id]) return;
        const st = stats[sec.id] || (stats[sec.id] = { top: false, bottom: false, ms: 0 });
        const r = sec.getBoundingClientRect(), inView = r.top < vh && r.bottom > 0;
        if (inView) st.ms += dt;
        if (r.top >= 0 && r.top < vh) st.top = true;
        if (r.bottom > -40 && r.bottom <= vh + 120) st.bottom = true;
        if (st.top && st.bottom && st.ms >= MIN_DWELL) { S.seen[sec.id] = 1; dirty = true; } else if (inView) pending = true;
      });
      if (dirty) { save(); updateProgress(); }
      if (pending && !check._t) check._t = setTimeout(() => { check._t = null; check(); }, 250);
    });
  }
  window.addEventListener("scroll", check, { passive: true });
  check();
}

/* ---------------------------------------------------------------- export */
function fileData() {
  const step = S.steps.find((s) => s.id === S.chosen);
  return {
    format: "amplify-session-file", version: 1, session: 2,
    exportedAt: new Date().toISOString(), lang: S.lang,
    student: { name: trim(S.pj.name) },
    complete: activity(),
    page: pageSeenData(),
    skillChecks: { passed: QUIZ_IDS.filter(quizPassed).length, total: QUIZ_IDS.length },
    handsOn: { chat: trim(S.r.chat), cowork: trim(S.r.cowork), trust: trim(S.r.trust), caught: trim(S.r.caught), espen: trim(S.r.espen), lab: trim(S.r.lab) },
    skill: { name: pastedSkill().name || trim(S.sb.name), ready: skillDone(), md: trim(S.sb.md) ? pastedSkill().md : skillReady() || trim(S.sb.desc) ? skillMd() : "", test: trim(S.sb.test) },
    project: { v1: trim(S.pj.v1), v2: trim(S.pj.v2), changed: trim(S.pj.changed), prompt: projectPrompt(),
      steps: S.steps.map((s) => ({ text: s.text, kind: s.kind || null })), chosen: step ? step.text : "" },
  };
}
function fileHtml(d) {
  const val = (x) => (x ? '<div class="v">' + esc(x) + "</div>" : '<div class="v empty">' + esc(t("rep.empty")) + "</div>");
  const row = (label, x) => '<div class="row"><div class="k">' + esc(label) + "</div>" + val(x) + "</div>";
  const status = (ok) => '<span class="badge ' + (ok ? "ok" : "todo") + '">' + (ok ? withCheck(t("ex.done")) : esc(t("ex.todo"))) + "</span>";
  const date = new Date(d.exportedAt).toLocaleString(d.lang === "fr" ? "fr-FR" : "en-GB", { dateStyle: "long", timeStyle: "short" });
  const json = JSON.stringify(d).replace(/</g, "\\u003c");
  const stepsTxt = d.project.steps.map((s) => (s.kind === "r" ? "R" : s.kind === "o" ? (d.lang === "fr" ? "U" : "O") : "?") + " · " + s.text).join("\n");
  return '<!doctype html><html lang="' + d.lang + '"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
    "<title>AMPLIFY 2027 · " + esc(t("rep.title")) + (d.student.name ? " · " + esc(d.student.name) : "") + "</title><style>" +
    ":root{--fg:#1d2433;--muted:#5d6678;--line:#dfe3ea;--accent:#2f55d4;--soft:#eef2fc;--ok:#1f7a4d;--warn:#a35a00}" +
    "*{box-sizing:border-box}body{margin:0;background:#f4f6f9;color:var(--fg);font:15px/1.55 system-ui,-apple-system,Segoe UI,sans-serif}" +
    "main{max-width:760px;margin:0 auto;padding:32px 16px 48px}header{border-bottom:2px solid var(--accent);padding-bottom:14px;margin-bottom:20px}" +
    "h1{margin:0 0 2px;font-size:26px}.sub{color:var(--muted);font-size:14px;margin:0 0 6px}.i{width:1em;height:1em;vertical-align:-.125em}" +
    ".meta{color:var(--muted);font-size:14px}.final{background:var(--soft);border:1px solid var(--accent);border-radius:10px;padding:14px 16px;margin:0 0 20px}" +
    ".final .k{font-size:12px;text-transform:uppercase;letter-spacing:.06em;color:var(--accent);font-weight:700}.final p{margin:6px 0 0;font-size:17px}" +
    "section{background:#fff;border:1px solid var(--line);border-radius:10px;padding:14px 16px;margin:0 0 14px}" +
    "h2{font-size:17px;margin:0 0 10px;display:flex;justify-content:space-between;gap:10px;align-items:baseline;flex-wrap:wrap}" +
    ".badge{font-size:12px;font-weight:600;padding:2px 10px;border-radius:999px}.badge.ok{background:#e3f4ea;color:var(--ok)}.badge.todo{background:#fdf0dd;color:var(--warn)}" +
    ".row{padding:8px 0;border-top:1px dotted var(--line)}.row:first-of-type{border-top:0}.k{font-size:13px;color:var(--muted);font-weight:600}" +
    ".v{white-space:pre-wrap;overflow-wrap:anywhere}.v.empty{color:var(--warn);font-style:italic}" +
    "pre{white-space:pre-wrap;background:#0b0f1a;color:#e6e8ee;border-radius:8px;padding:12px;font:13px/1.5 ui-monospace,Menlo,monospace}" +
    "details{margin-top:8px;font-size:13px;color:var(--muted)}footer{color:var(--muted);font-size:13px;margin-top:20px}@media print{body{background:#fff}details{display:none}}" +
    "</style></head><body><main><header>" +
    "<h1>" + esc(t("rep.title")) + '</h1><p class="sub">AMPLIFY 2027 · ' + esc(t("rep.sub")) + '</p><div class="meta">' + esc(t("rep.student")) + ": <strong>" + esc(d.student.name || t("rep.empty")) + "</strong> · " + esc(t("rep.date")) + ": " + esc(date) + "</div></header>" +
    (d.project.v2 ? '<div class="final"><div class="k">' + esc(t("rep.statement")) + "</div><p>" + esc(d.project.v2) + "</p></div>" : "") +
    "<section><h2>1 · " + esc(t("rep.s1")) + status(d.page.complete && d.skillChecks.passed >= d.skillChecks.total) + "</h2>" +
    '<div class="meta">' + esc(t("rep.s1.note")) + "</div>" +
    row(t("ex.s.page"), d.page.seen + "/" + d.page.total) +
    row(t("nav.checks"), d.skillChecks.passed + "/" + d.skillChecks.total + " " + t("rep.completed")) + "</section>" +
    "<section><h2>2 · " + esc(t("rep.s2")) + status(d.complete.handson) + "</h2>" +
    row(t("ho.r.chat"), d.handsOn.chat) + row(t("ho.r.cowork"), d.handsOn.cowork) + row(t("ho.r.trust"), d.handsOn.trust) + row(t("ho.r.caught"), d.handsOn.caught) + row(t("rep.lab"), d.handsOn.lab) + row(t("rep.espen"), d.handsOn.espen) + "</section>" +
    "<section><h2>3 · " + esc(t("rep.s3")) + (d.skill.name ? " · " + esc(d.skill.name) : "") + status(d.complete.skill) + "</h2>" +
    '<div class="row"><div class="k">' + esc(t("rep.skillmd")) + "</div>" + (d.skill.md ? "<pre>" + esc(d.skill.md) + "</pre>" : val("")) + "</div>" +
    row(t("rep.test"), d.skill.test) + "</section>" +
    "<section><h2>4 · " + esc(t("rep.s4")) + status(d.complete.v2 && d.complete.sort && d.complete.pick) + "</h2>" +
    row(t("rep.v1"), d.project.v1) + row(t("rep.v2"), d.project.v2) + row(t("rep.changed"), d.project.changed) +
    "<details><summary>" + esc(t("rep.prompt")) + "</summary><pre>" + esc(d.project.prompt) + "</pre></details>" +
    row(t("rep.steps"), stepsTxt) + row(t("rep.pick"), d.project.chosen) + "</section>" +
    "<footer>" + esc(t("rep.foot")) + "</footer></main>" +
    '<script type="application/json" id="amplify-session2-data">' + json + "</script></body></html>";
}
function exportFile() {
  const d = fileData();
  const slug = d.student.name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Za-z0-9]+/g, "-").replace(/^-|-$/g, "") || "student";
  download("AMPLIFY-session2-" + slug + ".html", new Blob([fileHtml(d)], { type: "text/html;charset=utf-8" }));
  showToast(t("ex.toast"));
}

/* ---------------------------------------------------------------- scroll: progress bar + scrollspy */
function wireScroll() {
  const bar = $("#progress-bar"), links = $$(".map ol a");
  const sections = links.map((a) => document.getElementById(a.getAttribute("href").slice(1))).filter(Boolean);
  let ticking = false;
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const h = document.documentElement, max = h.scrollHeight - h.clientHeight;
      bar.style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
      let current = null;
      sections.forEach((sec) => { if (sec.getBoundingClientRect().top <= 120) current = sec.id; });
      links.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* ---------------------------------------------------------------- init */
function renderDynamic() {
  QUIZ_IDS.forEach(renderQuiz);
  updateNavChecks();
  renderLab();
  renderWorked();
  renderBuilder();
  $("#pj-prompt").textContent = projectPrompt();
  renderSteps();
  updateProgress();
}
function init() {
  harvestEnglish();
  load();
  prefillFromSession1();
  $("#lang-en").addEventListener("click", () => setLang("en"));
  $("#lang-fr").addEventListener("click", () => setLang("fr"));
  applyI18n();
  wireQuizzes();
  wireHandsOn();
  wireLab();
  setupBuilderFromState();
  wireBuilder();
  if (trim(S.sb.name) || trim(S.sb.desc) || trim(S.sb.steps)) $("#sb-wayb").open = true;
  setupProjectFromState();
  wireProject();
  wireScroll();
  wirePageSeen();
  renderDynamic();
}
init();
