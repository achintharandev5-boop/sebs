import { readingMinutes, type CategorySlug, type EditorialState, type Insight } from './catalog';
import { insightReading } from './reading-manifest';

const draft: EditorialState = { status: 'draft', approvedAt: null, publishedAt: null, updatedAt: null };

const sources = {
  "nistAI": [
    "NIST AI Risk Management Framework",
    "https://www.nist.gov/itl/ai-risk-management-framework"
  ],
  "nistPlay": [
    "NIST AI RMF Playbook",
    "https://airc.nist.gov/airmf-resources/playbook/"
  ],
  "agent": [
    "OpenAI guide to building agents",
    "https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/"
  ],
  "api": [
    "OpenAPI Specification",
    "https://spec.openapis.org/oas/latest.html"
  ],
  "n8n": [
    "n8n workflow error handling",
    "https://docs.n8n.io/build/flow-logic/handle-errors-gracefully"
  ],
  "make": [
    "Make error handling",
    "https://help.make.com/Overview-of-error-handling"
  ],
  "zapier": [
    "Zapier error handling",
    "https://help.zapier.com/hc/en-us/articles/22495436062605-Set-up-custom-error-handling"
  ],
  "w3": [
    "W3C Web Content Accessibility Guidelines 2.2",
    "https://www.w3.org/TR/WCAG22/"
  ],
  "vitals": [
    "Google Search Central Core Web Vitals guidance",
    "https://developers.google.com/search/docs/appearance/core-web-vitals"
  ],
  "webperf": [
    "web.dev critical rendering path",
    "https://web.dev/learn/performance/understanding-the-critical-path"
  ],
  "flutter": [
    "Flutter architectural overview",
    "https://docs.flutter.dev/resources/architectural-overview"
  ],
  "android": [
    "Android app architecture guide",
    "https://developer.android.com/topic/architecture"
  ],
  "aws": [
    "AWS migration guidance",
    "https://docs.aws.amazon.com/prescriptive-guidance/latest/migration-program-implementation/introduction.html"
  ],
  "azure": [
    "Microsoft cloud migration strategy",
    "https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/migration/rationalization-strategies"
  ],
  "google": [
    "Google Cloud reliability framework",
    "https://docs.cloud.google.com/architecture/framework/reliability"
  ],
  "github": [
    "GitHub Actions continuous integration documentation",
    "https://docs.github.com/en/actions/automating-builds-and-tests/about-continuous-integration"
  ],
  "cisa": [
    "CISA Secure Our World",
    "https://www.cisa.gov/secure-our-world"
  ],
  "cisaMSP": [
    "CISA guidance for service providers and smaller businesses",
    "https://www.cisa.gov/sites/default/files/publications/CISA%20Insights_Guidance-for-MSPs-and-Small-and-Mid-sized-Businesses_S508C.pdf"
  ],
  "ssdf": [
    "NIST Secure Software Development Framework",
    "https://csrc.nist.gov/pubs/sp/800/218/final"
  ],
  "ssr": [
    "Google JavaScript SEO basics",
    "https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics"
  ],
  "odoo": [
    "Odoo official documentation",
    "https://www.odoo.com/documentation/19.0/"
  ],
  "payments": [
    "Central Bank of Sri Lanka payment systems overview",
    "https://www.cbsl.gov.lk/en/financial-system/financial-infrastructure/payments-and-settlements-systems"
  ],
  "pci": [
    "PCI Security Standards Council merchant resources",
    "https://www.pcisecuritystandards.org/merchants/"
  ],
  "postgres": [
    "PostgreSQL EXPLAIN documentation",
    "https://www.postgresql.org/docs/current/using-explain.html"
  ],
  "scrum": [
    "The Scrum Guide",
    "https://scrumguides.org/scrum-guide.html"
  ],
  "nistCSF": [
    "NIST Cybersecurity Framework",
    "https://www.nist.gov/cyberframework"
  ],
  "awsArch": [
    "AWS Well-Architected Framework",
    "https://docs.aws.amazon.com/wellarchitected/latest/framework/welcome.html"
  ],
  "azureArch": [
    "Azure Well-Architected Framework",
    "https://learn.microsoft.com/en-us/azure/well-architected/"
  ],
  "sap": [
    "SAP ERP overview",
    "https://www.sap.com/products/erp/what-is-erp.html"
  ],
  "nvl": [
    "NIST contingency planning guide",
    "https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final"
  ]
} as const;

type Edition = {
  slug: keyof typeof insightReading;
  title: string;
  excerpt: string;
  seoDescription: string;
  category: CategorySlug;
  primaryKeyword: string;
  intent: Insight['intent'];
  tags: readonly string[];
  services: readonly string[];
  sources: readonly (keyof typeof sources)[];
  publication: EditorialState;
};

const editions: readonly Edition[] = [
  {
    slug: "how-ai-is-transforming-the-modern-enterprise",
    title: "How AI Is Transforming Modern Enterprises",
    excerpt: "Enterprise AI is most useful when it improves a defined task, such as matching an invoice or finding a policy, while people retain accountability for sensitive decisions. Start with a measurable workflow and test the exceptions before expanding.",
    seoDescription: "Choose enterprise AI uses that save useful work, protect approvals and produce evidence a team can trust before expanding.",
    category: "artificial-intelligence",
    primaryKeyword: "AI in modern enterprises",
    intent: "informational",
    tags: [
      "enterprise AI",
      "AI pilot",
      "operating model"
    ],
    services: [
      "ai-agents",
      "ai-automation",
      "technology-consulting"
    ],
    sources: [
      "nistAI",
      "nistPlay"
    ],
    publication: draft,
  },
  {
    slug: "what-are-ai-agents",
    title: "What Are AI Agents and How Do They Work?",
    excerpt: "An AI agent uses a model to interpret a request and choose from approved tools or information sources. A useful agent has a bounded job, permissions, validation and a way to hand exceptions to a person.",
    seoDescription: "Learn how AI agents use approved tools and data, how to set their permissions and when a person should take over.",
    category: "artificial-intelligence",
    primaryKeyword: "what are AI agents",
    intent: "informational",
    tags: [
      "AI agent tools",
      "retrieval",
      "human oversight"
    ],
    services: [
      "ai-agents",
      "ai-automation",
      "api-system-integration"
    ],
    sources: [
      "agent",
      "nistPlay"
    ],
    publication: draft,
  },
  {
    slug: "ai-agents-vs-traditional-automation",
    title: "AI Agents vs Traditional Business Automation",
    excerpt: "Rules-based automation fits predictable steps with clear inputs. A bounded AI agent can help interpret variable requests. Many reliable workflows combine the two and keep high-impact actions behind explicit controls.",
    seoDescription: "Compare rules-based automation and AI agents using predictable tasks, difficult inputs, review requirements and exception costs.",
    category: "artificial-intelligence",
    primaryKeyword: "AI agents vs traditional automation",
    intent: "commercial investigation",
    tags: [
      "rules-based workflows",
      "agent governance",
      "exception handling"
    ],
    services: [
      "ai-agents",
      "ai-automation",
      "api-system-integration"
    ],
    sources: [
      "agent",
      "nistAI"
    ],
    publication: draft,
  },
  {
    slug: "integrating-ai-into-business-systems",
    title: "How to Integrate AI Into Existing Business Systems",
    excerpt: "Integrating AI begins with an approved workflow, a known source of truth and a narrow system interface. Test the integration with representative data, clear permissions and an exception path before allowing it to write to business records.",
    seoDescription: "Plan AI integration around authoritative records, documented interfaces, permissions, tests and safe ways to handle exceptions.",
    category: "artificial-intelligence",
    primaryKeyword: "AI integration into existing business systems",
    intent: "informational",
    tags: [
      "AI integration",
      "enterprise APIs",
      "data governance"
    ],
    services: [
      "api-system-integration",
      "ai-agents",
      "ai-automation"
    ],
    sources: [
      "api",
      "nistAI"
    ],
    publication: draft,
  },
  {
    slug: "ai-agent-development-cost",
    title: "How Much Does AI Agent Development Cost?",
    excerpt: "AI agent development cost depends on scope, integrations, evaluation, security and ongoing operation. A narrowly defined pilot can establish a reliable scope and usage estimate before a larger commitment. Request line items and assumptions rather than relying on an advertised average.",
    seoDescription: "Understand what shapes AI agent development and operating costs, and compare quotes against an equivalent pilot scope.",
    category: "artificial-intelligence",
    primaryKeyword: "AI agent development cost",
    intent: "commercial investigation",
    tags: [
      "AI agent budget",
      "AI pilot estimate",
      "operating costs"
    ],
    services: [
      "ai-agents",
      "ai-automation",
      "technology-consulting"
    ],
    sources: [
      "agent",
      "nistAI"
    ],
    publication: draft,
  },
  {
    slug: "business-process-automation-guide",
    title: "A Complete Guide to Business Process Automation",
    excerpt: "Business process automation transfers repeatable steps to software after a team clarifies the process, decisions and exceptions. Start with a workflow you can measure, automate the stable steps and assign an owner to every case that needs review.",
    seoDescription: "Map a business workflow, choose stable steps to automate and plan approvals, retries, monitoring and rollout.",
    category: "ai-automation",
    primaryKeyword: "business process automation guide",
    intent: "informational",
    tags: [
      "workflow mapping",
      "approval automation",
      "automation monitoring"
    ],
    services: [
      "ai-automation",
      "api-system-integration",
      "technology-consulting"
    ],
    sources: [
      "n8n",
      "nistPlay"
    ],
    publication: draft,
  },
  {
    slug: "intelligent-automation-operational-complexity",
    title: "How Businesses Can Automate Repetitive Tasks With AI",
    excerpt: "Use AI to interpret variable information in repetitive tasks, then use tested rules to validate results and route exceptions. Good candidates include classifying enquiries, extracting candidate fields and drafting standardized replies for human review.",
    seoDescription: "Identify repetitive tasks where AI can help, and combine extraction or classification with rules and a clear review process.",
    category: "ai-automation",
    primaryKeyword: "automate repetitive tasks with AI",
    intent: "informational",
    tags: [
      "task automation",
      "document extraction",
      "operational complexity"
    ],
    services: [
      "ai-automation",
      "ai-agents",
      "api-system-integration"
    ],
    sources: [
      "nistPlay",
      "n8n"
    ],
    publication: draft,
  },
  {
    slug: "n8n-vs-make-vs-zapier",
    title: "n8n vs Make vs Zapier: Business Automation Comparison",
    excerpt: "Compare n8n, Make and Zapier against one real workflow. Evaluate how each handles integrations, credentials, exceptions, usage and team ownership. The right choice depends on operational fit and provider terms at the time of purchase.",
    seoDescription: "Evaluate n8n, Make and Zapier on a real workflow with the same integration, error recovery, ownership and usage assumptions.",
    category: "ai-automation",
    primaryKeyword: "n8n vs Make vs Zapier",
    intent: "commercial investigation",
    tags: [
      "workflow platforms",
      "automation tools",
      "workflow ownership"
    ],
    services: [
      "ai-automation",
      "api-system-integration",
      "technology-consulting"
    ],
    sources: [
      "n8n",
      "make",
      "zapier"
    ],
    publication: draft,
  },
  {
    slug: "customer-experiences-with-ai",
    title: "How to Automate Customer Support With AI",
    excerpt: "Start with support questions that can be answered from maintained sources and offer a clear route to a person. Measure whether customers complete their task, how often they return and whether escalation preserves the context they already provided.",
    seoDescription: "Automate low-risk support journeys with maintained content, clear escalation, account protection and a measurable resolution process.",
    category: "ai-automation",
    primaryKeyword: "automate customer support with AI",
    intent: "informational",
    tags: [
      "customer support automation",
      "knowledge retrieval",
      "human handoff"
    ],
    services: [
      "ai-automation",
      "ai-agents",
      "web-application-development"
    ],
    sources: [
      "nistAI",
      "agent"
    ],
    publication: draft,
  },
  {
    slug: "ai-automation-small-business-sri-lanka",
    title: "AI Automation for Small Businesses in Sri Lanka",
    excerpt: "For a small business in Sri Lanka, the best starting point is usually one repeatable task with a measurable delay, such as enquiry sorting or invoice follow-up. Keep customer data in an approved system and test device, language and connectivity needs before expanding.",
    seoDescription: "Plan a first AI automation project for a small business in Sri Lanka using real workloads, language needs and operating conditions.",
    category: "ai-automation",
    primaryKeyword: "AI automation for small businesses in Sri Lanka",
    intent: "commercial investigation",
    tags: [
      "Sri Lanka business automation",
      "small-business workflows",
      "multilingual intake"
    ],
    services: [
      "ai-automation",
      "technology-consulting",
      "api-system-integration"
    ],
    sources: [
      "nistPlay",
      "payments"
    ],
    publication: draft,
  },
  {
    slug: "custom-software-vs-off-the-shelf",
    title: "Custom Software vs Off-the-Shelf Software",
    excerpt: "Packaged software usually fits standardized work with a supported configuration. Custom software is worth evaluating when a distinctive workflow, integration or access requirement determines business value. Compare both against real tasks, long-term operating costs and an exit plan.",
    seoDescription: "Compare custom and off-the-shelf software with realistic workflows, operating costs, integration limits and exit requirements.",
    category: "software-engineering",
    primaryKeyword: "custom software vs off-the-shelf software",
    intent: "commercial investigation",
    tags: [
      "build vs buy",
      "total cost of ownership",
      "software procurement"
    ],
    services: [
      "custom-software-development",
      "technology-consulting",
      "api-system-integration"
    ],
    sources: [
      "ssdf",
      "api"
    ],
    publication: draft,
  },
  {
    slug: "custom-software-development-cost-sri-lanka",
    title: "How Much Does Custom Software Development Cost in Sri Lanka?",
    excerpt: "The cost of custom software in Sri Lanka depends on workflow scope, integrations, data migration, security, hosting and support. Compare estimates from the same brief and confirm exclusions, currency and tax separately. A published average cannot establish the cost of a specific project.",
    seoDescription: "Build a practical software development budget in Sri Lanka using requirements, integrations, migration, hosting and support.",
    category: "software-engineering",
    primaryKeyword: "custom software development cost in Sri Lanka",
    intent: "commercial investigation",
    tags: [
      "software cost factors",
      "project estimate Sri Lanka",
      "software budget"
    ],
    services: [
      "custom-software-development",
      "technology-consulting",
      "api-system-integration"
    ],
    sources: [
      "ssdf",
      "scrum"
    ],
    publication: draft,
  },
  {
    slug: "choosing-a-technology-partner",
    title: "How to Choose a Software Development Company",
    excerpt: "Select a software development company by testing how it understands your workflow, explains trade-offs, delivers working software and hands it over. Compare proposals on the same evidence and check what you will own after launch.",
    seoDescription: "Compare software development providers using discovery evidence, rollout practice, support responsibilities and handover rights.",
    category: "software-engineering",
    primaryKeyword: "how to choose a software development company",
    intent: "commercial investigation",
    tags: [
      "software vendor evaluation",
      "discovery",
      "delivery and handover"
    ],
    services: [
      "custom-software-development",
      "technology-consulting",
      "it-support"
    ],
    sources: [
      "ssdf",
      "scrum"
    ],
    publication: draft,
  },
  {
    slug: "building-scalable-software",
    title: "Building Scalable Software for Growing Businesses",
    excerpt: "Scalable software handles realistic growth by measuring bottlenecks, keeping architecture boundaries clear and making changes reversible. Find the constraint that matters to your users before rewriting a system or adding infrastructure.",
    seoDescription: "Plan for growth by measuring application constraints, defining ownership boundaries and protecting production changes with rollback.",
    category: "software-engineering",
    primaryKeyword: "building scalable software for growing businesses",
    intent: "informational",
    tags: [
      "scalable architecture",
      "database performance",
      "software growth"
    ],
    services: [
      "custom-software-development",
      "saas-development",
      "cloud-devops"
    ],
    sources: [
      "postgres",
      "google"
    ],
    publication: draft,
  },
  {
    slug: "software-development-timeline",
    title: "How Long Does Software Development Take?",
    excerpt: "A software development timeline depends on scope, dependencies, integrations, migration and approval. A useful forecast gives a range, explains assumptions and identifies what can go live first. A calendar date becomes more reliable after major dependencies have been tested.",
    seoDescription: "Understand software development timelines and how dependencies, scope, release choices and approvals affect the estimate.",
    category: "software-engineering",
    primaryKeyword: "how long does software development take",
    intent: "commercial investigation",
    tags: [
      "software delivery timeline",
      "discovery",
      "software project phases"
    ],
    services: [
      "custom-software-development",
      "technology-consulting",
      "ui-ux-design"
    ],
    sources: [
      "scrum",
      "ssdf"
    ],
    publication: draft,
  },
  {
    slug: "website-development-cost-sri-lanka",
    title: "How Much Does Website Development Cost in Sri Lanka?",
    excerpt: "Website development cost depends on the content, templates, accessibility requirements and integrations needed. Ask for estimates that separate the initial build from publishing, hosting and maintenance. A brochure site and a transactional platform need different scopes.",
    seoDescription: "Budget for a website in Sri Lanka by scoping templates, publishing, accessibility, integrations, migration and ongoing support.",
    category: "web-mobile-development",
    primaryKeyword: "website development cost in Sri Lanka",
    intent: "commercial investigation",
    tags: [
      "Sri Lanka website budget",
      "website proposal",
      "CMS cost factors"
    ],
    services: [
      "website-development",
      "ui-ux-design",
      "technology-consulting"
    ],
    sources: [
      "w3",
      "vitals"
    ],
    publication: draft,
  },
  {
    slug: "website-vs-web-application",
    title: "Website vs Web Application: What Is the Difference?",
    excerpt: "A website mainly publishes information. A web application lets users perform work in a browser, often with accounts, permissions and changes to business records. A single product can contain both when its public and operational areas serve different needs.",
    seoDescription: "Understand the difference between a website and a web application, including visitor tasks, account access and data ownership.",
    category: "web-mobile-development",
    primaryKeyword: "website vs web application",
    intent: "informational",
    tags: [
      "public website",
      "browser-based software",
      "self-service portal"
    ],
    services: [
      "website-development",
      "web-application-development",
      "ui-ux-design",
      "mobile-app-development"
    ],
    sources: [
      "w3",
      "ssr"
    ],
    publication: draft,
  },
  {
    slug: "native-vs-cross-platform-mobile-app-development",
    title: "Native vs Cross-Platform Mobile App Development",
    excerpt: "Native development is worth considering when device integration or platform-specific behavior is central. Cross-platform development can share implementation across platforms. Evaluate the hardest device task, accessibility requirements and ongoing release responsibilities before choosing.",
    seoDescription: "Compare native and cross-platform mobile development using device constraints, accessibility, testing and release ownership.",
    category: "web-mobile-development",
    primaryKeyword: "native vs cross-platform mobile app development",
    intent: "commercial investigation",
    tags: [
      "native app development",
      "cross-platform apps",
      "mobile device features"
    ],
    services: [
      "mobile-app-development",
      "ui-ux-design",
      "api-system-integration"
    ],
    sources: [
      "flutter",
      "android",
      "w3"
    ],
    publication: draft,
  },
  {
    slug: "high-performance-business-website",
    title: "How to Build a High-Performance Business Website",
    excerpt: "A fast business website starts with readable server-rendered content, a lean first screen and responsive assets. Measure the actual page and its interactions before changing frameworks. Track lab results separately from real-user performance.",
    seoDescription: "Improve a business website using server-rendered content, responsive images, measured loading and reliable interaction.",
    category: "web-mobile-development",
    primaryKeyword: "high performance business website",
    intent: "informational",
    tags: [
      "website performance",
      "Core Web Vitals",
      "responsive media"
    ],
    services: [
      "website-development",
      "web-application-development",
      "ui-ux-design"
    ],
    sources: [
      "vitals",
      "webperf",
      "w3"
    ],
    publication: draft,
  },
  {
    slug: "essential-ecommerce-platform-features",
    title: "Essential Features of Modern E-Commerce Platforms",
    excerpt: "A useful e-commerce platform makes products easy to find, prices and delivery clear, checkout dependable and orders traceable. Select features around the customer journey and the people responsible for fulfilment, returns and reconciliation.",
    seoDescription: "Choose e-commerce features around usable checkout, inventory, payment recovery, fulfilment and support.",
    category: "web-mobile-development",
    primaryKeyword: "essential features of modern e-commerce platforms",
    intent: "commercial investigation",
    tags: [
      "e-commerce checkout",
      "inventory synchronization",
      "order management"
    ],
    services: [
      "website-development",
      "web-application-development",
      "api-system-integration"
    ],
    sources: [
      "pci",
      "w3",
      "payments"
    ],
    publication: draft,
  },
  {
    slug: "aws-vs-azure-vs-google-cloud",
    title: "AWS vs Azure vs Google Cloud for Businesses",
    excerpt: "Compare cloud providers using the workload you need to operate, including identity, regions, recovery and the way your team works. Check current official service availability and pricing for your selected region rather than choosing on the basis of a platform-wide ranking.",
    seoDescription: "Compare AWS, Azure and Google Cloud using a representative workload, operational responsibilities and recovery tests.",
    category: "cloud-devops",
    primaryKeyword: "AWS vs Azure vs Google Cloud for businesses",
    intent: "commercial investigation",
    tags: [
      "cloud platform comparison",
      "cloud provider selection",
      "cloud costs"
    ],
    services: [
      "cloud-devops",
      "technology-consulting",
      "networking-infrastructure"
    ],
    sources: [
      "awsArch",
      "azureArch",
      "google"
    ],
    publication: draft,
  },
  {
    slug: "business-cloud-migration-guide",
    title: "A Business Guide to Cloud Migration",
    excerpt: "A cloud migration moves applications and data in controlled waves. Inventory dependencies, agree recovery and rollback requirements, rehearse with a representative workload and prove that teams can operate the new environment before scaling the move.",
    seoDescription: "Plan a cloud migration with dependency mapping, migration waves, cutover rehearsal and operational handover.",
    category: "cloud-devops",
    primaryKeyword: "business guide to cloud migration",
    intent: "informational",
    tags: [
      "migration waves",
      "cloud readiness",
      "cutover planning"
    ],
    services: [
      "cloud-devops",
      "technology-consulting",
      "networking-infrastructure"
    ],
    sources: [
      "aws",
      "azure",
      "google"
    ],
    publication: draft,
  },
  {
    slug: "what-is-devops",
    title: "What Is DevOps and Why Does It Matter?",
    excerpt: "DevOps brings development and operations together to release and operate software reliably. Its practices can include version-controlled environments, automated checks, deployment pipelines, monitoring and a clear rollback process. The goal is a dependable delivery workflow.",
    seoDescription: "Understand DevOps and how integration checks, deployment, monitoring and rollback fit a dependable release workflow.",
    category: "cloud-devops",
    primaryKeyword: "what is DevOps",
    intent: "informational",
    tags: [
      "DevOps practices",
      "CI/CD",
      "release reliability"
    ],
    services: [
      "cloud-devops",
      "saas-development",
      "it-support"
    ],
    sources: [
      "github",
      "google",
      "ssdf"
    ],
    publication: draft,
  },
  {
    slug: "modern-enterprise-networking",
    title: "How to Build Reliable Enterprise IT Infrastructure",
    excerpt: "Reliable enterprise IT infrastructure starts with mapping the services people depend on, deciding how outages should be handled and proving recovery. Networking, endpoints, identity and backup plans should be designed together because a failure in one can interrupt the others.",
    seoDescription: "Improve enterprise infrastructure reliability through dependency mapping, branch design, controlled changes and tested recovery.",
    category: "cloud-devops",
    primaryKeyword: "reliable enterprise IT infrastructure",
    intent: "informational",
    tags: [
      "enterprise networking",
      "infrastructure resilience",
      "branch connectivity"
    ],
    services: [
      "networking-infrastructure",
      "hardware-solutions",
      "cloud-devops",
      "it-support"
    ],
    sources: [
      "google",
      "nvl"
    ],
    publication: draft,
  },
  {
    slug: "cybersecurity-essentials",
    title: "Essential Cybersecurity Practices for Small Businesses",
    excerpt: "Small businesses should start with an inventory of critical systems, stronger account protection, timely updates, tested backups and a clear route for reporting suspicious activity. Choose controls the team can sustain and assign owners for them.",
    seoDescription: "Build a practical cybersecurity baseline for a small business using account protection, updates, recovery and incident preparation.",
    category: "cybersecurity",
    primaryKeyword: "cybersecurity practices for small businesses",
    intent: "informational",
    tags: [
      "small-business cybersecurity",
      "MFA",
      "backup restoration"
    ],
    services: [
      "cybersecurity",
      "it-support",
      "networking-infrastructure"
    ],
    sources: [
      "cisa",
      "nistCSF"
    ],
    publication: draft,
  },
  {
    slug: "protect-business-data-cyber-threats",
    title: "How to Protect Business Data From Cyber Threats",
    excerpt: "Protect business data by knowing where it is stored, limiting access, testing recovery and preparing for incidents. Prioritize the data and systems whose loss or disclosure would cause the most harm, then apply controls that staff can verify.",
    seoDescription: "Protect business records through data ownership, least privilege, tested backups and an incident response plan.",
    category: "cybersecurity",
    primaryKeyword: "protect business data from cyber threats",
    intent: "informational",
    tags: [
      "data protection",
      "least privilege",
      "business recovery"
    ],
    services: [
      "cybersecurity",
      "cloud-devops",
      "it-support"
    ],
    sources: [
      "nistCSF",
      "cisa"
    ],
    publication: draft,
  },
  {
    slug: "what-is-managed-it-support-service",
    title: "What Is a Managed IT Support Service?",
    excerpt: "Managed IT support is an agreed arrangement for maintaining and supporting specified systems over time. It can cover incident intake, updates, monitoring and escalation. Confirm the scope, ownership and response terms for your environment before comparing proposals.",
    seoDescription: "Review managed IT support arrangements by checking coverage, incident escalation, access controls and handover terms.",
    category: "cybersecurity",
    primaryKeyword: "what is a managed IT support service",
    intent: "commercial investigation",
    tags: [
      "managed IT support",
      "support agreement",
      "IT maintenance"
    ],
    services: [
      "it-support",
      "cybersecurity",
      "hardware-solutions"
    ],
    sources: [
      "cisaMSP",
      "nistCSF"
    ],
    publication: draft,
  },
  {
    slug: "what-is-erp-software",
    title: "What Is ERP Software and How Does It Help Businesses?",
    excerpt: "ERP software connects core business functions such as finance, purchasing, inventory and sales around shared records and processes. The value depends on agreeing how teams use the records, how exceptions are handled and which system owns each transaction.",
    seoDescription: "Learn how ERP connects orders, inventory and finance, and which data and access checks should precede implementation.",
    category: "enterprise-technology",
    primaryKeyword: "what is ERP software",
    intent: "informational",
    tags: [
      "enterprise resource planning",
      "inventory and finance",
      "ERP implementation"
    ],
    services: [
      "technology-consulting",
      "api-system-integration",
      "custom-software-development"
    ],
    sources: [
      "sap",
      "odoo"
    ],
    publication: draft,
  },
  {
    slug: "odoo-erp-business-operations",
    title: "How Odoo ERP Can Support Business Operations",
    excerpt: "Odoo can support connected workflows across areas such as sales, purchasing, inventory and accounting. Evaluate the relevant modules with your own transactions, confirm localization and hosting requirements, and budget for configuration, migration and ongoing ownership.",
    seoDescription: "Evaluate Odoo for business operations through realistic transactions, localization, migration and maintainable integrations.",
    category: "enterprise-technology",
    primaryKeyword: "Odoo ERP for business operations",
    intent: "commercial investigation",
    tags: [
      "Odoo ERP modules",
      "order-to-cash",
      "Odoo implementation"
    ],
    services: [
      "technology-consulting",
      "api-system-integration",
      "it-support"
    ],
    sources: [
      "odoo",
      "api"
    ],
    publication: draft,
  },
  {
    slug: "digital-transformation-sri-lanka",
    title: "A Practical Guide to Digital Transformation in Sri Lanka",
    excerpt: "Digital transformation starts by improving a workflow that crosses teams, such as order-to-invoice. Make records dependable across branches, design for actual local operating conditions and keep a clear route for assisted service.",
    seoDescription: "Plan digital transformation in Sri Lanka through branch pilots, reliable records, accessible service and measured outcomes.",
    category: "digital-transformation",
    primaryKeyword: "digital transformation in Sri Lanka",
    intent: "informational",
    tags: [
      "Sri Lanka digital transformation",
      "operational modernization",
      "branch workflows"
    ],
    services: [
      "technology-consulting",
      "custom-software-development",
      "api-system-integration"
    ],
    sources: [
      "payments",
      "nistPlay"
    ],
    publication: draft,
  },
  {
    slug: "enterprise-cloud-infrastructure",
    title: "Planning Resilient Enterprise Cloud Infrastructure",
    excerpt: "Plan cloud infrastructure around recovery, service ownership and predictable operating costs. Begin with the workloads the business needs to keep available.",
    seoDescription: "Plan resilient enterprise cloud architecture with clear workload ownership, recovery requirements and cost review.",
    category: "cloud-devops",
    primaryKeyword: "enterprise cloud architecture",
    intent: "informational",
    tags: [
      "cloud architecture",
      "disaster recovery",
      "operating costs"
    ],
    services: [
      "cloud-devops",
      "networking-infrastructure"
    ],
    sources: [
      "google",
      "awsArch"
    ],
    publication: draft,
  },
  {
    slug: "prepare-for-an-ai-driven-future",
    title: "How Businesses Can Prepare for an AI-Driven Future",
    excerpt: "Prepare data, policies and teams for responsible AI adoption before committing to a platform or broad rollout.",
    seoDescription: "Prepare executives and teams for responsible AI adoption through data ownership, pilot governance and supervised practice.",
    category: "enterprise-technology",
    primaryKeyword: "enterprise AI readiness",
    intent: "informational",
    tags: [
      "AI readiness",
      "AI governance",
      "AI training"
    ],
    services: [
      "technology-consulting",
      "ai-agents"
    ],
    sources: [
      "nistAI",
      "nistPlay"
    ],
    publication: draft,
  },
];

const covers: Record<CategorySlug, readonly [number, string]> = {
  'artificial-intelligence': [1, 'Translucent neural mesh against a dark background'],
  'ai-automation': [3, 'Branching circuitry in purple light'],
  'software-engineering': [2, 'Stacked metal modules'],
  'web-mobile-development': [9, 'Layered architectural glass'],
  'cloud-devops': [5, 'Layered infrastructure forms in purple light'],
  cybersecurity: [6, 'Dark sculptural lock'],
  'enterprise-technology': [7, 'Optical strands illuminating a dark surface'],
  'digital-transformation': [4, 'Folded violet glass'],
};

export const insightIndex: Insight[] = editions.map((edition, index) => {
  const { title, slug, category, excerpt, seoDescription, primaryKeyword, intent, tags, services, publication } = edition;
  const [image, alt] = covers[category];
  const cover = `/images/insights/cover-${image}.webp`;
  const reading = insightReading[slug];
  return {
    id: String(index + 1).padStart(2, '0'), title, slug, category, excerpt, alt, cover,
    tags, author: 'SEBS Labs', ...publication, primaryKeyword, intent, services,
    minutes: readingMinutes(reading.words), featured: index === 0,
    seoTitle: title, seoDescription, ogImage: cover, headings: [...reading.headings],
    references: edition.sources.map(key => {
      const [title, url] = sources[key];
      return { title, url };
    }),
  };
});

export const isInsightsPreview = () =>
  process.env.NODE_ENV === 'development' && process.env.INSIGHTS_DRAFT_PREVIEW === '1';
