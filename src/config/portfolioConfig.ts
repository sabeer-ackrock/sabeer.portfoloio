export type ProjectStatus = 'Completed' | 'Ongoing' | 'Proposed';

export type ProjectCategory =
  | 'All'
  | 'ERP & CRM'
  | 'Billing & Retail'
  | 'Healthcare'
  | 'Logistics & Service'
  | 'Blockchain & Web';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  status: ProjectStatus;
  overview: string;
  businessProblem: string;
  solution: string;
  coreFeatures: string[];
  techStack: string[];
  contribution: string;
  screenshotUrl: string;
  liveUrl?: string; // Ready for live website / CRM links
  mockupType: 'erp' | 'hospital' | 'service' | 'retail' | 'transport' | 'vendor-pay' | 'booking';
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  type: string;
  period: string;
  location: string;
  responsibilities: string[];
}

export interface SkillItem {
  name: string;
  badge?: string;
  iconKey: string;
}

export interface ExpertiseCategory {
  id: string;
  title: string;
  subtitle: string;
  span: 'wide' | 'normal';
  skills: SkillItem[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date: string;
  description: string;
  certificateImageUrl: string;
}

export const portfolioConfig = {
  personal: {
    name: 'Sabeermohamed J',
    monogram: 'SJ',
    shortIntro: "HELLO, I'M",
    professionalTitle:
      'Full Stack Developer | Software Engineer | Technology & Business Solutions Professional',
    animatedTitles: [
      'Full Stack Developer',
      'Software Engineer',
      'MERN Stack Developer',
      'Business Solutions Developer',
    ],
    tagline: "I Don't Just Write Code. I Build Solutions That Drive Business.",
    supportingDescription:
      'Transforming complex business requirements into powerful, scalable, and user-friendly digital experiences.',
    experienceYears: '1.5 Years',
    location: 'Trichy, Tamil Nadu, India',
    heroPortraitUrl: '/images/hero-portrait.jpg',
    aboutPortraitUrl: '/images/about-portrait.jpg',
    resumeUrl: '/resume/SABEERMOHAMED_J_Updated_Resume.pdf',
    resumeFileName: 'SABEERMOHAMED_J_Updated_Resume.pdf',
  },

  contact: {
    email: 'sabeermohamed006@gmail.com',
    phoneDisplay: '+91 93446 76564',
    phoneRaw: '+919344676564',
    whatsappNumber: '919344676564',
    whatsappDefaultMessage:
      'Hello Sabeermohamed, I reviewed your portfolio and would like to discuss an opportunity.',
    linkedinUrl: 'https://www.linkedin.com/in/sabeermohamed-j',
    githubUrl: 'https://github.com/sabir-mohamed',
    location: 'Trichy, Tamil Nadu, India',
    availabilityNote: 'Available for Full-Time Roles, Consulting & Strategic Collaborations',
  },

  navigation: [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Expertise', href: '#expertise', id: 'expertise' },
    { label: 'Experience', href: '#experience', id: 'experience' },
    { label: 'Projects', href: '#projects', id: 'projects' },
    { label: 'Education', href: '#education', id: 'education' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ],

  highlights: [
    {
      id: 'exp',
      metric: '1.5 Years',
      label: 'Professional Experience',
      detail: 'Building, deploying, and maintaining production business applications.',
    },
    {
      id: 'fullstack',
      metric: 'Full Stack',
      label: 'Development',
      detail: 'MERN, Python/Django, REST APIs, databases, and Linux cloud deployment.',
    },
    {
      id: 'delivery',
      metric: 'End-to-End',
      label: 'Software Delivery',
      detail: 'From requirement discovery and architecture to production launch & support.',
    },
    {
      id: 'business',
      metric: 'Client & Business',
      label: 'Management',
      detail: 'CRM sales, product demos, client acquisition, and stakeholder alignment.',
    },
  ],

  about: {
    heading: 'Beyond Code. Beyond Expectations.',
    paragraphs: [
      'I am a Computer Science Engineering graduate (2025 Batch, CGPA 7.74/10.0) and Full Stack Developer passionate about creating technology that delivers measurable business value.',
      'Throughout my professional journey, I have worked across software development, internal workflow automation, CRM sales, client acquisition, product demonstrations, requirement gathering, software deployment, and technical support.',
      'My ability to understand both technical challenges and business needs allows me to deliver complete solutions, from the initial concept to production deployment.',
    ],
    pillars: [
      { label: 'Engineering Precision', value: 'Scalable MERN & Python/Django Architecture' },
      { label: 'Commercial Acumen', value: 'CRM Sales & Client Acquisition' },
      { label: 'Production Ownership', value: 'Linux, Nginx, PM2 & Post-Launch Care' },
    ],
  },

  expertise: [
    {
      id: 'frontend',
      title: 'Frontend Development',
      subtitle: 'Pixel-crafted, responsive interfaces built for clarity and speed',
      span: 'normal',
      skills: [
        { name: 'React.js', iconKey: 'react' },
        { name: 'JavaScript', iconKey: 'js' },
        { name: 'TypeScript', iconKey: 'ts' },
        { name: 'HTML5', iconKey: 'html' },
        { name: 'CSS3', iconKey: 'css' },
        { name: 'Tailwind CSS', iconKey: 'tailwind' },
        { name: 'Responsive Web Design', iconKey: 'responsive' },
      ],
    },
    {
      id: 'backend',
      title: 'Backend Development',
      subtitle: 'Secure, scalable APIs and business logic architectures',
      span: 'normal',
      skills: [
        { name: 'Node.js', iconKey: 'node' },
        { name: 'Express.js', iconKey: 'express' },
        { name: 'Python', iconKey: 'python' },
        { name: 'Django', iconKey: 'django' },
        { name: 'REST APIs', iconKey: 'api' },
        { name: 'JWT Authentication', iconKey: 'jwt' },
        { name: 'bcrypt', iconKey: 'security' },
      ],
    },
    {
      id: 'database',
      title: 'Database Management',
      subtitle: 'Structured & document data modeling for high-integrity operations',
      span: 'normal',
      skills: [
        { name: 'MongoDB', iconKey: 'mongo' },
        { name: 'Mongoose', iconKey: 'mongoose' },
        { name: 'MongoDB Atlas', iconKey: 'atlas' },
        { name: 'SQL', iconKey: 'sql' },
      ],
    },
    {
      id: 'devops',
      title: 'Deployment & DevOps',
      subtitle: 'Production Linux server administration, Bash scripting & zero-downtime hosting',
      span: 'wide',
      skills: [
        { name: 'Git', iconKey: 'git' },
        { name: 'GitHub', iconKey: 'github' },
        { name: 'Linux', iconKey: 'linux' },
        { name: 'Ubuntu', iconKey: 'ubuntu' },
        { name: 'Bash', iconKey: 'ssh' },
        { name: 'Nginx', iconKey: 'nginx' },
        { name: 'PM2', iconKey: 'pm2' },
        { name: 'Vercel', iconKey: 'vercel' },
        { name: 'SSH', iconKey: 'ssh' },
        { name: 'Domain & DNS Configuration', iconKey: 'dns' },
      ],
    },
    {
      id: 'integrations',
      title: 'Integrations & Tools',
      subtitle: 'Payments, geolocation, hardware peripherals, and automated communication',
      span: 'normal',
      skills: [
        { name: 'Razorpay', iconKey: 'payment' },
        { name: 'Cashfree', iconKey: 'payment' },
        { name: 'Postman', iconKey: 'postman' },
        { name: 'Nodemailer', iconKey: 'mail' },
        { name: 'Axios', iconKey: 'axios' },
        { name: 'Google Maps API', iconKey: 'maps' },
        { name: 'Barcode Integration', iconKey: 'barcode' },
        { name: 'Email Integration', iconKey: 'mail' },
      ],
    },
    {
      id: 'business',
      title: 'Business & Professional Skills',
      subtitle: 'Bridging executive goals, client trust, and technical execution',
      span: 'wide',
      skills: [
        { name: 'CRM Sales', iconKey: 'briefcase' },
        { name: 'Business Development', iconKey: 'trending' },
        { name: 'Client Acquisition', iconKey: 'users' },
        { name: 'Client Relationship Management', iconKey: 'handshake' },
        { name: 'Product Demonstration', iconKey: 'presentation' },
        { name: 'Requirement Analysis', iconKey: 'clipboard' },
        { name: 'Technical Support', iconKey: 'headset' },
        { name: 'End-to-End Project Delivery', iconKey: 'rocket' },
      ],
    },
  ] as ExpertiseCategory[],

  experience: [
    {
      id: 'ackrock-fulltime',
      company: 'ACKROCK TECHNOLOGIES',
      role: 'Full Stack Developer',
      type: 'Full-Time',
      period: 'Aug 2025 — Present',
      location: 'Trichy, Tamil Nadu, India',
      responsibilities: [
        'Designed and developed business-oriented web applications using the MERN stack and TypeScript.',
        'Developed CRM, ERP, billing, inventory, holiday, and courier management solutions.',
        'Built REST APIs and managed database operations across MongoDB and SQL.',
        'Integrated payment gateways and JWT/bcrypt authentication systems.',
        'Managed application deployment and Linux server environments (Ubuntu, Nginx, PM2).',
        'Participated in CRM sales and business development.',
        'Communicated directly with clients to understand business requirements.',
        'Conducted software demonstrations and supported client acquisition.',
        'Handled technical troubleshooting and post-deployment support.',
        'Contributed to end-to-end software delivery.',
      ],
    },
    {
      id: 'ackrock-intern',
      company: 'ACKROCK TECHNOLOGIES',
      role: 'Full Stack Development Intern',
      type: 'Internship — 5 Months',
      period: 'May 2025 — Sep 2025',
      location: 'Trichy, Tamil Nadu, India',
      responsibilities: [
        'Enhanced React websites for clients and event organizers using custom scripts, improving user engagement and page load performance by 30%.',
        'Developed internal automation tools for web scraping and image manipulation using Node.js, achieving 90% time savings for the marketing team.',
        'Built reusable frontend components, RESTful endpoints, and collaborated on production deployments.',
      ],
    },
    {
      id: 'auxximum-intern',
      company: 'AUXXIMUM TECHNOLOGY',
      role: 'Academic Intern',
      type: 'Internship',
      period: 'Jul 2024 — Aug 2024',
      location: 'Trichy, Tamil Nadu, India',
      responsibilities: [
        'Applied foundational process automation techniques to real-world operational projects.',
        'Gained hands-on exposure to industry-standard tools, software workflows, and efficiency improvements.',
      ],
    },
  ] as ExperienceItem[],

  projects: [
    {
      id: 'franchise-erp-crm',
      title: 'Franchise ERP & CRM',
      subtitle: 'Centralized multi-branch enterprise resource & franchise operations platform',
      category: 'ERP & CRM',
      status: 'Completed',
      overview:
        'A centralized business management solution engineered for franchise-based businesses to unify branch operations, recipe-level inventory, billing, and executive reporting.',
      businessProblem:
        'Franchise networks struggle with disconnected branch spreadsheets, inconsistent stock consumption against recipes, delayed branch approvals, and lack of real-time profit visibility across outlets.',
      solution:
        'Implemented a role-based MERN enterprise platform with centralized head-office controls, automated recipe-based stock deduction, branch approval workflows, and consolidated profit & sales analytics.',
      coreFeatures: [
        'Inventory management',
        'Recipe-based stock management',
        'Branch management',
        'Sales and billing',
        'Role-based access control',
        'Branch approval workflows',
        'Profit and sales reporting',
      ],
      techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'JWT', 'Tailwind CSS'],
      contribution:
        'Architected full-stack modules, designed recipe-to-stock deduction logic, built role-based approval workflows, and deployed the system on Linux with Nginx and PM2.',
      screenshotUrl: '',
      mockupType: 'erp',
    },
    {
      id: 'hospital-management-crm',
      title: 'Hospital Management CRM',
      subtitle: 'Streamlined clinical operations, scheduling & patient lifecycle platform',
      category: 'Healthcare',
      status: 'Completed',
      overview:
        'A healthcare management application designed to streamline hospital operations, coordinate doctor schedules, and centralize patient records and administrative reporting.',
      businessProblem:
        'Manual appointment registers and fragmented patient files cause scheduling bottlenecks, long waiting times, and poor visibility into daily clinical throughput.',
      solution:
        'Built an intuitive role-based healthcare CRM connecting receptionists, doctors, and administrators with real-time appointment scheduling, patient history tracking, and analytics.',
      coreFeatures: [
        'Patient management',
        'Appointment scheduling',
        'Doctor management',
        'Role-based access',
        'Dashboard analytics',
        'Reports',
      ],
      techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'JWT Authentication'],
      contribution:
        'Developed patient & doctor management modules, appointment scheduling workflows, role-based access permissions, and operational dashboard reports.',
      screenshotUrl: '',
      mockupType: 'hospital',
    },
    {
      id: 'holiday-crm',
      title: 'Holiday CRM (HRM + Leads Management)',
      subtitle: 'Unified employee lifecycle & lead pipeline management system',
      category: 'ERP & CRM',
      status: 'Completed',
      overview:
        'A scalable CRM and HRM web application engineered to optimize employee operations, staff management, role-based access control, and customer lead lifecycle workflows.',
      businessProblem:
        'Growing service teams struggle when HR operations and sales lead pipelines live in separate tools, causing slow follow-ups and fragmented staff accountability.',
      solution:
        'Designed and implemented a unified TypeScript + React + Tailwind CSS platform combining HRM workflows, staff management, role-based access, and streamlined lead tracking.',
      coreFeatures: [
        'Role-based access control',
        'Staff & HRM management',
        'Streamlined lead workflows',
        'Customer lifecycle tracking',
        'Operational dashboards',
      ],
      techStack: ['TypeScript', 'React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB'],
      contribution:
        'Designed and implemented the HRM + Leads Management modules with role-based access control and responsive dashboard interfaces.',
      screenshotUrl: '',
      mockupType: 'erp',
    },
    {
      id: 'courier-crm',
      title: 'Courier CRM (Real-Time Tracking)',
      subtitle: 'Shipment visibility, dispatch operations & live tracking CRM',
      category: 'Logistics & Service',
      status: 'Completed',
      overview:
        'A specialized Courier CRM with real-time shipment tracking designed to improve delivery visibility, dispatch coordination, and operational efficiency.',
      businessProblem:
        'Courier and parcel businesses lack real-time visibility across shipment stages, leading to frequent customer status inquiries and manual tracking overhead.',
      solution:
        'Created a full-stack Courier CRM featuring live shipment status updates, dispatch tracking workflows, and centralized operational monitoring.',
      coreFeatures: [
        'Real-time shipment tracking',
        'Dispatch & route management',
        'Customer & order lookup',
        'Operational status analytics',
      ],
      techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Tailwind CSS'],
      contribution:
        'Built real-time tracking workflows, shipment lifecycle APIs, and responsive operational dashboards.',
      screenshotUrl: '',
      mockupType: 'transport',
    },
    {
      id: 'customer-service-fault-crm',
      title: 'Customer Service & Fault Management CRM',
      subtitle: 'Field-service complaint tracking with WhatsApp alerts & geo-verified resolution',
      category: 'ERP & CRM',
      status: 'Completed',
      overview:
        'A service management solution built to track customer complaints from registration to field-technician assignment and verified on-site resolution.',
      businessProblem:
        'Service teams often lose track of open tickets, lack proof of technician site visits, and struggle to keep customers informed in real time.',
      solution:
        'Engineered a structured fault-management workflow featuring automated WhatsApp notifications, employee task assignment, geolocation & photo verification on completion, and admin reporting.',
      coreFeatures: [
        'Complaint registration',
        'Employee task assignment',
        'WhatsApp notification workflow',
        'Geolocation and photo verification',
        'Resolution tracking',
        'Administrative reporting',
      ],
      techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Google Maps API', 'WhatsApp Workflow'],
      contribution:
        'Built the complaint lifecycle API, integrated geolocation and photo proof capture, implemented WhatsApp notification triggers, and designed the admin tracking console.',
      screenshotUrl: '',
      mockupType: 'service',
    },
    {
      id: 'ecommerce-platforms',
      title: 'Multi-Store E-Commerce Platforms',
      subtitle: 'Full-featured React & Node.js storefronts with admin & order control',
      category: 'Billing & Retail',
      status: 'Completed',
      overview:
        'Built and deployed multiple production E-commerce platforms using React.js and Node.js, complete with full-featured admin panels for product, order, and user management.',
      businessProblem:
        'Retail businesses needed fast, mobile-ready online storefronts paired with easy-to-use backend administration for catalog updates, customer accounts, and order fulfillment.',
      solution:
        'Engineered responsive React storefronts backed by Node.js/Express APIs, secure authentication, payment gateway integration, and comprehensive admin panels.',
      coreFeatures: [
        'Responsive storefront UI',
        'Admin product & catalog management',
        'Order & fulfillment tracking',
        'User & role management',
        'Payment gateway integration',
      ],
      techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Razorpay', 'Tailwind CSS'],
      contribution:
        'Built and deployed end-to-end storefronts and admin dashboards with secure authentication and optimized frontend-backend integration.',
      screenshotUrl: '',
      mockupType: 'retail',
    },
    {
      id: 'privacy-social-media',
      title: 'Privacy-Preserving Social Media Platform',
      subtitle: 'Blockchain & Django platform with owner-approved photo access & alerts',
      category: 'Blockchain & Web',
      status: 'Completed',
      overview:
        'A blockchain-based privacy-focused social media application built with Python and Django where profile owners retain strict permission control over private photos.',
      businessProblem:
        'Conventional social platforms allow unauthorized viewing or sharing of private user photos without explicit owner consent or real-time visibility.',
      solution:
        'Implemented an owner approval system requiring explicit permission requests before viewing private profile photos, backed by request approval/rejection workflows and real-time email alerts on share events.',
      coreFeatures: [
        'Blockchain-backed privacy controls',
        'Owner permission request system',
        'Approval & rejection workflows',
        'Real-time email notifications',
        'Share-event security alerts',
      ],
      techStack: ['Python', 'Django', 'Blockchain', 'SQL', 'Email Integration'],
      contribution:
        'Developed the Django backend, blockchain privacy integration, owner approval workflows, and automated email alert triggers.',
      screenshotUrl: '',
      mockupType: 'service',
    },
    {
      id: 'billing-inventory-software',
      title: 'Billing & Inventory Management Software',
      subtitle: 'High-speed retail POS billing with barcode & thermal printer integration',
      category: 'Billing & Retail',
      status: 'Completed',
      overview:
        'A business billing and stock control application designed to simplify daily retail operations, accelerate checkout, and maintain accurate inventory.',
      businessProblem:
        'Retail counters face slow manual billing, stock discrepancies, and difficulty printing standardized barcode labels and thermal receipts.',
      solution:
        'Created a responsive POS-ready web application supporting barcode generation and scanning, instant invoice generation, real-time inventory updates, and thermal printer formatting.',
      coreFeatures: [
        'Product management',
        'Inventory tracking',
        'Invoice generation',
        'Barcode generation and scanning',
        'Sales reports',
        'Thermal printer integration',
      ],
      techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Barcode Integration', 'Thermal Print'],
      contribution:
        'Implemented fast invoice & barcode workflows, automated stock deduction on sale, thermal receipt templates, and daily/monthly sales reporting.',
      screenshotUrl: '',
      mockupType: 'retail',
    },
    {
      id: 'transport-billing-system',
      title: 'Transport Billing Management System',
      subtitle: 'Automated logistics invoicing, fleet tracking & company-wise ledger system',
      category: 'Logistics & Service',
      status: 'Completed',
      overview:
        'A specialized billing and fleet operations solution tailored for transportation and logistics businesses managing recurring client trips and vehicle records.',
      businessProblem:
        'Transport operators rely on error-prone manual rate calculations across multiple vehicles and client companies, delaying invoicing and payment reconciliation.',
      solution:
        'Delivered an automated transport billing platform with vehicle management, rule-based pricing calculations, company-wise financial reports, payment tracking, and receipt printing.',
      coreFeatures: [
        'Transport billing',
        'Vehicle management',
        'Automated pricing calculations',
        'Company-wise reports',
        'Payment tracking',
        'Receipt printing',
      ],
      techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Tailwind CSS'],
      contribution:
        'Designed the automated pricing engine, vehicle & client ledger schemas, payment status tracking, and printable receipt views.',
      screenshotUrl: '',
      mockupType: 'transport',
    },
    {
      id: 'vendor-payment-approval',
      title: 'Vendor Payment Approval System',
      subtitle: 'Structured accounts-payable workflow with multi-stage bill approvals',
      category: 'ERP & CRM',
      status: 'Ongoing',
      overview:
        'A business workflow solution for managing vendor profiles, incoming bills, multi-step approval or rejection decisions, and outstanding balance calculations.',
      businessProblem:
        'Unstructured bill approvals via email or paper lead to duplicate payments, missed due dates, and unclear outstanding vendor liabilities.',
      solution:
        'Developing a transparent approval pipeline that centralizes vendor bills, enforces clear approve/reject audit trails, computes outstanding balances automatically, and exports payment reports.',
      coreFeatures: [
        'Vendor management',
        'Bill creation',
        'Approval and rejection workflows',
        'Outstanding payment calculations',
        'Payment reports',
      ],
      techStack: ['React.js', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
      contribution:
        'Leading architecture and development of vendor ledger models, approval state transitions, and financial summary dashboards.',
      screenshotUrl: '',
      mockupType: 'vendor-pay',
    },
    {
      id: 'vendor-service-booking',
      title: 'Vendor Service Booking Application',
      subtitle: 'On-demand service marketplace connecting customers with verified providers',
      category: 'Logistics & Service',
      status: 'Proposed',
      overview:
        'A service booking platform designed to connect customers with local service providers through structured category browsing, availability slots, and request management.',
      businessProblem:
        'Customers struggle to discover available service vendors quickly, while providers lack a unified schedule and booking intake system.',
      solution:
        'Proposed a dual-sided booking architecture with dynamic service categories, real-time vendor availability windows, streamlined customer booking flows, and request status tracking.',
      coreFeatures: [
        'Service category management',
        'Vendor availability',
        'Customer bookings',
        'Service request management',
      ],
      techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Razorpay', 'Tailwind CSS'],
      contribution:
        'Defined system architecture, user booking flows, vendor availability schema, and service request lifecycle specifications.',
      screenshotUrl: '',
      mockupType: 'booking',
    },
  ] as ProjectItem[],

  differentiators: [
    {
      number: '01',
      title: 'Technical Expertise',
      description:
        'Building complete frontend and backend software solutions with clean architecture, secure APIs, and reliable production deployments.',
    },
    {
      number: '02',
      title: 'Business Understanding',
      description:
        'Understanding client requirements and translating complex operational challenges into practical, scalable digital solutions.',
    },
    {
      number: '03',
      title: 'Client Communication',
      description:
        'Communicating clearly with stakeholders, conducting persuasive product demonstrations, and nurturing long-term professional relationships.',
    },
    {
      number: '04',
      title: 'Complete Ownership',
      description:
        'Contributing throughout the entire software lifecycle—from requirement gathering and development to deployment and post-launch support.',
    },
  ],

  education: {
    degree: 'Bachelor of Engineering — Computer Science and Engineering',
    institution: 'MAM College of Engineering, Trichy',
    period: 'Aug 2021 — May 2025',
    graduated: '2025 Batch • CGPA: 7.74 / 10.0',
    location: 'Trichy, Tamil Nadu, India',
    highlights: [
      'Graduated with CGPA 7.74 / 10.0 (Aug 2021 — May 2025).',
      'Coordinated college events and placement activities as Student Representative.',
      'Applied core Computer Science Fundamentals and Design Patterns into commercial MERN & Django systems.',
    ],
  },

  certifications: [
    {
      id: 'google-ai-bootcamp',
      title: 'Google AI Bootcamp · Workshop Completion',
      issuer: 'Google AI Bootcamp',
      date: 'Nov 14, 2026',
      description:
        'Completed intensive hands-on workshop exploring applied artificial intelligence workflows, modern developer tooling, and intelligent application design.',
      certificateImageUrl: '',
    },
    {
      id: 'nit-trichy-datascience',
      title: 'Data Science & Networking Workshops',
      issuer: 'NIT Trichy',
      date: 'Workshop Completion',
      description:
        'Attended a Data Science workshop at NIT Trichy and additional workshops in Networking, strengthening analytical and technical problem-solving abilities.',
      certificateImageUrl: '',
    },
    {
      id: 'systech-networking',
      title: 'Networking Fundamentals & Configuration',
      issuer: 'Systech',
      date: 'Course Completion',
      description:
        'Hands-on training in network fundamentals, IP addressing, routing, switching, troubleshooting, and configuration basics.',
      certificateImageUrl: '',
    },
  ] as CertificationItem[],
};
