// Course Data
const courses = [
  {
    id: 1,
    title: "Web Design Fundamentals",
    description:
      "Master the essentials of modern web design, from layout principles to responsive design patterns.",
    category: "Tech",
    icon: "🎨",
    instructor: {
      name: "Sarah Chen",
      title: "Senior UI/UX Designer",
      avatar: "SC",
    },
    overview:
      "This comprehensive course covers everything you need to know about modern web design. You'll learn core principles of visual hierarchy, typography, color theory, and how to create responsive layouts that work across all devices. By the end of this course, you'll be able to design beautiful, functional websites that provide excellent user experiences.",
    resources: [
      { name: "Design System Guide", icon: "📄" },
      { name: "Color Palette Templates", icon: "🎨" },
      { name: "Typography Cheatsheet", icon: "📝" },
      { name: "Responsive Grid Examples", icon: "📱" },
    ],
    quiz: [
      {
        question: "What is the primary purpose of responsive design?",
        options: [
          "To make websites load faster",
          "To adapt layouts to different screen sizes",
          "To add animations",
          "To improve SEO",
        ],
        correct: 1,
      },
      {
        question: "Which color model is primarily used for web design?",
        options: ["CMYK", "RGB", "HSL", "Pantone"],
        correct: 1,
      },
      {
        question: "What does 'white space' refer to in design?",
        options: [
          "The color white",
          "Empty space between elements",
          "Background colors",
          "Text spacing only",
        ],
        correct: 1,
      },
      {
        question: "What is the recommended line height for body text?",
        options: ["1.0", "1.5-1.6", "2.0", "0.8"],
        correct: 1,
      },
      {
        question:
          "Which principle describes organizing elements by importance?",
        options: ["Proximity", "Alignment", "Visual Hierarchy", "Contrast"],
        correct: 2,
      },
    ],
  },
  {
    id: 2,
    title: "AI & Machine Learning Basics",
    description:
      "Understand the fundamentals of artificial intelligence and how machine learning is transforming industries.",
    category: "Tech",
    icon: "🤖",
    instructor: {
      name: "Dr. James Miller",
      title: "AI Research Scientist",
      avatar: "JM",
    },
    overview:
      "Dive into the exciting world of artificial intelligence and machine learning. This course demystifies complex concepts and shows you how AI systems learn from data. You'll explore neural networks, supervised and unsupervised learning, and real-world applications. No prior programming experience required - we start from the basics and build up your understanding systematically.",
    resources: [
      { name: "AI Terminology Glossary", icon: "📚" },
      { name: "Neural Network Diagrams", icon: "🧠" },
      { name: "Python Setup Guide", icon: "🐍" },
      { name: "Dataset Resources", icon: "📊" },
    ],
    quiz: [
      {
        question: "What is machine learning?",
        options: [
          "Programming robots",
          "Systems that learn from data",
          "Creating artificial brains",
          "Building computers",
        ],
        correct: 1,
      },
      {
        question: "Which type of learning uses labeled data?",
        options: [
          "Unsupervised learning",
          "Supervised learning",
          "Reinforcement learning",
          "Deep learning",
        ],
        correct: 1,
      },
      {
        question: "What is a neural network inspired by?",
        options: [
          "Computer circuits",
          "The human brain",
          "Mathematical equations",
          "Network routers",
        ],
        correct: 1,
      },
      {
        question: "What does 'training' a model mean?",
        options: [
          "Teaching it manually",
          "Adjusting weights based on data",
          "Writing more code",
          "Adding more features",
        ],
        correct: 1,
      },
      {
        question: "What is overfitting?",
        options: [
          "Model too simple",
          "Model memorizes training data",
          "Not enough data",
          "Training too fast",
        ],
        correct: 1,
      },
    ],
  },
  {
    id: 3,
    title: "Data Ethics & Privacy",
    description:
      "Explore the ethical considerations and privacy concerns in our data-driven world.",
    category: "Business",
    icon: "🔒",
    instructor: {
      name: "Prof. Emily Rodriguez",
      title: "Ethics & Policy Expert",
      avatar: "ER",
    },
    overview:
      "In today's digital age, understanding data ethics and privacy is crucial for everyone. This course examines how personal data is collected, used, and protected. You'll learn about privacy regulations like GDPR, ethical frameworks for data usage, and how to make informed decisions about your own data. We'll explore case studies of data breaches and discuss the balance between innovation and privacy.",
    resources: [
      { name: "GDPR Overview Document", icon: "⚖️" },
      { name: "Privacy Policy Templates", icon: "📋" },
      { name: "Case Study Collection", icon: "📖" },
      { name: "Ethical Frameworks Guide", icon: "🧭" },
    ],
    quiz: [
      {
        question: "What does GDPR stand for?",
        options: [
          "General Data Protection Regulation",
          "Global Data Privacy Rules",
          "General Digital Protection Rights",
          "Government Data Policy Rules",
        ],
        correct: 0,
      },
      {
        question: "What is personally identifiable information (PII)?",
        options: [
          "Only social security numbers",
          "Data that identifies an individual",
          "Public information only",
          "Encrypted data",
        ],
        correct: 1,
      },
      {
        question: "What is data anonymization?",
        options: [
          "Deleting all data",
          "Removing identifying information",
          "Encrypting data",
          "Backing up data",
        ],
        correct: 1,
      },
      {
        question: "Which principle requires data to be accurate?",
        options: [
          "Data minimization",
          "Data quality",
          "Purpose limitation",
          "Storage limitation",
        ],
        correct: 1,
      },
      {
        question: "What is informed consent?",
        options: [
          "Automatic agreement",
          "Explicit permission with understanding",
          "Verbal agreement",
          "Implied permission",
        ],
        correct: 1,
      },
    ],
  },
  {
    id: 4,
    title: "Digital Marketing Strategy",
    description:
      "Learn how to create effective marketing campaigns across digital channels and measure their success.",
    category: "Business",
    icon: "📱",
    instructor: {
      name: "Marcus Thompson",
      title: "Digital Marketing Director",
      avatar: "MT",
    },
    overview:
      "Digital marketing is essential for businesses of all sizes. This course teaches you how to develop comprehensive marketing strategies that work across social media, email, content marketing, and paid advertising. You'll learn to identify target audiences, create compelling content, and use analytics to measure campaign effectiveness. Real-world examples show you what works and what doesn't in today's competitive digital landscape.",
    resources: [
      { name: "Marketing Plan Template", icon: "📊" },
      { name: "Social Media Calendar", icon: "📅" },
      { name: "Analytics Dashboard Guide", icon: "📈" },
      { name: "Content Creation Toolkit", icon: "✍️" },
    ],
    quiz: [
      {
        question: "What does SEO stand for?",
        options: [
          "Search Engine Optimization",
          "Social Engagement Online",
          "Site Efficiency Organization",
          "Standard Email Operations",
        ],
        correct: 0,
      },
      {
        question: "What is a conversion rate?",
        options: [
          "Number of visitors",
          "Percentage who complete desired action",
          "Cost per click",
          "Social media followers",
        ],
        correct: 1,
      },
      {
        question: "Which metric measures brand awareness?",
        options: [
          "Click-through rate",
          "Impressions",
          "Bounce rate",
          "Cost per acquisition",
        ],
        correct: 1,
      },
      {
        question: "What is A/B testing?",
        options: [
          "Testing two versions",
          "Alphabetical sorting",
          "Automated testing",
          "Budget allocation",
        ],
        correct: 0,
      },
      {
        question: "What does CTA stand for?",
        options: [
          "Cost to Advertise",
          "Click Target Analysis",
          "Call to Action",
          "Customer Traffic Acquisition",
        ],
        correct: 2,
      },
    ],
  },
  {
    id: 5,
    title: "Creative Writing Workshop",
    description:
      "Develop your storytelling skills and learn techniques to bring your narratives to life.",
    category: "Creative",
    icon: "✍️",
    instructor: {
      name: "Isabella Martinez",
      title: "Award-winning Author",
      avatar: "IM",
    },
    overview:
      "Whether you're writing fiction, non-fiction, or creative essays, this workshop helps you find your voice and improve your craft. You'll learn about story structure, character development, dialogue, and how to edit your work effectively. Through writing exercises and feedback, you'll develop the skills to create compelling narratives that engage readers from start to finish.",
    resources: [
      { name: "Story Structure Templates", icon: "📖" },
      { name: "Character Development Worksheet", icon: "👥" },
      { name: "Dialogue Writing Guide", icon: "💬" },
      { name: "Editing Checklist", icon: "✅" },
    ],
    quiz: [
      {
        question: "What is the climax of a story?",
        options: [
          "The beginning",
          "The highest point of tension",
          "The resolution",
          "The introduction",
        ],
        correct: 1,
      },
      {
        question: "What is 'show, don't tell'?",
        options: [
          "Using images only",
          "Demonstrating through action and detail",
          "Avoiding description",
          "Writing dialogue",
        ],
        correct: 1,
      },
      {
        question: "What is a protagonist?",
        options: [
          "The villain",
          "The main character",
          "The narrator",
          "The author",
        ],
        correct: 1,
      },
      {
        question: "What is point of view (POV)?",
        options: [
          "The setting",
          "The perspective from which story is told",
          "The theme",
          "The conflict",
        ],
        correct: 1,
      },
      {
        question: "What is foreshadowing?",
        options: [
          "Writing in the past tense",
          "Hints about future events",
          "Dark themes",
          "Character thoughts",
        ],
        correct: 1,
      },
    ],
  },
  {
    id: 6,
    title: "Photography Essentials",
    description:
      "Master camera settings, composition techniques, and photo editing to capture stunning images.",
    category: "Creative",
    icon: "📷",
    instructor: {
      name: "Alex Park",
      title: "Professional Photographer",
      avatar: "AP",
    },
    overview:
      "Photography is both an art and a technical skill. This course covers everything from understanding your camera's manual settings to composition rules and lighting techniques. You'll learn how to shoot in different conditions, edit your photos, and develop your unique photographic style. Whether you're using a smartphone or a professional camera, these principles apply to all photography.",
    resources: [
      { name: "Camera Settings Cheatsheet", icon: "📸" },
      { name: "Composition Rules Guide", icon: "🖼️" },
      { name: "Lightroom Tutorial", icon: "💡" },
      { name: "Photography Challenge List", icon: "🎯" },
    ],
    quiz: [
      {
        question: "What does ISO control?",
        options: [
          "Zoom level",
          "Light sensitivity",
          "Focus",
          "Color temperature",
        ],
        correct: 1,
      },
      {
        question: "What is the 'rule of thirds'?",
        options: [
          "Taking three photos",
          "Dividing frame into nine sections",
          "Using three colors",
          "Three-second timer",
        ],
        correct: 1,
      },
      {
        question: "What is aperture measured in?",
        options: ["Megapixels", "F-stops", "ISO", "Degrees"],
        correct: 1,
      },
      {
        question: "What creates shallow depth of field?",
        options: [
          "Small aperture",
          "Wide aperture",
          "High ISO",
          "Slow shutter",
        ],
        correct: 1,
      },
      {
        question: "What is the golden hour?",
        options: [
          "Noon",
          "Hour after sunrise/before sunset",
          "Midnight",
          "3 PM",
        ],
        correct: 1,
      },
    ],
  },
  {
    id: 7,
    title: "Project Management Fundamentals",
    description:
      "Learn proven methodologies and tools to successfully plan, execute, and deliver projects on time.",
    category: "Business",
    icon: "📋",
    instructor: {
      name: "David Kumar",
      title: "PMP Certified Manager",
      avatar: "DK",
    },
    overview:
      "Effective project management is essential in any field. This course introduces you to both traditional and agile methodologies, teaching you how to define project scope, create timelines, manage resources, and handle risks. You'll learn to use project management tools and techniques that keep teams aligned and projects on track. Real case studies show you how to handle common challenges.",
    resources: [
      { name: "Project Charter Template", icon: "📄" },
      { name: "Gantt Chart Guide", icon: "📊" },
      { name: "Risk Assessment Matrix", icon: "⚠️" },
      { name: "Agile vs Waterfall Comparison", icon: "🔄" },
    ],
    quiz: [
      {
        question: "What are the five process groups in project management?",
        options: [
          "Planning, Building, Testing, Launching, Closing",
          "Initiating, Planning, Executing, Monitoring, Closing",
          "Design, Develop, Deploy, Test, Review",
          "Start, Middle, End, Review, Finish",
        ],
        correct: 1,
      },
      {
        question: "What is a project scope?",
        options: [
          "Project budget",
          "Defined boundaries and deliverables",
          "Team members",
          "Timeline only",
        ],
        correct: 1,
      },
      {
        question: "What does 'Agile' emphasize?",
        options: [
          "Detailed planning",
          "Iterative development and flexibility",
          "Fixed requirements",
          "Long-term planning",
        ],
        correct: 1,
      },
      {
        question: "What is a critical path?",
        options: [
          "Most expensive tasks",
          "Longest sequence of dependent tasks",
          "First tasks to complete",
          "Emergency procedures",
        ],
        correct: 1,
      },
      {
        question: "What is a stakeholder?",
        options: [
          "Only project managers",
          "Anyone affected by the project",
          "Only team members",
          "External consultants only",
        ],
        correct: 1,
      },
    ],
  },
  {
    id: 8,
    title: "Cybersecurity Awareness",
    description:
      "Understand common cyber threats and learn best practices to protect yourself and your organization online.",
    category: "Tech",
    icon: "🛡️",
    instructor: {
      name: "Rachel Foster",
      title: "Security Consultant",
      avatar: "RF",
    },
    overview:
      "Cybersecurity affects everyone who uses digital devices. This course teaches you to recognize and defend against common threats like phishing, malware, and social engineering attacks. You'll learn password best practices, how to secure your devices, and what to do if you suspect a security breach. Understanding these fundamentals helps protect both personal and professional information.",
    resources: [
      { name: "Security Checklist", icon: "✅" },
      { name: "Phishing Examples", icon: "🎣" },
      { name: "Password Manager Guide", icon: "🔐" },
      { name: "Incident Response Plan", icon: "🚨" },
    ],
    quiz: [
      {
        question: "What is phishing?",
        options: [
          "Computer virus",
          "Fraudulent attempt to obtain sensitive information",
          "Spam email",
          "Slow internet",
        ],
        correct: 1,
      },
      {
        question: "What makes a password strong?",
        options: [
          "Short and memorable",
          "Long, complex, and unique",
          "Your birthday",
          "Common words",
        ],
        correct: 1,
      },
      {
        question: "What is two-factor authentication?",
        options: [
          "Two passwords",
          "Additional verification step",
          "Dual firewalls",
          "Two login attempts",
        ],
        correct: 1,
      },
      {
        question: "What is malware?",
        options: [
          "Bad internet connection",
          "Malicious software",
          "Spam email",
          "Broken hardware",
        ],
        correct: 1,
      },
      {
        question: "What should you do with suspicious emails?",
        options: [
          "Open to check",
          "Delete without opening",
          "Forward to friends",
          "Reply to ask",
        ],
        correct: 1,
      },
    ],
  },
];
