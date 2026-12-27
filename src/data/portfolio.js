// Keep your personal details and portfolio content here.
export const portfolio = {
  name: 'Ronak Gupta',
  education: {
    degree: 'B.Tech undergraduate in Computer Science and Business Systems',
    institution: 'Madhav Institute of Technology and Science (MITS), Gwalior',
    graduationYear: '2025 – 2029',
  },
  skills: [
    { name: 'C++', category: 'Languages', detail: 'Core DSA & problem solving' },
    { name: 'Python', category: 'Languages', detail: 'Backends, scripting & AI workflows' },
    { name: 'JavaScript', category: 'Languages', detail: 'Modern ES6+ full-stack dev' },
    { name: 'React.js', category: 'Web & APIs', detail: 'SPAs styled with Tailwind CSS' },
    { name: 'HTML5 & CSS3', category: 'Web & APIs', detail: 'Semantic, responsive UI systems' },
    { name: 'Node.js', category: 'Web & APIs', detail: 'MERN runtime & REST APIs' },
    { name: 'FastAPI', category: 'Web & APIs', detail: 'High-speed typed Python APIs' },
    { name: 'SQL', category: 'Data & BI', detail: 'MySQL, PostgreSQL & Snowflake' },
    { name: 'Power BI & Tableau', category: 'Data & BI', detail: 'Dashboards & visual storytelling' },
    { name: 'Excel', category: 'Data & BI', detail: 'Data modeling & reporting' },
    { name: 'Gemini & LLMs', category: 'AI Systems', detail: 'Google Gemini API & GenAI apps' },
    { name: 'RAG', category: 'AI Systems', detail: 'Embeddings & semantic retrieval' },
    { name: 'Supabase & Firebase', category: 'Cloud & DevOps', detail: 'Managed Postgres, auth & BaaS' },
    { name: 'Docker', category: 'Cloud & DevOps', detail: 'Containerized deployments' },
    { name: 'Git, Vercel & Render', category: 'Cloud & DevOps', detail: 'Version control, CI/CD & hosting' },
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
  ],
  achievements: [],
  links: {
    github: 'https://github.com/ronakgupta2407-wq',
    linkedin: 'https://www.linkedin.com/in/ronak-gupta-495237332',
    email: '',
    resume: '',
  },
};
