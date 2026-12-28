/* English is the base language: its shape is what every other language file must follow.
   Say only what is true of the Nero version that people download from this site. */
const en = {
  tagline: "AI agent for Windows",
  ui: {
    language: "Language",
    skip: "Skip to content",
    menu: "Open menu",
    close: "Close",
    pause: "Pause video",
    play: "Play video",
  },
  nav: {
    how: "How it works",
    safety: "Safety",
    pricing: "Pricing",
    about: "About",
    faq: "FAQ",
  },
  actions: {
    download: "Download Nero",
    send: "Send the link to my computer",
    seeHow: "See how it works",
  },
  hero: {
    titleA: "State the goal.",
    titleB: "Nero gets it done.",
    body: "An AI agent for your Windows computer. It works with your files, apps and code, and asks before anything risky.",
    film: "Scripted demo, sped up. Results depend on the AI model you choose.",
  },
  examples: {
    label: "What you can ask for",
    items: [
      ["Make a presentation", "Name the topic. Nero writes the slides and gives you a real PowerPoint file."],
      ["Fix a bug", "Nero finds the wrong line, shows you the change and runs the checks."],
      ["Explain what’s on screen", "Select any text and press Alt+G. Nero explains, translates or shortens it right there."],
    ],
  },
  how: {
    label: "How it works",
    title: "You ask, Nero works, you decide",
    items: [
      ["Say what you need", "Write it the way you would tell a colleague. There are no commands to learn."],
      ["See the plan first", "Nero breaks the task into steps and shows which one it is on."],
      ["Approve the risky parts", "Deleting, sending, installing and terminal commands wait for your click. Stop or Esc ends the work at once."],
      ["Check it, or undo it", "Nero saves a checkpoint before it edits files and runs a check afterwards. One step takes you back."],
    ],
  },
  code: {
    title: "Files, code and the agent in one window",
    body: "Nero Code opens your project, reads it, edits the right lines and runs commands. The page you are building stays right next to the chat.",
    points: [
      ["File list", "The whole project, with any file one click away."],
      ["Editor", "Every line the agent changed is marked."],
      ["Terminal", "Nero asks before it runs a command."],
      ["Result", "See the finished page in the same window."],
    ],
    cli: ["In any terminal too", "Type nero in VS Code or any terminal, and the agent starts in the folder you are in."],
    connect: ["With the services you use", "Connect GitHub, Notion, Slack, databases and your own MCP servers."],
  },
  browser: {
    title: "A Windows browser built on Chromium",
    body: "Nero Browser runs on the engine behind Chrome and Edge, so the sites you know open as usual. It is a separate app that installs together with Nero AI.",
  },
  safety: {
    title: "Where your data goes",
    items: [
      ["Local model", "With Ollama, everything is processed on your own computer."],
      ["Online model", "Your request goes to the provider you chose, and only after you add a key."],
      ["Passwords and keys", "SSH keys, credential files and password fields are closed to the agent."],
      ["Isolation", "If you want, commands run in a sandbox: no network, nothing outside the project folder."],
    ],
  },
  setup: {
    title: "Start in three steps",
    steps: [
      ["Download and install", "Nero and Nero Browser come in one Windows installer."],
      ["Connect a model", "Install Ollama and pull a model, or paste your own API key."],
      ["Give it a task", "Open Chat or Agent and write what you need."],
    ],
    note: "AI models are not part of the installer. Online providers may charge for theirs.",
    youtube: "Watch Nero at work on YouTube",
  },
  pricing: {
    title: "Start for free",
    soonBody: "Nero is free today. The Pro plan opens soon.",
    freePoints: ["Chat, agent and widget", "A local model or your own API key", "Nero Browser installs with it"],
    proPoints: ["Everything in Free", "Nero Code: the editor (IDE) and the terminal", "You support Nero’s development"],
    per: "a month",
    soon: "Coming soon",
    soonNote: "Paying for Pro is not open yet. When it is, you pay with Kaspi; nothing is charged by itself.",
    soonAnswer:
      "Yes, Nero is free to download and use today. A Pro plan at {price} a month is coming soon. AI models and third-party APIs may have their own costs.",
  },
  about: {
    title: "We are building an agent that does the work on your computer",
    body: "Nero does more than answer: it works with files, the terminal and apps, and asks before a risky action. The interface is in Kazakh, Russian and English.",
    cards: [
      ["Goal", "A helper anyone can give a task to in their own language and get a finished result."],
      ["Business model", "The download and the core features are free. The Pro plan is {price} a month."],
      ["Today", "Nero 1.0.0 demo for Windows is available to download from this site."],
      ["Next", "A model that works right after sign-in without a key, office documents, a web version."],
    ],
    team: "Team",
    founder: "Founder",
    contact: "Contact",
  },
  faq: {
    title: "Questions and answers",
    free: "Is Nero free?",
    terminal: ["Can I use it in a terminal?", "Yes. After installing, open a new terminal or VS Code window and type nero."],
    items: [
      ["Does it work without the internet?", "Yes, with a local model in Ollama. Web search and online models need a connection."],
      ["Are AI models included?", "No. Install Ollama and pull a model, or connect an online provider with your own key."],
      ["Which Windows do I need?", "64-bit Windows 10 or 11. There is no Mac or Linux version yet."],
      [
        "Why does Windows show a warning when I install it?",
        "The installer does not have a code-signing certificate yet, so Windows does not recognise it. Download it only from this site or our GitHub page, and compare its SHA-256 code with the one published there.",
      ],
      [
        "Can Nero act without my permission?",
        "By default it asks before deleting, sending, installing and running terminal commands. There is also an Auto-approve switch, which only you can turn on.",
      ],
      ["Which languages does it have?", "This site is in 27 languages. The interface of Nero 1.0.0 is in Kazakh, Russian and English."],
      ["Where are my API keys kept?", "On your computer, separately from the chat settings."],
    ],
  },
  final: "Give Nero its first task",
  footer: {
    follow: "Follow us",
    privacy: "Privacy",
  },
  privacy: {
    app: "In Nero: with a local model, everything is processed on your computer. Web search and online models work only after you turn them on. API keys are kept separately from the chat settings.",
    site: "On this website: no analytics and no advertising. Your language choice is kept in your browser, and the fonts load from Google Fonts.",
  },
  alt: {
    film: "Short film: Nero builds a flower shop site, makes slides, fixes a bug and takes a screenshot",
    slides: "Slides for a flower shop business plan, made by Nero",
    fix: "A code fix in Nero: one line removed, one added, checks passed",
    explain: "Nero’s panel explains a selected line of a quarterly report",
    goal: "A request typed to Nero: build a site for my flower shop",
    plan: "Nero’s plan for the site, in four steps",
    approval: "Nero asks to control the computer, with Approve and Reject buttons",
    checks: "A changed file and a passed check in Nero",
    window: "The Nero Code window: the chat, the coffee shop site it built and the file list",
    cli: "Nero in a terminal mutes the laptop on request",
    browser: "A new tab in Nero Browser",
  },
  /* Shown only when Pro can really be bought (VITE_PRO_URL is set). Languages without this block show the English one. */
  paid: {
    body: "A new account gets 3 weeks of Pro free. After that, Nero Code (the editor and the terminal) stays in Pro.",
    buy: "Get Pro",
    note: "You pay by a Kaspi transfer: the Pro page gives you the number, the sum and a code to put in the transfer’s comment. Pro turns on after the payment is checked by hand. Nothing is charged by itself.",
    freeAnswer:
      "Downloading, chat, the agent and the widget are free. After 3 free weeks, Nero Code (IDE and terminal) is part of Pro: {price} a month. AI models and third-party APIs may have their own costs.",
    cliAnswer:
      "Yes. After installing, run the nero command in a new terminal or VS Code window. It is free for the first 3 weeks, then needs Pro.",
    privacy:
      "If you create a Nero account, the server keeps your Google ID, name and e-mail, when you accepted the terms, a hash of your device, your orders (code, amount, date and the Kaspi number if you typed one) and the date Pro runs until. Your date of birth is not stored. If you use the model that comes with the account, your messages are sent to Google Gemini to get the answer. Deleting the account removes all of it; only an unreadable mark of your Google account stays, so free weeks and promo codes are not given twice.",
  },
};

export type Dictionary = Omit<typeof en, "paid"> & { paid?: typeof en.paid };
export default en;
