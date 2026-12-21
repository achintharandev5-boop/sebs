export interface ServiceContent {
  slug: string;
  name: string;
  intent: string;
  metaDescription: string;
  intro: string;
  includes: readonly string[];
  problems: readonly string[];
  capabilities: readonly string[];
  useCase: { title: string; description: string };
  technologies: readonly string[];
  process: readonly string[];
  benefits: readonly string[];
  faq: readonly { question: string; answer: string }[];
  related: readonly string[];
  comparison?: { caption: string; rows: readonly { approach: string; fit: string; control: string }[] };
}

export const serviceContent = [
  {
    "slug": "custom-software-development",
    "name": "Custom Software Development",
    "intent": "Custom Software Development in Sri Lanka",
    "metaDescription": "Replace spreadsheet handoffs with custom business software. SEBS Labs builds approval workflows, reporting tools and integrations around your operations.",
    "intro": "Design and build software for workflows that standard products do not fit, from internal operations tools to enterprise systems that integrate with existing applications.",
    "includes": [
      "Workflow discovery and requirements",
      "Application architecture and implementation",
      "Data migration and integration planning"
    ],
    "problems": [
      "Manual handoffs between operational teams",
      "Duplicate records spread across spreadsheets",
      "Business rules that are difficult to enforce consistently"
    ],
    "capabilities": [
      "Role-based workflows and permissions",
      "Approval trails and operational reporting",
      "Data imports, exports and interfaces"
    ],
    "useCase": {
      "title": "A shared operations workspace",
      "description": "An approvals and inventory workspace could replace spreadsheet handoffs with a shared record, permissions and a history of decisions."
    },
    "technologies": [
      "TypeScript and Node.js for suitable applications",
      "PostgreSQL for relational records",
      "HTTP APIs for system integration"
    ],
    "process": [
      "Map one workflow, its exceptions and the system that owns each record.",
      "Prototype the highest-risk integration with representative data.",
      "Release a bounded workflow first and agree on ownership before expanding."
    ],
    "benefits": [
      "Clearer ownership of operational data",
      "Fewer re-entry steps where integrations replace manual transfers"
    ],
    "faq": [
      {
        "question": "Can we keep our existing systems?",
        "answer": "Often, yes. Discovery identifies supported interfaces, data ownership and where keeping an existing application makes sense."
      },
      {
        "question": "What should we bring to discovery?",
        "answer": "Bring sample workflows, user roles and a list of the systems involved. Share sensitive records only through an agreed secure channel."
      }
    ],
    "related": [
      "web-application-development",
      "api-system-integration",
      "technology-consulting"
    ]
  },
  {
    "slug": "website-development",
    "name": "Website Development",
    "intent": "Business Website Development in Sri Lanka",
    "metaDescription": "Plan and launch a business website with clear navigation, content publishing tools and enquiry forms. Explore the SEBS Labs website development process.",
    "intro": "Build a public website that explains your business clearly, supports content publishing and gives visitors a reliable path to contact your team.",
    "includes": [
      "Content structure and responsive page templates",
      "Accessible forms and navigation",
      "Publishing and handover planning"
    ],
    "problems": [
      "Visitors struggle to find the right information",
      "Content updates depend on a developer",
      "Pages behave inconsistently across devices"
    ],
    "capabilities": [
      "Semantic page markup and metadata",
      "Reusable editorial components",
      "Responsive images and form validation"
    ],
    "useCase": {
      "title": "A corporate service website",
      "description": "An enterprise site could give each offering a clear page, group sector information where meaningful and route enquiries to the appropriate team."
    },
    "technologies": [
      "Next.js and React where suitable",
      "Semantic HTML and CSS",
      "Existing CMS integration where required"
    ],
    "process": [
      "Map visitor tasks and audit existing pages before planning redirects.",
      "Validate content templates on desktop and mobile using realistic copy.",
      "Check forms, metadata and publishing access before launch."
    ],
    "benefits": [
      "Clearer navigation for customers",
      "A more consistent publishing workflow for the content team"
    ],
    "faq": [
      {
        "question": "Can you keep existing URLs?",
        "answer": "Where possible, yes. When paths need to change, plan permanent redirects and update internal links, metadata and the sitemap."
      },
      {
        "question": "Is content writing included?",
        "answer": "Content responsibilities are agreed during discovery. Existing material can inform the structure, and new claims need owner approval."
      }
    ],
    "related": [
      "ui-ux-design",
      "web-application-development",
      "api-system-integration"
    ]
  },
  {
    "slug": "web-application-development",
    "name": "Web Application Development",
    "intent": "Web Application Development for Businesses",
    "metaDescription": "Build secure customer portals and internal web applications with sign-in, role-based access and workflows for managing business records across devices.",
    "intro": "Build browser-based applications for people who need to sign in, manage records or complete operational tasks across devices.",
    "includes": [
      "User workflows, roles and access requirements",
      "Responsive application interfaces",
      "Backend and database integration"
    ],
    "problems": [
      "Staff switch tools to complete one task",
      "Customers need a self-service interface",
      "Teams lack a reliable record of changes"
    ],
    "capabilities": [
      "Role-based views and permissions",
      "Form validation and state management",
      "Operational API and database integration"
    ],
    "useCase": {
      "title": "A distributor ordering portal",
      "description": "A portal could let account holders place orders, check status and work with the inventory system through documented interfaces."
    },
    "technologies": [
      "React or Next.js for suitable interfaces",
      "Node.js APIs",
      "PostgreSQL for transactional records"
    ],
    "process": [
      "Prioritize roles and the tasks each needs to complete.",
      "Prototype a complete workflow and test failed or incomplete actions.",
      "Measure reliability with representative data and add operational monitoring."
    ],
    "benefits": [
      "Fewer handoffs for repeat tasks",
      "Consistent access to the same record across supported devices"
    ],
    "faq": [
      {
        "question": "How is this different from website development?",
        "answer": "A website primarily publishes information. A web application typically includes user sessions, permissions and workflows that read or change records."
      },
      {
        "question": "Can we integrate with an ERP?",
        "answer": "That depends on the ERP’s supported APIs or export formats, access permissions and the reliability required for the transaction."
      }
    ],
    "related": [
      "custom-software-development",
      "website-development",
      "api-system-integration"
    ]
  },
  {
    "slug": "mobile-app-development",
    "name": "Mobile Application Development",
    "intent": "Mobile App Development in Sri Lanka",
    "metaDescription": "Turn field tasks and customer self-service into mobile workflows. Explore how SEBS Labs plans, builds and integrates mobile apps for your business.",
    "intro": "Plan and build mobile experiences around the jobs people need to do on their phones, including field tasks, customer self-service and mobile workflows.",
    "includes": [
      "Mobile workflow and device requirements",
      "Interface design and application integration",
      "Release and handover planning"
    ],
    "problems": [
      "Field staff rely on paper or repeated data entry",
      "Mobile web flows cannot support required device features",
      "Weak connectivity interrupts a workflow"
    ],
    "capabilities": [
      "Mobile-friendly data entry",
      "Access controls and session management",
      "Offline capture or retries where the workflow supports them"
    ],
    "useCase": {
      "title": "Field inspection capture",
      "description": "An inspection app could capture observations on-site and synchronize approved records after reconnecting, with a review step for conflicts."
    },
    "technologies": [
      "Mobile platform APIs where needed",
      "HTTP APIs for backend integration",
      "Local storage and synchronization patterns"
    ],
    "process": [
      "Define supported devices, access needs and offline behavior.",
      "Prototype high-friction tasks and test them with representative users.",
      "Test slow connections, failed synchronization and release readiness."
    ],
    "benefits": [
      "Less duplicate entry for field teams",
      "Clearer handling of interrupted mobile tasks"
    ],
    "faq": [
      {
        "question": "Should we build an app or a responsive website?",
        "answer": "Use a responsive website when browser access satisfies the task. Consider an app when native device features, managed deployment or offline needs justify it."
      },
      {
        "question": "Can the app work offline?",
        "answer": "Some flows can run offline, but write conflicts, access expiry and sync failures need a policy before implementation."
      }
    ],
    "related": [
      "ui-ux-design",
      "web-application-development",
      "api-system-integration"
    ]
  },
  {
    "slug": "ai-automation",
    "name": "AI Automation",
    "intent": "AI Workflow Automation in Sri Lanka",
    "metaDescription": "Automate repetitive tasks while keeping people in control of exceptions. Connect AI to your existing business systems, approval steps and data.",
    "intro": "Automate repeatable business workflows and use AI where inputs are ambiguous, with explicit rules for exceptions, approvals and human review.",
    "includes": [
      "Workflow mapping and automation selection",
      "Integration with approved systems",
      "Evaluation and exception handling"
    ],
    "problems": [
      "Teams classify requests and enter the same data by hand",
      "Routine approvals spend time in queues",
      "Exceptions are not visible to the people who own them"
    ],
    "capabilities": [
      "Rules for predictable steps",
      "AI classification or extraction where appropriate",
      "Audit trails and review queues"
    ],
    "useCase": {
      "title": "Invoice routing and review",
      "description": "An automation could extract candidate invoice fields, validate them against business rules and route uncertain matches for a finance reviewer."
    },
    "technologies": [
      "n8n for suitable workflow orchestration",
      "APIs for connecting approved systems",
      "Structured output validation and review queues"
    ],
    "process": [
      "Measure the current workflow and choose a narrow pilot.",
      "Test ordinary and exceptional inputs before allowing changes to records.",
      "Review turnaround, corrections and exception volumes before expanding."
    ],
    "benefits": [
      "Less repetitive work in stable parts of the process",
      "Clearer responsibility for exceptions and approvals"
    ],
    "faq": [
      {
        "question": "Does every automation need AI?",
        "answer": "No. Rules are often easier to test and maintain when inputs and decisions are predictable. AI can help where language or documents vary."
      },
      {
        "question": "Will it replace approval controls?",
        "answer": "High-impact decisions should keep explicit approval rules. Automation can prepare evidence or route work without making the final decision."
      }
    ],
    "related": [
      "ai-agents",
      "api-system-integration",
      "technology-consulting"
    ]
  },
  {
    "slug": "ai-agents",
    "comparison": {
      "caption": "When to use rules or an AI agent",
      "rows": [
        { "approach": "Rules-based automation", "fit": "Predictable inputs and a defined sequence.", "control": "Use checks and exception queues." },
        { "approach": "Bounded AI agent", "fit": "Variable requests that need interpretation.", "control": "Restrict tools, validate inputs and require approval for sensitive actions." }
      ]
    },
    "name": "AI Agents",
    "intent": "AI Agent Development for Enterprises",
    "metaDescription": "Build AI assistants that answer questions and take approved actions using your business data. Define access limits, escalation rules and human review.",
    "intro": "Develop bounded AI assistants that interpret natural-language requests and use approved information or tools within a clearly defined scope.",
    "includes": [
      "Use-case and access-boundary design",
      "Retrieval and approved tool integration",
      "Evaluation, monitoring and escalation planning"
    ],
    "problems": [
      "Teams search across scattered documentation",
      "Users need guided help through a multistep task",
      "Drafted replies require consistent source and approval checks"
    ],
    "capabilities": [
      "Grounded answers from approved sources",
      "Scoped tool calls with validated inputs",
      "Human approval for sensitive actions"
    ],
    "useCase": {
      "title": "Internal policy assistant",
      "description": "An assistant could cite approved policy documents and direct employees to the relevant owner when an exception needs judgment."
    },
    "technologies": [
      "Python or TypeScript where suitable",
      "LangChain for suitable agent orchestration",
      "Retrieval, access policies and tool validation"
    ],
    "process": [
      "Specify the questions, sources and actions the agent can handle.",
      "Build an evaluation set with common requests and tricky exceptions.",
      "Pilot with monitored access and named owners for escalation."
    ],
    "benefits": [
      "Faster access to approved information",
      "More consistent handling of requests that need human review"
    ],
    "faq": [
      {
        "question": "How is an agent different from workflow automation?",
        "answer": "An agent can interpret variable inputs and choose from approved steps. A rules-based workflow follows a fixed sequence and is often better for predictable tasks."
      },
      {
        "question": "Can an agent act without approval?",
        "answer": "Low-risk actions can be scoped and validated. Sensitive changes should require authorization or human approval agreed during design."
      }
    ],
    "related": [
      "ai-automation",
      "api-system-integration",
      "cybersecurity"
    ]
  },
  {
    "slug": "saas-development",
    "name": "SaaS Development",
    "intent": "SaaS Development for Startups & Businesses",
    "metaDescription": "Plan a subscription software product with SEBS Labs. Explore tenant isolation, account onboarding and the infrastructure needed to operate a SaaS platform.",
    "intro": "Develop subscription-ready software with deliberate choices about account isolation, onboarding, access controls and ongoing product operations.",
    "includes": [
      "Product and tenancy design",
      "Account and onboarding workflows",
      "Deployment and operational handover planning"
    ],
    "problems": [
      "A product must serve multiple organizations reliably",
      "Onboarding depends on manual configuration",
      "Teams need clearer ownership of recurring incidents"
    ],
    "capabilities": [
      "Tenant-aware permissions and data boundaries",
      "Account provisioning and configuration",
      "Integrations for identity or billing where required"
    ],
    "useCase": {
      "title": "A multi-organization reporting product",
      "description": "A reporting product could provide separate workspaces for customer organizations, with role-based access and controlled exports."
    },
    "technologies": [
      "TypeScript and Node.js where suitable",
      "PostgreSQL for tenant data",
      "Containerized delivery when appropriate"
    ],
    "process": [
      "Define the first customer workflow and tenant isolation requirements.",
      "Test onboarding, permissions and billing boundaries with realistic scenarios.",
      "Plan monitoring, backups and support before opening access to new tenants."
    ],
    "benefits": [
      "More consistent onboarding across customers",
      "Clearer controls over tenant access and operational changes"
    ],
    "faq": [
      {
        "question": "Do we need microservices from day one?",
        "answer": "Not usually. A modular application can be easier to operate early on. Separate services when measured capacity, security or ownership needs warrant it."
      },
      {
        "question": "Can you connect an existing subscription provider?",
        "answer": "Yes, where supported interfaces and approved payment requirements are in place. Test renewal failures, access changes and cancellation flows."
      }
    ],
    "related": [
      "custom-software-development",
      "cloud-devops",
      "api-system-integration"
    ]
  },
  {
    "slug": "cloud-devops",
    "name": "Cloud & DevOps",
    "intent": "Cloud Infrastructure & DevOps Consulting",
    "metaDescription": "Plan cloud deployments, automate software releases and prepare for outages. SEBS Labs helps teams balance availability, recovery needs and operating costs.",
    "intro": "Design and improve cloud infrastructure and delivery workflows around availability, recovery, releases and operating costs.",
    "includes": [
      "Workload and infrastructure assessment",
      "Deployment pipeline design",
      "Backup, monitoring and recovery planning"
    ],
    "problems": [
      "Releases depend on manual steps",
      "Recovery procedures are undocumented or untested",
      "Cloud usage is hard to attribute to workloads"
    ],
    "capabilities": [
      "Repeatable environment configuration",
      "Continuous integration and deployment workflows",
      "Operational monitoring and recovery verification"
    ],
    "useCase": {
      "title": "A safer release pipeline for internal software",
      "description": "A team could use an automated pipeline to validate changes, stage a release and retain a tested rollback path before deploying to users."
    },
    "technologies": [
      "Docker and Kubernetes where appropriate",
      "Google Cloud and other approved cloud platforms as applicable",
      "Version-controlled deployment configuration"
    ],
    "process": [
      "Assess workloads and agree on downtime and data-loss tolerances.",
      "Pilot repeatable releases and prove a recovery path.",
      "Document ongoing monitoring, access ownership and cost review."
    ],
    "benefits": [
      "Fewer manual release steps",
      "Better visibility into recovery and service operation"
    ],
    "faq": [
      {
        "question": "Do all workloads need containers or Kubernetes?",
        "answer": "No. Smaller systems may be easier to operate with managed services or a simpler deployment model. Choose based on workloads and team capacity."
      },
      {
        "question": "Can you help review existing cloud spend?",
        "answer": "An assessment can identify major cost drivers and ownership gaps. Savings depend on workload and provider terms."
      }
    ],
    "related": [
      "networking-infrastructure",
      "cybersecurity",
      "it-support"
    ]
  },
  {
    "slug": "networking-infrastructure",
    "name": "Networking & Infrastructure",
    "intent": "Business Network Infrastructure in Sri Lanka",
    "metaDescription": "Connect offices and branches with business networks designed around traffic, segmentation and resilience. Explore network planning and implementation.",
    "intro": "Plan and improve office, branch and enterprise connectivity with attention to critical traffic, segmentation and operational resilience.",
    "includes": [
      "Connectivity and dependency assessment",
      "Network design and equipment planning",
      "Deployment, validation and documentation"
    ],
    "problems": [
      "Branches lack reliable access to business systems",
      "Guest and operational traffic are poorly separated",
      "Network changes are hard to trace or reverse"
    ],
    "capabilities": [
      "Segmentation and controlled access",
      "Wireless and branch connectivity planning",
      "Monitoring, configuration and change documentation"
    ],
    "useCase": {
      "title": "Reliable network access for branch teams",
      "description": "A branch design could separate guest Wi-Fi from operational devices and prioritize access to inventory or customer systems during peak use."
    },
    "technologies": [
      "VLANs and documented routing boundaries",
      "Managed switching and wireless platforms",
      "VPN or private connectivity where justified"
    ],
    "process": [
      "Map sites, devices, dependencies and existing operational constraints.",
      "Design changes around priority traffic and rollout risk.",
      "Verify coverage, access boundaries and fallback behavior after deployment."
    ],
    "benefits": [
      "Clearer visibility into network dependencies",
      "More predictable branch connectivity during approved changes"
    ],
    "faq": [
      {
        "question": "Can we upgrade one branch first?",
        "answer": "A pilot branch can help validate equipment, coverage and rollout steps before expansion, provided its operating conditions are representative."
      },
      {
        "question": "Do we need to replace every device?",
        "answer": "No. Start with support status, compatibility and which failure points matter most to operations."
      }
    ],
    "related": [
      "hardware-solutions",
      "cloud-devops",
      "cybersecurity"
    ]
  },
  {
    "slug": "hardware-solutions",
    "name": "Hardware Solutions",
    "intent": "Business IT Hardware Solutions in Sri Lanka",
    "metaDescription": "Choose IT hardware for your team and infrastructure. Plan device compatibility, rollout and ongoing support around business workloads and budgets.",
    "intro": "Plan business hardware around workload, compatibility, deployment requirements and ongoing support across endpoints and infrastructure.",
    "includes": [
      "Requirements and compatibility review",
      "Equipment selection and rollout planning",
      "Asset records and lifecycle handover"
    ],
    "problems": [
      "Hardware is bought without clear workload requirements",
      "Unsupported devices create maintenance gaps",
      "Rollouts interrupt staff or leave assets undocumented"
    ],
    "capabilities": [
      "Endpoint and infrastructure sizing",
      "Standardized configuration and handover checklists",
      "Inventory and replacement planning"
    ],
    "useCase": {
      "title": "A phased workstation refresh",
      "description": "A business could group devices by job role, pilot a standard build and phase replacement around operational schedules."
    },
    "technologies": [
      "Business endpoints and infrastructure hardware",
      "Asset inventory and configuration records",
      "Compatibility checks for operating systems and peripherals"
    ],
    "process": [
      "Identify workloads, software dependencies and warranty requirements.",
      "Validate a representative configuration before buying in volume.",
      "Plan rollout, asset registration and how retired devices will be handled."
    ],
    "benefits": [
      "Clearer decisions about equipment and support costs",
      "More consistent deployment across teams"
    ],
    "faq": [
      {
        "question": "Can you recommend hardware already supported by our team?",
        "answer": "Existing standards are an input. Confirm drivers, management tools, spare capacity and warranty requirements before selecting new equipment."
      },
      {
        "question": "Are brands or equipment availability guaranteed?",
        "answer": "Availability, pricing and warranty terms are confirmed separately for a specific enquiry."
      }
    ],
    "related": [
      "networking-infrastructure",
      "it-support",
      "technology-consulting"
    ]
  },
  {
    "slug": "cybersecurity",
    "name": "Cybersecurity",
    "intent": "Business Cybersecurity Services in Sri Lanka",
    "metaDescription": "Prioritize security work for your business. Review access controls, endpoint protection, recovery planning and incident readiness with SEBS Labs.",
    "intro": "Improve business security with practical work on access controls, endpoint hygiene, resilience and incident readiness, prioritized around the systems that matter most.",
    "includes": [
      "Security posture and access review",
      "Hardening and remediation planning",
      "Recovery and incident-readiness review"
    ],
    "problems": [
      "Access grows without a clear owner",
      "Critical systems lack tested recovery steps",
      "Teams cannot prioritize long security checklists"
    ],
    "capabilities": [
      "Identity and permission reviews",
      "Endpoint and network hardening",
      "Backup verification and escalation planning"
    ],
    "useCase": {
      "title": "Improving access control across operational teams",
      "description": "A review could inventory administrator accounts, clarify owners and propose stronger sign-in controls for sensitive systems."
    },
    "technologies": [
      "Multifactor authentication and role-based access",
      "Endpoint protection and network segmentation",
      "Backup access separation and restoration tests"
    ],
    "process": [
      "Identify the critical services, data and dependencies.",
      "Prioritize actions by impact and feasibility with system owners.",
      "Verify agreed changes and document remaining decisions and escalation."
    ],
    "benefits": [
      "Clearer ownership of security improvements",
      "Better readiness to contain incidents and restore services"
    ],
    "faq": [
      {
        "question": "Can a security review guarantee protection?",
        "answer": "No. It can identify and prioritize gaps. Resilience depends on following through, monitoring and reviewing controls as systems change."
      },
      {
        "question": "How should we start if we lack an inventory?",
        "answer": "Start with the services that hold sensitive data or keep the business operating. Assign an owner and map their dependencies."
      }
    ],
    "related": [
      "networking-infrastructure",
      "cloud-devops",
      "it-support"
    ]
  },
  {
    "slug": "it-support",
    "name": "Maintenance & IT Support",
    "intent": "IT Support & Maintenance in Sri Lanka",
    "metaDescription": "Plan IT support for small businesses and enterprise teams in Sri Lanka. Define maintenance needs, support coverage and escalation for devices and software.",
    "intro": "Plan ongoing maintenance and technical support for business applications, devices and infrastructure, with an agreed scope and clear escalation paths.",
    "includes": [
      "Support scope and ownership mapping",
      "Maintenance and update planning",
      "Ticket, escalation and documentation workflows"
    ],
    "problems": [
      "Recurring incidents are resolved without documenting causes",
      "Updates are delayed due to unclear ownership",
      "Users do not know where to report service issues"
    ],
    "capabilities": [
      "Incident intake and prioritization",
      "Patch and maintenance scheduling",
      "Asset and runbook upkeep"
    ],
    "useCase": {
      "title": "Support handover for a business application",
      "description": "A support arrangement could define which incidents the team handles, what access is required and how issues affecting integrations are escalated."
    },
    "technologies": [
      "Ticketing and asset inventories",
      "Monitoring and patching tools appropriate to the environment",
      "Runbooks and recovery documentation"
    ],
    "process": [
      "Inventory supported systems and their operational owners.",
      "Agree support hours, severity definitions and escalation paths.",
      "Review repeated incidents and prioritize maintenance work."
    ],
    "benefits": [
      "A clearer route for support requests",
      "More consistent handling of updates and recurring problems"
    ],
    "faq": [
      {
        "question": "What response times can we expect?",
        "answer": "Response times, hours and escalation terms depend on the agreed scope. Confirm these with the team before entering a support arrangement."
      },
      {
        "question": "Can support include a third-party application?",
        "answer": "Potentially. Availability depends on authorized access, documentation, vendor terms and the type of work the engagement covers."
      }
    ],
    "related": [
      "cloud-devops",
      "hardware-solutions",
      "cybersecurity"
    ]
  },
  {
    "slug": "technology-consulting",
    "name": "Technology Consulting",
    "intent": "IT Strategy & Technology Consulting",
    "metaDescription": "Evaluate technology options before you invest. Map business requirements, system dependencies, delivery risks and costs with the SEBS Labs team.",
    "intro": "Make technology decisions with a clearer picture of business needs, system dependencies, delivery risk and operating costs.",
    "includes": [
      "Discovery workshops and current-state assessment",
      "Options analysis and prioritization",
      "Roadmap and implementation planning"
    ],
    "problems": [
      "Teams disagree on whether to build or buy",
      "A business case depends on unclear assumptions",
      "Several competing projects need a credible sequence"
    ],
    "capabilities": [
      "Requirements and workflow mapping",
      "Structured trade-off and dependency analysis",
      "Roadmaps with ownership and checkpoints"
    ],
    "useCase": {
      "title": "Planning a staged operational modernization",
      "description": "A business could compare extending its ERP with building a dedicated workflow, using integration risk, ownership and support costs as decision criteria."
    },
    "technologies": [
      "Architecture and dependency mapping",
      "Decision records and workflow models",
      "Evaluation criteria for software and suppliers"
    ],
    "process": [
      "Agree on decision owners and measurable business needs.",
      "Validate major assumptions with stakeholders and system evidence.",
      "Recommend a practical sequence with trade-offs and next steps."
    ],
    "benefits": [
      "Clearer priorities and decision ownership",
      "Earlier visibility into integration or support constraints"
    ],
    "faq": [
      {
        "question": "Can consulting be a standalone engagement?",
        "answer": "Scope can be discussed separately. A focused assessment can produce a roadmap or decision brief for your team to implement."
      },
      {
        "question": "How do you compare building and buying?",
        "answer": "Compare fit for representative workflows, cost across the operating life, integration effort, exit options and internal support capacity."
      }
    ],
    "related": [
      "custom-software-development",
      "cloud-devops",
      "ai-automation"
    ]
  },
  {
    "slug": "ui-ux-design",
    "name": "UI/UX Design",
    "intent": "UI/UX Design for Web & Mobile Apps",
    "metaDescription": "Design web and mobile interfaces around customer and staff tasks. Explore user flows, prototypes and usability improvements for digital products.",
    "intro": "Design digital interfaces around real tasks so customers and staff can find information, complete workflows and recover from mistakes.",
    "includes": [
      "User and task discovery",
      "Interface concepts and interactive prototypes",
      "Design specifications and handover"
    ],
    "problems": [
      "Users abandon or repeat steps in complicated workflows",
      "Interfaces drift as teams build new features",
      "Requirements are approved without testing task completion"
    ],
    "capabilities": [
      "Information architecture and interaction flows",
      "Responsive component patterns",
      "Accessible labels, focus and validation states"
    ],
    "useCase": {
      "title": "Improving a multi-step enquiry form",
      "description": "A design engagement could simplify the order of questions, validate the flow with users and specify how errors and confirmation appear."
    },
    "technologies": [
      "Interaction prototypes and component systems",
      "Semantic patterns for accessible forms",
      "Usability testing with representative tasks"
    ],
    "process": [
      "Identify who performs each task and where delays occur.",
      "Prototype the workflow and test realistic scenarios.",
      "Document behavior, states and responsive constraints for implementation."
    ],
    "benefits": [
      "Clearer navigation and feedback during tasks",
      "More consistent design decisions across screens"
    ],
    "faq": [
      {
        "question": "Will you redesign our whole product?",
        "answer": "A project can focus on one workflow, a set of components or a broader redesign. Agree the scope and what success looks like first."
      },
      {
        "question": "Can design work with our existing developers?",
        "answer": "Yes. Confirm component constraints and deliver annotated patterns or prototypes that the implementation team can review."
      }
    ],
    "related": [
      "website-development",
      "mobile-app-development",
      "web-application-development"
    ]
  },
  {
    "slug": "api-system-integration",
    "name": "API & System Integration",
    "intent": "API Development & System Integration",
    "metaDescription": "Connect business applications through APIs. Plan data ownership, validation, error handling and reliable information exchange across your systems.",
    "intro": "Connect business applications so approved information can move between systems with clear data ownership, validation and error handling.",
    "includes": [
      "Interface and data mapping",
      "Integration design and implementation",
      "Operational monitoring and handover"
    ],
    "problems": [
      "Staff copy records between disconnected applications",
      "Duplicate updates create conflicting information",
      "Integration failures are discovered late"
    ],
    "capabilities": [
      "Versioned interfaces and access controls",
      "Retries and idempotency for repeatable operations",
      "Reconciliation and exception reporting"
    ],
    "useCase": {
      "title": "Synchronizing approved orders with finance",
      "description": "An integration could transfer approved orders from a portal into a finance system, detect duplicates and route failures for reconciliation."
    },
    "technologies": [
      "HTTP APIs, webhooks and approved file exports",
      "Node.js or Python for integration services",
      "Queues and durable logs where appropriate"
    ],
    "process": [
      "Identify the authoritative source and required data contract.",
      "Test common cases, duplicates and provider outages with representative payloads.",
      "Verify reconciliation and document ownership for failed transfers."
    ],
    "benefits": [
      "Fewer manual transfers where interfaces replace re-entry",
      "Clearer audit trails for reconciliation and investigation"
    ],
    "faq": [
      {
        "question": "What if a system has no API?",
        "answer": "Approved exports or vendor-supported connectors may be options. Evaluate latency, reliability and access restrictions before committing to an approach."
      },
      {
        "question": "Can integration failures be retried safely?",
        "answer": "They can when retry rules and idempotent operations are designed around the receiving system. High-impact failures may need human review."
      }
    ],
    "related": [
      "custom-software-development",
      "web-application-development",
      "ai-automation"
    ]
  },
] as const satisfies readonly ServiceContent[];
