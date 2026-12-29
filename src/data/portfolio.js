// Keep your personal details and portfolio content here.
export const portfolio = {
  name: 'Ronak Gupta',
  education: {
    degree: 'B.Tech undergraduate in Computer Science and Business Systems',
    institution: 'Madhav Institute of Technology and Science (MITS), Gwalior',
    graduationYear: '2025 – 2029',
  },
  skills: [
    { name: 'C / C++', category: 'Languages', detail: 'Core programming & DSA' },
    { name: 'Python', category: 'Languages', detail: 'APIs, scripting & AI pipelines' },
    { name: 'JavaScript', category: 'Languages', detail: 'Modern ES6+ full-stack dev' },
    { name: 'MERN Stack', category: 'Web', detail: 'MongoDB, Express, React & Node' },
    { name: 'HTML5 & CSS3', category: 'Web', detail: 'Semantic, responsive interfaces' },
    { name: 'REST APIs', category: 'Web', detail: 'Clean client-server endpoints' },
    { name: 'Vite', category: 'Web', detail: 'Fast modern build tooling' },
    { name: 'RAG', category: 'AI / ML', detail: 'Retrieval-Augmented Generation' },
    { name: 'Semantic Search', category: 'AI / ML', detail: 'Embedding-based doc retrieval' },
    { name: 'Natural-Language-to-SQL', category: 'AI / ML', detail: 'Conversational database queries' },
    { name: 'Tableau', category: 'Data & BI', detail: 'Interactive visual analytics' },
    { name: 'Power BI', category: 'Data & BI', detail: 'Executive BI dashboards' },
    { name: 'PostgreSQL', category: 'Databases', detail: 'Relational schema design & SQL' },
    { name: 'MySQL', category: 'Databases', detail: 'Structured data management' },
    { name: 'Supabase', category: 'Databases', detail: 'Managed Postgres & BaaS APIs' },
    { name: 'Snowflake', category: 'Databases', detail: 'Cloud data platform' },
    { name: 'Git & GitHub', category: 'Tools', detail: 'Version control & CI/CD' },
    { name: 'Docker', category: 'Tools', detail: 'Containerized environments' },
    { name: 'Postman', category: 'Tools', detail: 'API testing & workflows' },
  ],
  projects: [
    {
      name: 'ScanPay',
      subtitle: 'QR-Based Self-Checkout System for Large Retail Stores',
      category: 'Full-Stack SPA',
      featured: true,
      image: 'projects/scanpay.jpg',
      imageAlt: 'Smartphone displaying a verified QR self-checkout pass next to a retail product tag',
      description:
        'A queue-less retail checkout platform that eliminates billing-counter bottlenecks. Shoppers scan product QR codes, inspect details in real time, pay securely via Razorpay, and receive a digital exit QR verified against transaction records.',
      modules: [
        {
          role: 'Customer Interface',
          summary: 'Real-time QR product scanning, live cart details, Razorpay checkout, and digital exit pass.',
        },
        {
          role: 'Admin Dashboard',
          summary: 'Inventory management, live pricing updates, and full product CRUD operations.',
        },
        {
          role: 'Guard Verification Portal',
          summary: 'Exit QR validation against database records — green for verified payment, red for invalid or flagged.',
        },
      ],
      tech: [
        'React.js',
        'Supabase',
        'PostgreSQL',
        'Razorpay',
        'Python',
      ],
      link: '',
    },
    {
      name: 'ContextIQ',
      subtitle: 'AI-Powered Document Intelligence & Analytics Assistant',
      category: 'AI / Full-Stack',
      status: 'Deployed',
      featured: true,
      image: 'projects/contextiq.jpg',
      imageAlt: 'Dark studio display showing ContextIQ analytics charts and document cards',
      description:
        'A unified AI data intelligence platform that lets businesses query unstructured documents through natural language — combining Retrieval-Augmented Generation with semantic search in one conversational workspace.',
      modules: [
        {
          role: 'Document Intelligence (RAG)',
          summary:
            'Upload PDFs, FAQs, refund policies, and support docs; extract text, chunk, embed, and retrieve context for grounded Gemini API answers.',
        },
        {
          role: 'Unified Hosting & Interface',
          summary:
            'Conversational web platform for document Q&A — frontend on Vercel and backend on Render.',
        },
      ],
      tech: [
        'Python',
        'FastAPI',
        'Google Gemini API',
        'RAG',
        'Vercel',
        'Render',
      ],
      link: 'https://github.com/ronakgupta2407-wq/ContextIQ',
      github: 'https://github.com/ronakgupta2407-wq/ContextIQ',
    },
    {
      name: 'URL Shortener',
      subtitle: 'API-Driven Link Shortening & Visit Tracking Service',
      category: 'Backend API',
      featured: false,
      description:
        'A lightweight URL-shortening API that accepts long URLs, generates unique short IDs, redirects visitors cleanly to the original address, and logs visit history in MongoDB via Mongoose.',
      tech: ['Node.js', 'Express 5', 'MongoDB', 'Mongoose', 'shortid', 'nodemon'],
      link: '',
    },
  ],
  achievements: [
    {
      type: 'CERTIFICATION',
      year: '2026',
      title: 'Deloitte Australia – Data Analytics Job Simulation',
      description: 'Issued by Forage.',
    },
    {
      type: 'COMMUNITY',
      year: 'MITS-DU',
      title: 'Technical Coordinator — ACM MITS-DU Chapter',
      description: 'Coordinating technical initiatives and chapter activities.',
    },
    {
      type: 'COMMUNITY',
      year: 'MITS-DU',
      title: 'Secretary — Animation Club MITS-DU',
      description: 'Managing club operations and creative events.',
    },
  ],
  links: {
    github: 'https://github.com/ronakgupta2407-wq',
    linkedin: 'https://www.linkedin.com/in/ronak-gupta-495237332',
    email: 'ronakgupta2407@gmail.com',
    // Hosted at public/resume.pdf — replace the file on GitHub to update automatically.
    resume: 'resume.pdf',
  },
};
