/* Service page copy. Slugs are established URLs and contact form values. */

type Pair = [title: string, text: string];
type Item = [icon: string, title: string, text: string];

export type Service = {
  slug: string;
  name: string;
  icon: string; // key from service-icons.tsx
  accent: string; // sampled from the homepage card icon; themes the whole page
  tagline: string;
  heroTitle: [string, string];
  heroText: string;
  seoTitle?: string;
  seoDescription?: string;
  glance: Pair[]; // 3 quick facts shown beside the hero
  intro: Pair; // heading + paragraph above "what we deliver"
  examples?: Pair[]; // illustrative workflows, never claims of delivered client work
  deliver: Item[]; // 6
  steps: Pair[]; // 4
  tools: [group: string, items: string[]][];
  outcomes: Pair[]; // 3
  faqs: Pair[]; // buyer questions
  cta: Pair;
};

export const SERVICES: Service[] = [
  {
    slug: "industrial-software",
    name: "Industrial & Manufacturing Software",
    icon: "gear",
    accent: "#5f9bea",
    tagline: "Connect operations",
    heroTitle: ["Industrial &", "Manufacturing Software"],
    heroText: "For manufacturers and industrial teams whose production, inventory, quotations, billing and reporting need a shared workflow. We work from Pune with businesses in India and internationally.",
    seoTitle: "Industrial & Manufacturing Software Development in Pune",
    seoDescription: "Industrial software for production, inventory, quotations and reporting. Pune-based Enclecta plans around your processes, existing systems and support needs.",
    glance: [
      ["For", "Manufacturers and industrial teams"],
      ["Common workflows", "Production, stock and billing"],
      ["Approach", "Scope around your existing process"],
    ],
    intro: ["Make daily work easier to track.", "We map how orders, materials and information move through your business, then agree the screens, data, integrations and handover needed for a useful first release."],
    examples: [
      ["From enquiry to quotation", "Record a request, prepare a quote and route it for approval."],
      ["From job to stock movement", "Track a production stage and the material it uses in a shared view."],
      ["From records to reporting", "Bring agreed operational data into a manager's report."],
    ],
    deliver: [
      ["gear", "Production tracking", "Record jobs, stages and status in one place."],
      ["layers", "Inventory workflows", "Track materials, stock movements and reorder information."],
      ["doc", "Quotations and billing", "Connect estimates, approvals and invoices to the underlying work."],
      ["chart", "Operational reporting", "See the information managers need without compiling spreadsheets by hand."],
      ["refresh", "System integrations", "Link suitable existing tools and reduce duplicate entry."],
      ["users", "Role-based access", "Give each team a view suited to its responsibilities."],
    ],
    steps: [
      ["Map the workflow", "Review the current process, users, data and bottlenecks."],
      ["Prioritise", "Agree on the first useful release and required integrations."],
      ["Build and review", "Test the workflow with the people who will use it."],
      ["Roll out", "Plan data migration, training and support around the agreed scope."],
    ],
    tools: [["Application", ["Web apps", "Role-based access", "APIs"]], ["Data", ["Databases", "Reporting", "Exports"]], ["Integration", ["Existing systems", "Import workflows", "Automation"]]],
    outcomes: [["Shared status", "A place to review production and order progress."], ["Less duplicate entry", "Connected steps can reduce repeated data entry."], ["Useful reporting", "Reports based on the information your team records."]],
    faqs: [
      ["Can this work with our current ERP or spreadsheets?", "We first review your systems and data. The integration or migration plan depends on what those tools allow and which records you need to keep."],
      ["Do we need to replace everything at once?", "No. We can scope an initial workflow, such as quotations or inventory, and plan later phases around what the team learns."],
      ["Can shop-floor and office teams use different views?", "Yes. We can define roles and screens around each team's tasks, then test them with actual users."],
      ["How is a project priced?", "We review the workflows and integrations first, then provide a scope and quote for the work agreed."],
      ["What happens after rollout?", "We agree training, documentation and support needs during scoping, then plan changes around feedback from the teams using the system."],
    ],
    cta: ["Discuss your industrial workflow", "Tell us which process is slowing your team down and what systems you use today."],
  },
  {
    slug: "website-development",
    name: "Website Development",
    icon: "code",
    accent: "#d9803f",
    tagline: "Engage your users",
    heroTitle: ["Websites that", "work for your business."],
    heroText:
      "For businesses that need a clear online presence or a store: responsive websites and e-commerce experiences that help visitors understand, enquire and buy.",
    glance: [
      ["For", "Businesses and online sellers"],
      ["Built with", "Next.js, React, TypeScript"],
      ["Ownership", "Code and accounts in your name"],
    ],
    intro: [
      "A site your team can run and your customers enjoy.",
      "We plan the site around what visitors need to know and the action they should take. Content structure, performance and editing needs are part of the scope.",
    ],
    deliver: [
      ["monitor", "Company sites and landing pages", "Focused pages that explain what you do and make the next step obvious."],
      ["layers", "E-commerce", "Catalogues, carts and checkout that stay quick on every device."],
      ["pen", "Design to code", "Your designs, or ours, built precisely on a reusable component library."],
      ["search", "SEO foundations", "Plan clear page structure, metadata and performance checks as part of the build."],
      ["doc", "Easy content updates", "A CMS your team can use without calling a developer."],
      ["shield", "Secure launch and handover", "Deployed, monitored and handed over with full documentation."],
    ],
    steps: [
      ["Discover", "A short call and a written brief covering goals, audience, scope and timeline."],
      ["Design", "Wireframes first, then full screens you can review and comment on."],
      ["Build", "Weekly working builds on a private link, so you see real progress."],
      ["Launch and improve", "Testing, deployment, then refinements based on real traffic."],
    ],
    tools: [
      ["Front end", ["Next.js", "React", "TypeScript", "Tailwind CSS"]],
      ["Content and commerce", ["Headless CMS", "Stripe", "Shopify"]],
      ["Hosting", ["Vercel", "AWS", "CI/CD"]],
    ],
    outcomes: [
      ["Performance planning", "Review page weight and loading behaviour during development."],
      ["Content you control", "Update copy, images and pages yourself, safely."],
      ["No lock-in", "Standard tools your next developer will recognise."],
    ],
    faqs: [
      ["How long does a website take?", "It depends on the content, integrations and review process. We set milestones after agreeing the scope."],
      ["Can you redesign my existing site?", "Yes. We review existing content, URLs and search traffic before planning changes to the site."],
      ["Will I be able to edit the content?", "Yes. We set up a CMS suited to your team and show you how to use it."],
      ["Do you look after the site after launch?", "If you want us to. We offer ongoing updates and improvements, or hand everything over cleanly."],
    ],
    cta: ["Discuss your website or store", "Tell us what visitors need to do and which parts of the current experience are getting in the way."],
  },
  {
    slug: "ai-automation",
    name: "AI & Workflow Automation",
    icon: "sparkle",
    accent: "#5f9bea",
    tagline: "Practical workflow automation",
    heroTitle: ["AI & Workflow", "Automation"],
    heroText:
      "For teams repeating document, enquiry or reporting tasks: we assess where automation or AI can help, what data it needs and where a person should stay in control.",
    seoTitle: "AI & Workflow Automation Services",
    seoDescription: "Explore AI and workflow automation for documents, enquiries and reporting, with data review, human approvals and monitoring planned around your process.",
    glance: [
      ["For", "Teams with repetitive workflows"],
      ["Use cases", "Documents, enquiries and reporting"],
      ["Approach", "Test on your real examples"],
    ],
    intro: [
      "Start with the workflow, then test the method.",
      "We start with the task and its failure points. A small test with your own examples helps decide whether a rule-based workflow, an AI assistant or a combination makes sense.",
    ],
    deliver: [
      ["sparkle", "LLM copilots and assistants", "Assistants grounded in your own documents, data and workflows."],
      ["search", "Knowledge search", "Vector search over your content, with sources shown so answers can be checked."],
      ["gear", "Workflow automation", "Repetitive tasks automated end to end, with people kept in the loop where it matters."],
      ["chart", "Predictive models", "Forecasting, scoring and classification trained on your data."],
      ["refresh", "MLOps and deployment", "Versioned models, monitoring and retraining that keep quality steady."],
      ["shield", "Evaluation and safety", "Test sets, guardrails and cost controls before anything reaches customers."],
    ],
    steps: [
      ["Frame the problem", "Pick one use case, define success and check the data you already have."],
      ["Prototype", "A working proof of concept, tested against real examples."],
      ["Productionise", "APIs, security, monitoring and cost controls built in."],
      ["Monitor and improve", "Track quality in use and retrain as your data changes."],
    ],
    tools: [
      ["Models", ["LLMs", "Embeddings", "Fine-tuning"]],
      ["Data and ML", ["Python", "Vector DBs", "MLOps"]],
      ["Delivery", ["APIs", "CI/CD", "Observability"]],
    ],
    outcomes: [
      ["Less repetitive work", "Identify steps suitable for automation and keep review where needed."],
      ["Checkable answers", "Where appropriate, show the source behind an answer so staff can verify it."],
      ["Visible operating costs", "Plan how usage, errors and model spend will be monitored."],
    ],
    faqs: [
      ["Do we need a lot of data to start?", "Not necessarily. We review the documents, examples and systems you already have before recommending an approach."],
      ["Which models do you use?", "We choose per use case, weighing quality, cost, speed and privacy, and design so models can be swapped later."],
      ["How do you handle sensitive data?", "We agree data handling rules up front and can use private deployments or providers that do not train on your data."],
      ["Will AI replace a person approving important work?", "That depends on the task. We identify decisions that need a human check and design the workflow around them."],
      ["Can automation connect to our current tools?", "We review available APIs, exports and access rules before proposing a connection. A human review step can remain wherever the process needs one."],
      ["How is it supported after launch?", "We can scope monitoring, error review and updates so the workflow remains useful as documents, rules or models change."],
    ],
    cta: ["Discuss an automation use case", "Describe a repetitive task, the data it uses and where mistakes cause problems."],
  },
  {
    slug: "saas-development",
    name: "SaaS Development",
    icon: "layers",
    accent: "#d46a96",
    tagline: "SaaS development for clients",
    heroTitle: ["SaaS", "Development"],
    heroText:
      "For founders and businesses building a software service for their own customers. We can plan and develop accounts, permissions, billing and reporting around your product idea.",
    seoTitle: "SaaS Development for Founders and Product Teams",
    seoDescription: "Plan and build a SaaS platform for your customers, including accounts, permissions, billing options and launch support. Explore Enclecta’s development approach.",
    glance: [
      ["For", "Founders and product teams"],
      ["First step", "Define a useful first release"],
      ["Ownership", "Built for your business"],
    ],
    intro: [
      "Define the first release around a real user task.",
      "We turn the product idea into user flows, a feature scope and a delivery plan. Account structure, data separation and payment flows depend on your users and business model.",
    ],
    examples: [
      ["Customer onboarding", "A customer creates an account and invites the right team members."],
      ["Core product task", "Users complete the main task the service promises and see its status."],
      ["Plan administration", "An owner reviews access and billing where the business model calls for it."],
    ],
    deliver: [
      ["layers", "Multi-tenant architecture", "Plan how customer accounts and data should be separated as the service grows."],
      ["refresh", "Subscriptions and billing", "Scope plans, trials, upgrades and invoices where the business model needs them."],
      ["shield", "Authentication and roles", "Secure sign-in, teams and fine-grained permissions."],
      ["chart", "Analytics dashboards", "Usage and revenue metrics for you, and reporting for your customers."],
      ["users", "Admin and customer portals", "Tools to manage accounts, support users and review activity."],
      ["code", "APIs and integrations", "A documented API and connections to the tools your customers already use."],
    ],
    steps: [
      ["Scope the MVP", "Decide what the first release must do and what can wait."],
      ["Architect", "Choose the data model, tenancy approach and billing flow."],
      ["Build and iterate", "Review working features against the agreed scope and user feedback."],
      ["Launch and scale", "Go live with monitoring, then plan the roadmap from real usage."],
    ],
    tools: [
      ["Application", ["Next.js", "Node.js", "TypeScript"]],
      ["Data and billing", ["Postgres", "Stripe", "Redis"]],
      ["Cloud", ["AWS", "Vercel", "CI/CD"]],
    ],
    outcomes: [
      ["A focused first release", "Prioritise the problem customers need solved before adding optional features."],
      ["A clear account model", "Define how customers, teams and permissions relate to the data."],
      ["A plan for later stages", "Record what the first release leaves for future work."],
    ],
    faqs: [
      ["What does an MVP include?", "Only the features needed to test the product with intended users. Sign-up, billing and admin tools are scoped when the business model needs them."],
      ["Do you sell your own SaaS product?", "No. SaaS development is a service for clients building their own platforms."],
      ["Do you build on an existing codebase?", "Yes. We review the code first and tell you honestly whether to extend it or rebuild."],
      ["Who owns the code?", "You do. Code, infrastructure and accounts are set up in your name."],
      ["Can you support us after launch?", "Yes. We offer monthly support and ongoing development."],
      ["Can the platform connect to our existing tools?", "We review the available APIs, data formats and account permissions, then scope the integrations needed for the first release."],
    ],
    cta: ["Discuss your SaaS idea", "Tell us who the platform serves, the core problem it solves and what you need in the first release."],
  },
  {
    slug: "product-engineering",
    name: "Custom Software Development",
    icon: "gear",
    accent: "#8a5fe3",
    tagline: "Built around your workflow",
    heroTitle: ["Custom Software", "Development"],
    heroText:
      "For businesses whose work has outgrown generic tools. From Pune, we build applications that connect teams, data and approvals around the way they operate.",
    seoTitle: "Custom Software Development in Pune",
    seoDescription: "Custom software development for growing businesses. Enclecta maps workflows, builds applications and plans integrations and support from Pune.",
    glance: [
      ["For", "Growing businesses and operations teams"],
      ["Use cases", "Approvals, billing and reporting"],
      ["Approach", "Scope around your workflow"],
    ],
    intro: [
      "A system shaped around the work your team does.",
      "We review the current process and each team's information needs, then define user flows, a first-release scope, integrations and a handover plan.",
    ],
    examples: [
      ["Request to approval", "Capture a request, assign an approver and record the decision."],
      ["Work across teams", "Pass a task and its supporting information to the next team."],
      ["Data to decision", "Combine agreed records in a report instead of copying between sheets."],
    ],
    deliver: [
      ["bulb", "Workflow discovery", "Turn the current process into user flows, requirements and a plan."],
      ["code", "Full-stack development", "Front end, back end and data layer built by one coordinated team."],
      ["layers", "Architecture", "Simple, well-documented structures that suit your stage."],
      ["shield", "Testing and CI/CD", "Automated tests and deployments so releases are routine."],
      ["bolt", "Performance and reliability", "Profiling, monitoring and alerts from the first release."],
      ["users", "Existing software", "Extend a current application after reviewing its code and constraints."],
    ],
    steps: [
      ["Align", "Agree goals, constraints and what success looks like."],
      ["Plan", "Break the work into sprints with clear priorities."],
      ["Build", "Ship in small increments, reviewed and tested."],
      ["Evolve", "Release, learn from users and keep improving."],
    ],
    tools: [
      ["Front end", ["Next.js", "React", "TypeScript"]],
      ["Back end", ["Node.js", "Postgres", "REST and GraphQL"]],
      ["Quality", ["Automated tests", "CI/CD", "Monitoring"]],
    ],
    outcomes: [
      ["A shared workflow", "Make responsibilities and handoffs clearer across teams."],
      ["Connected information", "Reduce repeated entry where integrations are practical."],
      ["A maintainable system", "Plan documentation, testing and handover as part of the scope."],
    ],
    faqs: [
      ["Can you work with our in-house team?", "Yes. We can lead delivery or join your team, using your tools and processes."],
      ["How do you handle changing requirements?", "Priorities are reviewed every sprint. We adjust the plan and explain the effect on time and cost."],
      ["Can you connect to our accounting or inventory system?", "We review the available APIs, exports and permissions first, then scope what can be connected safely."],
      ["Do you take over an existing product?", "Yes. We start with a short code review and share findings before proposing a plan."],
      ["What support is available after launch?", "We can agree documentation, handover and ongoing maintenance with the delivery scope. Later improvements can be planned from user feedback."],
    ],
    cta: ["Discuss your software project", "Tell us what your team does today, which tools it uses and where work gets stuck."],
  },
  {
    slug: "data-analytics",
    name: "Data & Analytics",
    icon: "chart",
    accent: "#cfae3f",
    tagline: "Signal over noise",
    heroTitle: ["Data your team", "can act on."],
    heroText:
      "For managers who need a clearer view of production, sales, inventory or service performance. We connect data sources and build reports around the decisions your team makes.",
    glance: [
      ["For", "Managers and operations teams"],
      ["Use cases", "Production and business reporting"],
      ["Approach", "Start with the decisions"],
    ],
    intro: [
      "One reliable version of the numbers.",
      "We connect your sources, clean and model the data, and present it so everyone works from the same figures.",
    ],
    deliver: [
      ["bolt", "Real-time pipelines", "Streaming and batch ingestion from your apps, databases and third-party tools."],
      ["layers", "Warehouse and data models", "A clear structure for analysts, with documented definitions."],
      ["chart", "Dashboards and reporting", "Views built around decisions your team makes each week."],
      ["check", "Data quality", "Automated checks that catch problems before they reach a report."],
      ["refresh", "Integrations", "Reliable connections between your systems."],
      ["shield", "Governance and access", "Permissions and audit trails that protect sensitive data."],
    ],
    steps: [
      ["Audit", "Map your sources, questions and current reporting."],
      ["Model", "Define metrics once and agree what each one means."],
      ["Build pipelines", "Automate collection, cleaning and loading."],
      ["Deliver", "Launch dashboards, train your team and monitor quality."],
    ],
    tools: [
      ["Processing", ["Spark", "Kafka", "dbt"]],
      ["Storage", ["Snowflake", "Postgres"]],
      ["Reporting", ["Dashboards", "Alerts", "Scheduled reports"]],
    ],
    outcomes: [
      ["Less manual compilation", "Identify reports that can draw from connected sources."],
      ["Shared definitions", "Agree what each operational measure means before building a dashboard."],
      ["Readable views", "Present information in terms used by the people making decisions."],
    ],
    faqs: [
      ["Where should we start?", "With the three or four decisions you most need data for. We work backwards to the sources."],
      ["Can you use our existing tools?", "Often yes. We recommend new tools only where they clearly help."],
      ["Can reporting include quotations, billing and inventory?", "Yes, if the source systems provide the required data. We check access and data quality before defining the reports."],
      ["Will our team be able to maintain it?", "Yes. We document the models and train your team."],
    ],
    cta: ["Discuss your reporting needs", "Tell us which reports take the most effort and where their data lives today."],
  },
  {
    slug: "social-media-management",
    name: "Social Media Management",
    icon: "megaphone",
    accent: "#4452c6",
    tagline: "Build your brand",
    heroTitle: ["A clear social", "presence."],
    heroText:
      "For teams that need a consistent social presence. We can plan content, publishing and reporting around the channels your customers use.",
    glance: [
      ["For", "Teams managing brand channels"],
      ["Channels", "Selected for your audience"],
      ["Approach", "Plan, approve and review"],
    ],
    intro: [
      "A consistent presence that sounds like you.",
      "We plan, create and publish on your behalf, respond to your audience, and report on what is working.",
    ],
    deliver: [
      ["map", "Channel strategy", "Choose the platforms, audiences and goals worth your time."],
      ["pen", "Content creation", "Posts, graphics and short video in your brand voice."],
      ["bell", "Scheduling and publishing", "A content calendar you approve in advance."],
      ["users", "Community engagement", "Replies, comments and messages handled promptly."],
      ["chart", "Analytics and reporting", "Plain-language reports on reach, engagement and leads."],
      ["megaphone", "Brand voice", "Guidelines that keep every post consistent."],
    ],
    steps: [
      ["Listen", "Learn your audience, competitors and goals."],
      ["Plan", "Agree the themes and calendar for the month."],
      ["Publish", "Create, approve and schedule content, then engage with replies."],
      ["Review", "Share results and refine the plan."],
    ],
    tools: [
      ["Channels", ["Instagram", "LinkedIn", "X", "YouTube"]],
      ["Workflow", ["Content calendar", "Scheduling", "Approvals"]],
      ["Insights", ["Analytics", "Monthly reports"]],
    ],
    outcomes: [
      ["A steady presence", "Regular, on-brand posts without adding to your workload."],
      ["An engaged audience", "Questions and comments answered quickly."],
      ["Clear reporting", "You see what worked and what we will change."],
    ],
    faqs: [
      ["Do I approve posts before they go live?", "Yes. You review the calendar in advance and can request changes."],
      ["Which platforms should we use?", "We recommend based on where your customers are, usually one or two to start."],
      ["How do you measure results?", "We set goals together, such as reach, engagement or enquiries, and report on them monthly."],
      ["Can this support a technical or industrial business?", "Yes. We would first agree who the content is for and what information your team can provide and approve."],
    ],
    cta: ["Discuss your social channels", "Tell us who you need to reach and which channels you manage today."],
  },
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);
