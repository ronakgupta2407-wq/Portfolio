// Keep your personal details and portfolio content here.
export const portfolio = {
  name: 'Ronak Gupta',
  education: {
    degree: 'B.Tech undergraduate in Computer Science and Business Systems',
    institution: 'Madhav Institute of Technology and Science (MITS), Gwalior',
    graduationYear: '2025 – 2029',
  },
  skills: [],
  projects: [
    {
      name: 'ScanPay',
      subtitle: 'QR-Based Self-Checkout System for Large Retail Stores',
      category: 'Full-Stack SPA',
      featured: true,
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
        'JavaScript (ES6+)',
        'JSX',
        'Supabase',
        'PostgreSQL',
        'REST APIs',
        'Razorpay',
        'Python QR',
        'Git & GitHub',
      ],
      link: '',
    },
    {
      name: 'ContextIQ',
      subtitle: 'AI-Powered Unified RAG & Text-to-SQL Analytics Assistant',
      category: 'AI / Full-Stack',
      status: 'Deployed',
      featured: true,
      visual: 'contextiq',
      description:
        'A unified AI data intelligence platform that lets businesses query both unstructured documents and structured databases through natural language — combining Retrieval-Augmented Generation (RAG) with Text-to-SQL analytics in one conversational workspace.',
      modules: [
        {
          role: 'Document Intelligence (RAG)',
          summary:
            'Upload PDFs, FAQs, refund policies, and support docs; extract text, chunk, embed, and retrieve context for grounded Gemini API answers.',
        },
        {
          role: 'Text-to-SQL Analytics',
          summary:
            'Convert natural-language business questions into SQL queries over sales and customer data, returning readable tables and visual insights.',
        },
        {
          role: 'Unified Hosting & Interface',
          summary:
            'Conversational web platform bringing document Q&A and structured analytics together — frontend on Vercel and backend on Render.',
        },
      ],
      tech: [
        'Python',
        'Google Gemini API',
        'RAG',
        'Embeddings',
        'Semantic Search',
        'Text-to-SQL',
        'Snowflake SQL',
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
