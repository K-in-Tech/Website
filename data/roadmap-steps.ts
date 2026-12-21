export const roadmapSteps= {
  "frontend-developer": [
    {
      title: "HTML & Accessibility",
      description:
        "Learn semantic HTML, accessibility standards, forms, and SEO fundamentals.",
      skills: [
        "Semantic HTML",
        "Accessibility",
        "Forms",
        "SEO",
      ],
      subtopics: [
        { title: "Semantic HTML", description: "Use meaningful tags like header, nav, main and footer for structure." },
        { title: "Accessibility (a11y)", description: "Apply ARIA roles, alt text and keyboard navigation for all users." },
        { title: "Forms & Validation", description: "Build accessible forms with native and custom validation." },
        { title: "SEO Fundamentals", description: "Structure meta tags, headings and content for search engines." },
      ],
      projects: [
        "Personal Portfolio",
        "Landing Page",
      ],
    },
    {
      title: "CSS & Responsive Design",
      description:
        "Master modern layouts and responsive design.",
      skills: [
        "Flexbox",
        "Grid",
        "Animations",
        "Tailwind CSS",
      ],
      subtopics: [
        { title: "Flexbox", description: "Align and distribute items along a single axis with ease." },
        { title: "CSS Grid", description: "Build two-dimensional layouts for complex page structures." },
        { title: "Animations & Transitions", description: "Add motion with keyframes, transitions and easing curves." },
        { title: "Tailwind CSS", description: "Style UIs rapidly with a utility-first CSS framework." },
      ],
      projects: [
        "Netflix Clone UI",
        "Dashboard UI",
      ],
    },
    {
      title: "JavaScript",
      description:
        "Understand modern JavaScript and browser APIs.",
      skills: [
        "ES6+",
        "DOM",
        "Async/Await",
        "Fetch API",
      ],
      subtopics: [
        { title: "Modern ES6+ Syntax", description: "Learn arrow functions, destructuring, spread/rest and modules." },
        { title: "DOM Manipulation", description: "Select, update and react to elements in the browser." },
        { title: "Async/Await", description: "Write readable asynchronous code without callback nesting." },
        { title: "Fetch API", description: "Call external APIs and handle JSON responses and errors." },
      ],
      projects: [
        "Weather App",
        "Task Manager",
      ],
    },
    {
      title: "React",
      description:
        "Build reusable UI with components and hooks.",
      skills: [
        "Hooks",
        "State Management",
        "Context API",
        "Performance",
      ],
      subtopics: [
        { title: "React Hooks", description: "Manage state and side effects with useState and useEffect." },
        { title: "State Management", description: "Lift state up and share it across components cleanly." },
        { title: "Context API", description: "Avoid prop drilling by sharing global state across the tree." },
        { title: "Rendering Performance", description: "Memoize components and values to avoid unnecessary re-renders." },
      ],
      projects: [
        "E-Commerce UI",
        "Movie App",
      ],
    },
    {
      title: "Next.js",
      description:
        "Production-ready React applications.",
      skills: [
        "SSR",
        "SSG",
        "API Routes",
        "Deployment",
      ],
      subtopics: [
        { title: "Server-Side Rendering", description: "Render pages on the server for faster first paint." },
        { title: "Static Site Generation", description: "Pre-build pages at compile time for maximum speed." },
        { title: "API Routes", description: "Write backend endpoints directly inside your Next.js app." },
        { title: "Deployment", description: "Ship production apps to Vercel with environment configuration." },
      ],
      projects: [
        "Blog Platform",
        "Portfolio SaaS",
      ],
    },
  ],

  "backend-developer": [
    {
      title: "Node.js Fundamentals",
      description:
        "Understand runtime, modules and async programming.",
      skills: [
        "Node.js",
        "NPM",
        "Events",
        "Streams",
      ],
      subtopics: [
        { title: "Node.js Runtime", description: "Understand the event loop and non-blocking I/O model." },
        { title: "NPM & Packages", description: "Manage dependencies and scripts for your project." },
        { title: "Event Emitters", description: "Build custom events to decouple parts of your app." },
        { title: "Streams", description: "Process large files and data efficiently without loading it all into memory." },
      ],
      projects: [
        "CLI Tool",
        "REST API",
      ],
    },
    {
      title: "Express.js",
      description:
        "Build APIs and server-side applications.",
      skills: [
        "Routing",
        "Middleware",
        "Error Handling",
      ],
      subtopics: [
        { title: "Routing", description: "Define endpoints and route parameters for your API." },
        { title: "Middleware", description: "Add reusable logic like logging, auth and parsing to requests." },
        { title: "Error Handling", description: "Centralize error responses with consistent status codes." },
      ],
      projects: [
        "Blog API",
        "Task API",
      ],
    },
    {
      title: "Databases",
      description:
        "Store and manage application data.",
      skills: [
        "PostgreSQL",
        "MongoDB",
        "Prisma",
      ],
      subtopics: [
        { title: "PostgreSQL", description: "Model relational data and write SQL queries confidently." },
        { title: "MongoDB", description: "Store flexible document-based data for rapidly changing schemas." },
        { title: "Prisma ORM", description: "Query your database with type-safe, auto-generated client code." },
      ],
      projects: [
        "Inventory System",
        "CMS Backend",
      ],
    },
    {
      title: "Authentication",
      description:
        "Secure user access and sessions.",
      skills: [
        "JWT",
        "OAuth",
        "Clerk",
      ],
      subtopics: [
        { title: "JWT", description: "Issue and verify tokens to authenticate stateless requests." },
        { title: "OAuth", description: "Let users sign in with third-party providers like Google." },
        { title: "Managed Auth Providers", description: "Integrate managed authentication without building it from scratch." },
      ],
      projects: [
        "Auth Service",
      ],
    },
    {
      title: "System Design",
      description:
        "Design scalable systems.",
      skills: [
        "Caching",
        "Queues",
        "Scaling",
      ],
      subtopics: [
        { title: "Caching", description: "Reduce database load with in-memory stores like Redis." },
        { title: "Message Queues", description: "Decouple services with asynchronous background job processing." },
        { title: "Scaling Strategies", description: "Grow systems horizontally and vertically as traffic increases." },
      ],
      projects: [
        "URL Shortener",
      ],
    },
  ],

  "fullstack-developer": [
    {
      title: "Frontend Foundations",
      description:
        "Build modern interfaces.",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
      ],
      subtopics: [
        { title: "HTML", description: "Structure page content with accessible markup." },
        { title: "CSS", description: "Style and lay out responsive interfaces." },
        { title: "JavaScript", description: "Add dynamic behavior and logic to pages." },
        { title: "React", description: "Compose UIs from reusable, stateful components." },
      ],
      projects: ["Portfolio Website", "Movie Discovery App"],
    },
    {
      title: "Backend Development",
      description:
        "Create APIs and business logic.",
      skills: [
        "Node.js",
        "Express",
        "Prisma",
      ],
      subtopics: [
        { title: "Node.js", description: "Run JavaScript on the server for backend logic." },
        { title: "Express", description: "Build REST APIs with routing and middleware." },
        { title: "Prisma", description: "Query and manage your database with type safety." },
      ],
      projects: ["Blog REST API", "Task Manager API"],
    },
    {
      title: "Database Design",
      description:
        "Model and query data.",
      skills: [
        "PostgreSQL",
        "MongoDB",
      ],
      subtopics: [
        { title: "PostgreSQL", description: "Design normalized relational schemas for structured data." },
        { title: "MongoDB", description: "Model flexible document collections for evolving data needs." },
      ],
      projects: ["E-Commerce Database Schema"],
    },
    {
      title: "Authentication",
      description:
        "Secure applications.",
      skills: [
        "JWT",
        "OAuth",
        "Clerk",
      ],
      subtopics: [
        { title: "JWT", description: "Secure APIs with signed, stateless authentication tokens." },
        { title: "OAuth", description: "Enable social sign-in through third-party identity providers." },
        { title: "Managed Auth Providers", description: "Add production-ready auth without managing sessions yourself." },
      ],
      projects: ["Full-Stack Auth Starter Kit"],
    },
    {
      title: "Deployment",
      description:
        "Ship applications to production.",
      skills: [
        "Vercel",
        "Docker",
        "CI/CD",
      ],
      subtopics: [
        { title: "Vercel", description: "Deploy and host full-stack apps with zero config." },
        { title: "Docker", description: "Package apps into portable, consistent containers." },
        { title: "CI/CD", description: "Automate testing and deployment on every code push." },
      ],
      projects: ["Production SaaS Deployment Pipeline"],
    },
  ],

  "ai-engineer": [
    {
      title: "Python Fundamentals",
      description:
        "Learn the language used in AI.",
      skills: [
        "Python",
        "OOP",
        "Libraries",
      ],
      subtopics: [
        { title: "Python Syntax", description: "Learn core data types, control flow and functions." },
        { title: "Object-Oriented Programming", description: "Model code with classes, objects and inheritance." },
        { title: "Core Libraries", description: "Work with NumPy and pandas for data handling." },
      ],
      projects: ["Data Analysis Toolkit"],
    },
    {
      title: "Machine Learning",
      description:
        "Train predictive models.",
      skills: [
        "Scikit-Learn",
        "Regression",
        "Classification",
      ],
      subtopics: [
        { title: "Scikit-Learn", description: "Train and evaluate models with a consistent API." },
        { title: "Regression", description: "Predict continuous values like prices or quantities." },
        { title: "Classification", description: "Predict categories and labels from input features." },
      ],
      projects: ["House Price Prediction Model", "Customer Churn Classifier"],
    },
    {
      title: "Deep Learning",
      description:
        "Build neural networks.",
      skills: [
        "TensorFlow",
        "PyTorch",
      ],
      subtopics: [
        { title: "TensorFlow", description: "Build and train neural networks with Google's framework." },
        { title: "PyTorch", description: "Design flexible, research-friendly deep learning models." },
      ],
      projects: ["Image Classifier with CNNs"],
    },
    {
      title: "LLMs",
      description:
        "Understand transformers and generative AI.",
      skills: [
        "Transformers",
        "Embeddings",
        "Fine-Tuning",
      ],
      subtopics: [
        { title: "Transformers", description: "Understand the attention mechanism behind modern language models." },
        { title: "Embeddings", description: "Represent text as vectors for search and similarity." },
        { title: "Fine-Tuning", description: "Adapt pretrained models to specific tasks and datasets." },
      ],
      projects: ["Fine-Tuned Support Chatbot"],
    },
    {
      title: "AI Products",
      description:
        "Build real-world AI applications.",
      skills: [
        "RAG",
        "Agents",
        "Deployment",
      ],
      subtopics: [
        { title: "Retrieval-Augmented Generation", description: "Ground LLM answers in your own data sources." },
        { title: "AI Agents", description: "Chain tools and reasoning steps to complete tasks." },
        { title: "Deployment", description: "Ship AI features behind reliable, scalable APIs." },
      ],
      projects: ["RAG-Powered Document Q&A App", "AI Coding Assistant"],
    },
  ],

  "devops-engineer": [
    {
      title: "Linux",
      description:
        "Master command-line and servers.",
      skills: [
        "Linux",
        "Shell Scripting",
      ],
      subtopics: [
        { title: "Linux Fundamentals", description: "Navigate the filesystem, permissions and processes confidently." },
        { title: "Shell Scripting", description: "Automate repetitive tasks with Bash scripts." },
      ],
      projects: ["Automated Server Setup Script"],
    },
    {
      title: "Docker",
      description:
        "Containerize applications.",
      skills: [
        "Docker",
        "Images",
        "Containers",
      ],
      subtopics: [
        { title: "Docker Basics", description: "Understand how containers isolate and package applications." },
        { title: "Images", description: "Build reproducible images with Dockerfiles." },
        { title: "Containers", description: "Run, inspect and manage containers in development and production." },
      ],
      projects: ["Dockerized Full-Stack App"],
    },
    {
      title: "CI/CD",
      description:
        "Automate testing and deployment.",
      skills: [
        "GitHub Actions",
        "Pipelines",
      ],
      subtopics: [
        { title: "GitHub Actions", description: "Automate builds, tests and deploys on every push." },
        { title: "CI/CD Pipelines", description: "Design multi-stage pipelines for safe, repeatable releases." },
      ],
      projects: ["Automated Test & Deploy Pipeline"],
    },
    {
      title: "Kubernetes",
      description:
        "Orchestrate containers at scale.",
      skills: [
        "Pods",
        "Services",
        "Deployments",
      ],
      subtopics: [
        { title: "Pods", description: "Run and manage the smallest deployable units in Kubernetes." },
        { title: "Services", description: "Expose and load-balance traffic to groups of pods." },
        { title: "Deployments", description: "Roll out and scale applications declaratively." },
      ],
      projects: ["Multi-Service App on Kubernetes"],
    },
    {
      title: "Cloud",
      description:
        "Deploy on cloud platforms.",
      skills: [
        "AWS",
        "Azure",
        "GCP",
      ],
      subtopics: [
        { title: "AWS", description: "Provision compute, storage and networking on Amazon's cloud." },
        { title: "Azure", description: "Deploy and manage workloads on Microsoft's cloud platform." },
        { title: "GCP", description: "Build and scale apps on Google Cloud Platform." },
      ],
      projects: ["Scalable Cloud Infrastructure Deployment"],
    },
  ],

  "dsa-roadmap": [
    {
      title: "Arrays & Strings",
      description:
        "Foundation of problem solving.",
      skills: [
        "Two Pointers",
        "Sliding Window",
      ],
      subtopics: [
        { title: "Array Traversal & Manipulation", description: "Master indexing, sorting and in-place updates." },
        { title: "Two Pointers", description: "Solve problems by moving pointers toward each other." },
        { title: "Sliding Window", description: "Track a moving subarray to solve range-based problems efficiently." },
        { title: "String Algorithms", description: "Practice substring search, palindromes and character frequency." },
      ],
      projects: ["Array & String Problem Set (LeetCode)"],
    },
    {
      title: "Linked Lists",
      description:
        "Master pointer manipulation.",
      skills: [
        "Fast Slow Pointer",
      ],
      subtopics: [
        { title: "Singly & Doubly Linked Lists", description: "Understand node structure and pointer manipulation." },
        { title: "Fast & Slow Pointers", description: "Detect cycles and find the middle node efficiently." },
        { title: "Reversal Techniques", description: "Reverse a list iteratively and recursively." },
      ],
      projects: ["Custom Linked List Library"],
    },
    {
      title: "Stacks & Queues",
      description:
        "Linear data structures.",
      skills: [
        "Monotonic Stack",
      ],
      subtopics: [
        { title: "Stack Fundamentals", description: "Use LIFO structures for parsing and backtracking problems." },
        { title: "Queue Fundamentals", description: "Use FIFO structures for order-sensitive processing." },
        { title: "Monotonic Stack", description: "Solve next-greater-element and range problems efficiently." },
      ],
      projects: ["Browser History Simulator"],
    },
    {
      title: "Trees & Graphs",
      description:
        "Core interview concepts.",
      skills: [
        "DFS",
        "BFS",
        "Topological Sort",
      ],
      subtopics: [
        { title: "Tree Traversals", description: "Walk trees with inorder, preorder and postorder traversal." },
        { title: "Depth-First Search", description: "Explore graphs and trees by going deep before backtracking." },
        { title: "Breadth-First Search", description: "Explore level by level to find shortest paths." },
        { title: "Topological Sort", description: "Order tasks with dependencies in directed acyclic graphs." },
      ],
      projects: ["Pathfinding Visualizer"],
    },
    {
      title: "Dynamic Programming",
      description:
        "Advanced optimization problems.",
      skills: [
        "Memoization",
        "Tabulation",
      ],
      subtopics: [
        { title: "Recursion & Recurrence Relations", description: "Break problems into overlapping subproblems." },
        { title: "Memoization", description: "Cache results of recursive calls to avoid recomputation." },
        { title: "Tabulation", description: "Build solutions bottom-up with iterative DP tables." },
      ],
      projects: ["DP Pattern Problem Tracker"],
    },
  ],

  "web-development-beginner": [
    {
      title: "Internet Basics",
      description:
        "Learn how the web works.",
      skills: [
        "HTTP",
        "Domains",
        "Hosting",
      ],
      subtopics: [
        { title: "HTTP & Requests", description: "Understand how browsers and servers communicate." },
        { title: "Domains & DNS", description: "Learn how domain names resolve to servers." },
        { title: "Hosting", description: "Explore where and how websites are published online." },
      ],
      projects: ["How the Web Works Cheat Sheet"],
    },
    {
      title: "HTML",
      description:
        "Create web page structure.",
      skills: [
        "Tags",
        "Forms",
      ],
      subtopics: [
        { title: "HTML Tags", description: "Structure content with headings, lists, links and images." },
        { title: "Forms", description: "Collect user input with inputs, labels and buttons." },
      ],
      projects: ["Personal Resume Page"],
    },
    {
      title: "CSS",
      description:
        "Style websites beautifully.",
      skills: [
        "Flexbox",
        "Grid",
      ],
      subtopics: [
        { title: "Flexbox", description: "Align and space elements along a row or column." },
        { title: "Grid", description: "Lay out pages in rows and columns with CSS Grid." },
      ],
      projects: ["Responsive Landing Page"],
    },
    {
      title: "JavaScript Basics",
      description:
        "Add interactivity.",
      skills: [
        "Variables",
        "Functions",
        "Events",
      ],
      subtopics: [
        { title: "Variables & Data Types", description: "Store and work with different kinds of data." },
        { title: "Functions", description: "Write reusable blocks of logic." },
        { title: "Events", description: "Respond to clicks, input and other user interactions." },
      ],
      projects: ["Interactive To-Do List"],
    },
  ],

  "python-beginner": [
    {
      title: "Python Basics",
      description:
        "Learn syntax and variables.",
      skills: [
        "Variables",
        "Data Types",
      ],
      subtopics: [
        { title: "Variables", description: "Store and reference values in your programs." },
        { title: "Data Types", description: "Work with numbers, strings, lists and dictionaries." },
      ],
      projects: ["Simple Calculator"],
    },
    {
      title: "Control Flow",
      description:
        "Loops and conditions.",
      skills: [
        "If Else",
        "Loops",
      ],
      subtopics: [
        { title: "If/Else Statements", description: "Branch logic based on conditions." },
        { title: "Loops", description: "Repeat actions with for and while loops." },
      ],
      projects: ["Number Guessing Game"],
    },
    {
      title: "Functions",
      description:
        "Write reusable code.",
      skills: [
        "Functions",
        "Modules",
      ],
      subtopics: [
        { title: "Functions", description: "Package logic into reusable, named blocks." },
        { title: "Modules", description: "Organize and import code across multiple files." },
      ],
      projects: ["Unit Converter Toolkit"],
    },
    {
      title: "OOP",
      description:
        "Object-oriented programming.",
      skills: [
        "Classes",
        "Inheritance",
      ],
      subtopics: [
        { title: "Classes", description: "Model real-world entities with attributes and methods." },
        { title: "Inheritance", description: "Share and extend behavior between related classes." },
      ],
      projects: ["Library Management System"],
    },
  ],

  "react-advanced": [
    {
      title: "Hooks Mastery",
      description:
        "Deep understanding of React hooks.",
      skills: [
        "useMemo",
        "useCallback",
        "Custom Hooks",
      ],
      subtopics: [
        { title: "useMemo", description: "Memoize expensive calculations between renders." },
        { title: "useCallback", description: "Prevent unnecessary re-creation of functions passed as props." },
        { title: "Custom Hooks", description: "Extract and reuse stateful logic across components." },
      ],
      projects: ["Custom Hooks Library"],
    },
    {
      title: "State Management",
      description:
        "Manage complex state.",
      skills: [
        "Redux",
        "Zustand",
      ],
      subtopics: [
        { title: "Redux", description: "Manage global state with a predictable, centralized store." },
        { title: "Zustand", description: "Handle global state with a minimal, hook-based API." },
      ],
      projects: ["E-Commerce Cart with Zustand"],
    },
    {
      title: "Performance",
      description:
        "Optimize rendering.",
      skills: [
        "Memoization",
        "Code Splitting",
      ],
      subtopics: [
        { title: "Memoization", description: "Avoid redundant renders with React.memo and memo hooks." },
        { title: "Code Splitting", description: "Load code on demand to shrink initial bundle size." },
      ],
      projects: ["Optimized Infinite Scroll Feed"],
    },
    {
      title: "Testing",
      description:
        "Ship reliable apps.",
      skills: [
        "Jest",
        "RTL",
      ],
      subtopics: [
        { title: "Jest", description: "Write unit tests and assertions for your logic." },
        { title: "React Testing Library", description: "Test components the way users interact with them." },
      ],
      projects: ["Fully Tested Component Library"],
    },
  ],

  "system-design": [
    {
      title: "Scalability",
      description:
        "Handle growing traffic.",
      skills: [
        "Horizontal Scaling",
        "Vertical Scaling",
      ],
      subtopics: [
        { title: "Horizontal Scaling", description: "Add more machines to handle increased load." },
        { title: "Vertical Scaling", description: "Increase the resources of a single machine." },
      ],
      projects: ["Scalability Case Study: Design a URL Shortener"],
    },
    {
      title: "Load Balancing",
      description:
        "Distribute requests.",
      skills: [
        "Nginx",
        "Reverse Proxy",
      ],
      subtopics: [
        { title: "Nginx", description: "Distribute traffic across multiple backend servers." },
        { title: "Reverse Proxy", description: "Route and secure requests before they reach your app." },
      ],
      projects: ["Load-Balanced Web Server Cluster"],
    },
    {
      title: "Caching",
      description:
        "Improve performance.",
      skills: [
        "Redis",
        "CDN",
      ],
      subtopics: [
        { title: "Redis", description: "Cache frequently accessed data in memory for speed." },
        { title: "CDN", description: "Serve static assets from locations close to users." },
      ],
      projects: ["Redis-Cached API Layer"],
    },
    {
      title: "Databases",
      description:
        "Design data storage.",
      skills: [
        "SQL",
        "NoSQL",
      ],
      subtopics: [
        { title: "SQL Databases", description: "Model structured, relational data with strong consistency." },
        { title: "NoSQL Databases", description: "Store flexible, high-throughput data at scale." },
      ],
      projects: ["Sharded Database Design Document"],
    },
    {
      title: "Microservices",
      description:
        "Distributed architecture.",
      skills: [
        "Queues",
        "Event Driven Systems",
      ],
      subtopics: [
        { title: "Message Queues", description: "Decouple services with asynchronous communication." },
        { title: "Event-Driven Architecture", description: "React to events across independent services." },
      ],
      projects: ["Microservices-Based Order System"],
    },
  ],
  // ==========================================
  // NEW HIGH-DEMAND ROADMAP STEPS DATA
  // ==========================================

  "data-engineer": [
    {
      title: "SQL & Advanced Querying",
      description: "Master complex analytical queries and data transformations.",
      skills: ["Window Functions", "Joins", "Indexing", "Query Optimization"],
      subtopics: [
        { title: "Window Functions", description: "Compute running totals and rankings across row sets." },
        { title: "Joins", description: "Combine data across multiple related tables." },
        { title: "Indexing", description: "Speed up queries with the right index strategy." },
        { title: "Query Optimization", description: "Diagnose and fix slow, inefficient queries." },
      ],
      projects: ["E-Commerce Data Analysis Schema"]
    },
    {
      title: "Data Scripting with Python",
      description: "Use Python to programmaticly extract and manipulate files.",
      skills: ["Pandas", "NumPy", "File I/O", "API Data Extraction"],
      subtopics: [
        { title: "Pandas", description: "Clean and transform tabular data with DataFrames." },
        { title: "NumPy", description: "Perform fast numerical operations on arrays." },
        { title: "File I/O", description: "Read and write CSV, JSON and other file formats." },
        { title: "API Data Extraction", description: "Pull data from external APIs programmatically." },
      ],
      projects: ["Web Scraper & CSV Normalizer Pipeline"]
    },
    {
      title: "ETL Pipelines & Orchestration",
      description: "Extract, transform, and schedule production data workflows.",
      skills: ["Apache Airflow", "Data Lineage", "Error Handling"],
      subtopics: [
        { title: "Apache Airflow", description: "Schedule and orchestrate multi-step data workflows." },
        { title: "Data Lineage", description: "Track where data comes from and how it changes." },
        { title: "Error Handling", description: "Build pipelines that recover gracefully from failures." },
      ],
      projects: ["Automated Crypto Price ETL Pipeline"]
    },
    {
      title: "Big Data & Distributed Computing",
      description: "Process massive datasets efficiently over computer clusters.",
      skills: ["Apache Spark", "PySpark", "Hadoop Ecosystem"],
      subtopics: [
        { title: "Apache Spark", description: "Process large datasets across distributed clusters." },
        { title: "PySpark", description: "Write Spark jobs using Python's API." },
        { title: "Hadoop Ecosystem", description: "Understand distributed storage and processing fundamentals." },
      ],
      projects: ["Log Analyzer for Millions of Server Requests"]
    },
    {
      title: "Data Warehousing & Architecture",
      description: "Design highly efficient analytical storage models.",
      skills: ["Snowflake / BigQuery", "Star Schema", "Data Lakehouses"],
      subtopics: [
        { title: "Snowflake / BigQuery", description: "Query massive datasets with cloud data warehouses." },
        { title: "Star Schema", description: "Design fact and dimension tables for analytics." },
        { title: "Data Lakehouses", description: "Combine data lake flexibility with warehouse structure." },
      ],
      projects: ["Enterprise Metrics Dashboard Backend"]
    }
  ],

  "cybersecurity-analyst": [
    {
      title: "Networking & Linux Fundamentals",
      description: "Understand the core architecture of internet communications and system terminals.",
      skills: ["TCP/IP & OSI Model", "DNS / DHCP", "Linux CLI", "SSH & Permissions"],
      subtopics: [
        { title: "TCP/IP & OSI Model", description: "Understand how data travels across networks." },
        { title: "DNS / DHCP", description: "Learn how devices get addresses and resolve names." },
        { title: "Linux CLI", description: "Navigate and administer systems from the terminal." },
        { title: "SSH & Permissions", description: "Securely access systems and control file access." },
      ],
      projects: ["Secure Local Network Lab Setup"]
    },
    {
      title: "Defensive Security & Monitoring",
      description: "Analyze live network traffic and track down suspicious system behavior.",
      skills: ["Wireshark", "Splunk (SIEM)", "Log Auditing", "Firewall Configuration"],
      subtopics: [
        { title: "Wireshark", description: "Capture and analyze network traffic packet by packet." },
        { title: "Splunk (SIEM)", description: "Aggregate and search logs for security events." },
        { title: "Log Auditing", description: "Review system logs for suspicious activity." },
        { title: "Firewall Configuration", description: "Control inbound and outbound traffic rules." },
      ],
      projects: ["Intrusion Detection System (IDS) Dashboard"]
    },
    {
      title: "Ethical Hacking & Penetration Testing",
      description: "Discover vulnerabilities and learn how adversaries break into infrastructure.",
      skills: ["Nmap", "Metasploit", "OWASP Top 10", "Vulnerability Scanning"],
      subtopics: [
        { title: "Nmap", description: "Scan networks to discover hosts and open ports." },
        { title: "Metasploit", description: "Test and exploit known vulnerabilities safely." },
        { title: "OWASP Top 10", description: "Learn the most critical web application security risks." },
        { title: "Vulnerability Scanning", description: "Automatically detect weaknesses in systems." },
      ],
      projects: ["Vulnerable Web App Exploitation Lab"]
    },
    {
      title: "Identity & Access Management (IAM)",
      description: "Enforce modern security policies across organizational resources.",
      skills: ["Multi-Factor Auth (MFA)", "RBAC", "Active Directory / Okta"],
      subtopics: [
        { title: "Multi-Factor Authentication", description: "Add a second layer of identity verification." },
        { title: "RBAC", description: "Grant permissions based on user roles." },
        { title: "Active Directory / Okta", description: "Manage enterprise identities and access centrally." },
      ],
      projects: ["Zero-Trust Access Control Policy Map"]
    },
    {
      title: "Cloud & Infrastructure Security",
      description: "Secure deployments hosted on public cloud frameworks.",
      skills: ["AWS IAM Security", "VPC Security Groups", "Secret Management"],
      subtopics: [
        { title: "AWS IAM Security", description: "Control who can access which cloud resources." },
        { title: "VPC Security Groups", description: "Restrict network traffic at the resource level." },
        { title: "Secret Management", description: "Store and rotate credentials securely." },
      ],
      projects: ["Hardened Cloud Infrastructure Audit"]
    }
  ],

  "mobile-app-developer": [
    {
      title: "Cross-Platform Programming",
      description: "Learn core mobile frameworks for cross-platform efficiency.",
      skills: ["Dart / TypeScript", "Flutter Components / React Native Basics"],
      subtopics: [
        { title: "Dart / TypeScript", description: "Learn the language behind your mobile framework." },
        { title: "Flutter / React Native Basics", description: "Build your first cross-platform screens." },
      ],
      projects: ["Simple Notes Mobile App"]
    },
    {
      title: "UI Design & Responsive Layouts",
      description: "Create fluid layouts that adapt flawlessly across phone and tablet screens.",
      skills: ["Mobile Flexbox / Grid Layouts", "Custom Themes", "Asset Management"],
      subtopics: [
        { title: "Mobile Layouts", description: "Adapt flexbox and grid patterns for phone screens." },
        { title: "Custom Themes", description: "Apply consistent colors, fonts and styles app-wide." },
        { title: "Asset Management", description: "Organize images, icons and fonts efficiently." },
      ],
      projects: ["Beautiful Recipe App UI"]
    },
    {
      title: "State & Data Management",
      description: "Manage system memory and preserve client application states cleanly.",
      skills: ["AsyncStorage / Hive", "State Providers / Redux Toolkit Mobile", "API Integration"],
      subtopics: [
        { title: "Local Storage", description: "Persist data on-device with AsyncStorage or Hive." },
        { title: "State Providers", description: "Manage app state with providers or Redux Toolkit." },
        { title: "API Integration", description: "Fetch and sync remote data in your app." },
      ],
      projects: ["Live Crypto Tracker App with Local Watchlist"]
    },
    {
      title: "Native Device Features",
      description: "Integrate hardware-level device APIs into your application code layer.",
      skills: ["Camera API", "Geolocation / Maps", "Push Notifications"],
      subtopics: [
        { title: "Camera API", description: "Capture photos and video from the device." },
        { title: "Geolocation / Maps", description: "Access location data and render interactive maps." },
        { title: "Push Notifications", description: "Engage users with timely, native notifications." },
      ],
      projects: ["Location-Based Travel Journal App"]
    },
    {
      title: "Testing & Store Production Deployment",
      description: "Debug core logic and prepare distribution binaries for app stores.",
      skills: ["Mobile Unit Testing", "Fastlane", "App Store Connect / Play Console Settings"],
      subtopics: [
        { title: "Mobile Unit Testing", description: "Test components and logic before shipping." },
        { title: "Fastlane", description: "Automate builds and store submissions." },
        { title: "App Store / Play Console", description: "Configure listings and release your app." },
      ],
      projects: ["App Store Ready Production Build"]
    }
  ],

  "cloud-engineer": [
    {
      title: "Cloud Fundamentals & Core Services",
      description: "Master basic computational elements, access frameworks, and cloud architecture.",
      skills: ["AWS / Azure Basics", "IAM Policies", "Virtual Machines (EC2 / Compute Engine)"],
      subtopics: [
        { title: "AWS / Azure Basics", description: "Learn core services across major cloud providers." },
        { title: "IAM Policies", description: "Control who can access which cloud resources." },
        { title: "Virtual Machines", description: "Provision and manage compute instances." },
      ],
      projects: ["Static Website Hosting on Cloud Object Storage"]
    },
    {
      title: "Networking & Cloud Isolation",
      description: "Build secure networks to isolate private virtual resources safely from external traffic.",
      skills: ["VPC Creation", "Subnets", "NAT Gateways", "Route Tables"],
      subtopics: [
        { title: "VPC Creation", description: "Build isolated virtual networks for your resources." },
        { title: "Subnets", description: "Segment networks into public and private zones." },
        { title: "NAT Gateways", description: "Let private resources reach the internet securely." },
        { title: "Route Tables", description: "Control how traffic flows between network segments." },
      ],
      projects: ["Secure Multi-Tier Network Infrastructure"]
    },
    {
      title: "Serverless Compute & Event Architectures",
      description: "Deploy scalable code setups run entirely without persistent servers.",
      skills: ["AWS Lambda / Cloud Functions", "API Gateway", "Event-Driven Triggers"],
      subtopics: [
        { title: "AWS Lambda / Cloud Functions", description: "Run code without managing servers." },
        { title: "API Gateway", description: "Expose serverless functions as HTTP APIs." },
        { title: "Event-Driven Triggers", description: "React automatically to storage, queue or schedule events." },
      ],
      projects: ["Serverless Image Resizer Microservice"]
    },
    {
      title: "Infrastructure as Code (IaC)",
      description: "Write code definitions to fully automate environment configurations.",
      skills: ["Terraform Syntax", "State Files", "Resource Provisioning Automation"],
      subtopics: [
        { title: "Terraform Syntax", description: "Define infrastructure declaratively as code." },
        { title: "State Files", description: "Track and manage the state of provisioned resources." },
        { title: "Provisioning Automation", description: "Spin up entire environments with one command." },
      ],
      projects: ["One-Click Complete Infrastructure Deployment script"]
    },
    {
      title: "Observability & Cost Management",
      description: "Monitor execution health metrics and minimize computing costs dynamically.",
      skills: ["CloudWatch / Prometheus", "Log Analytics", "Budget Rules & Cost Allocations"],
      subtopics: [
        { title: "CloudWatch / Prometheus", description: "Monitor metrics and set up alerts." },
        { title: "Log Analytics", description: "Search and analyze logs across your infrastructure." },
        { title: "Cost Management", description: "Set budgets and track cloud spend by resource." },
      ],
      projects: ["Automated Cloud Metric Alerting Engine"]
    }
  ],

  "ui-ux-designer": [
    {
      title: "UX Research & Product Strategy",
      description: "Discover target customer friction points and structure explicit application goals.",
      skills: ["User Interviews", "User Personas", "Journey Mapping", "Competitor Studies"],
      subtopics: [
        { title: "User Interviews", description: "Talk to real users to uncover their needs." },
        { title: "User Personas", description: "Represent target users to guide design decisions." },
        { title: "Journey Mapping", description: "Visualize the end-to-end user experience." },
        { title: "Competitor Studies", description: "Analyze how similar products solve problems." },
      ],
      projects: ["Comprehensive Fintech App Research Presentation"]
    },
    {
      title: "Information Architecture & Wireframing",
      description: "Arrange screen flows logically prior to making any heavy graphical design choices.",
      skills: ["User Flows", "Low-Fidelity Sketching", "Digital Wireframing in Figma"],
      subtopics: [
        { title: "User Flows", description: "Map the steps users take to complete a task." },
        { title: "Low-Fidelity Sketching", description: "Explore layout ideas quickly on paper." },
        { title: "Digital Wireframing", description: "Build structured, low-detail screen layouts in Figma." },
      ],
      projects: ["E-Commerce Checkout System Blueprint"]
    },
    {
      title: "Figma Fundamentals & Visual UI",
      description: "Establish strong visual patterns across color usage and typographic scales.",
      skills: ["Figma Basics", "Typography Scales", "Color Contrast Standards (WCAG)"],
      subtopics: [
        { title: "Figma Basics", description: "Learn frames, layers and core design tools." },
        { title: "Typography Scales", description: "Establish consistent heading and body text sizes." },
        { title: "Color Contrast (WCAG)", description: "Ensure text and UI meet accessibility standards." },
      ],
      projects: ["Beautiful SaaS Landing Page UI Design"]
    },
    {
      title: "Design Systems & Components",
      description: "Build reusable interface building blocks leveraging modern responsive design mechanisms.",
      skills: ["Auto-Layout", "Figma Components", "Variants & States", "Tokens"],
      subtopics: [
        { title: "Auto-Layout", description: "Build responsive, resizable components in Figma." },
        { title: "Components & Variants", description: "Create reusable UI elements with states." },
        { title: "Design Tokens", description: "Standardize colors, spacing and typography values." },
      ],
      projects: ["Scalable Cross-Platform Mobile Design System"]
    },
    {
      title: "Prototyping & User Validation",
      description: "Connect static layouts with dynamic movement behaviors to test with users.",
      skills: ["Figma Smart Animate", "Interactive Overlays", "Usability Test Reporting"],
      subtopics: [
        { title: "Smart Animate", description: "Create smooth transitions between design states." },
        { title: "Interactive Overlays", description: "Simulate modals, menus and nested flows." },
        { title: "Usability Testing", description: "Validate designs with real user feedback." },
      ],
      projects: ["High-Fidelity Interactive Ride-Sharing App Prototype"]
    }
  ],

  "blockchain-developer": [
    {
      title: "Web3 Frameworks & Decentralization Theory",
      description: "Grasp global cryptographic distributed ledgers and peer-to-peer computer network designs.",
      skills: ["Cryptography Basics", "Consensus Models (PoW / PoS)", "Wallet Protocols (Metamask)"],
      subtopics: [
        { title: "Cryptography Basics", description: "Understand hashing, keys and digital signatures." },
        { title: "Consensus Models", description: "Learn how Proof of Work and Proof of Stake secure networks." },
        { title: "Wallet Protocols", description: "Connect and interact with wallets like MetaMask." },
      ],
      projects: ["Local Private Blockchain Lab Setup"]
    },
    {
      title: "Smart Contract Programming",
      description: "Write immutable, secure logic on decentralized virtual compute architectures.",
      skills: ["Solidity", "Data Types & Mappings", "Events & Modifiers", "Gas Optimization"],
      subtopics: [
        { title: "Solidity", description: "Write smart contracts for the Ethereum Virtual Machine." },
        { title: "Data Types & Mappings", description: "Store and structure on-chain data efficiently." },
        { title: "Events & Modifiers", description: "Emit logs and enforce contract access rules." },
        { title: "Gas Optimization", description: "Reduce transaction costs through efficient code." },
      ],
      projects: ["Decentralized Voting Smart Contract"]
    },
    {
      title: "Smart Contract Engineering Tools",
      description: "Compile, execute unit test sweeps, and deploy contracts locally.",
      skills: ["Hardhat / Foundry", "Chai Assertion Libraries", "Local EVM Deployments"],
      subtopics: [
        { title: "Hardhat / Foundry", description: "Compile, test and deploy contracts locally." },
        { title: "Chai Assertions", description: "Write expressive tests for contract behavior." },
        { title: "Local EVM Deployments", description: "Simulate blockchain environments for development." },
      ],
      projects: ["Custom ERC-20 Token Suite and Tests"]
    },
    {
      title: "Web3 Frontend Interaction Libraries",
      description: "Connect everyday browser client screens directly into blockchain storage nodes.",
      skills: ["Ethers.js / Viem", "Wagmi Hooks", "Smart Contract Event Listening"],
      subtopics: [
        { title: "Ethers.js / Viem", description: "Interact with contracts from JavaScript apps." },
        { title: "Wagmi Hooks", description: "Connect React apps to wallets and contracts." },
        { title: "Event Listening", description: "React to on-chain events in real time." },
      ],
      projects: ["Crypto Token Swap Client Interface Dashboard"]
    },
    {
      title: "Decentralized Applications & Protocols",
      description: "Architect full-stack decentralized product mechanisms with real-world infrastructure.",
      skills: ["IPFS File Storage", "DeFi Core Concepts", "Smart Contract Security Audits"],
      subtopics: [
        { title: "IPFS File Storage", description: "Store files on a decentralized file system." },
        { title: "DeFi Core Concepts", description: "Understand lending, swaps and liquidity pools." },
        { title: "Security Audits", description: "Review contracts for vulnerabilities before launch." },
      ],
      projects: ["Decentralized Crowdfunding Platform App (dApp)"]
    }
  ],
};
