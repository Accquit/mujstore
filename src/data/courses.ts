export interface Course {
  id: string;
  title: string;
  shortDescription: string;
  price: number;
  duration: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  instructor: {
    name: string;
    designation: string;
    department: string;
  };
  syllabus: {
    module: string;
    topics: string[];
  }[];
  highlights: string[];
  thumbnail: string;
}

export const courses: Course[] = [
  {
    id: "aiml-fundamentals",
    title: "Artificial Intelligence & Machine Learning",
    shortDescription: "Master the fundamentals of AI/ML with hands-on projects and real-world applications. Learn from industry experts at MUJ.",
    price: 1500,
    duration: "12 Weeks",
    difficulty: "Intermediate",
    instructor: {
      name: "Dr. Rajesh Kumar",
      designation: "Associate Professor",
      department: "Department of Computer Science & Engineering",
    },
    syllabus: [
      {
        module: "Module 1: Introduction to AI",
        topics: [
          "History and Evolution of AI",
          "Types of AI: Narrow vs General AI",
          "AI Applications in Industry",
          "Setting up Python Environment",
        ],
      },
      {
        module: "Module 2: Machine Learning Foundations",
        topics: [
          "Supervised vs Unsupervised Learning",
          "Linear & Logistic Regression",
          "Decision Trees & Random Forests",
          "Model Evaluation Metrics",
        ],
      },
      {
        module: "Module 3: Deep Learning",
        topics: [
          "Neural Network Architecture",
          "Convolutional Neural Networks (CNN)",
          "Recurrent Neural Networks (RNN)",
          "Transfer Learning",
        ],
      },
      {
        module: "Module 4: Capstone Project",
        topics: [
          "Problem Identification",
          "Data Collection & Preprocessing",
          "Model Development",
          "Deployment & Presentation",
        ],
      },
    ],
    highlights: [
      "Industry-recognized certification",
      "Hands-on projects with real datasets",
      "Access to MUJ AI Lab resources",
      "Placement assistance included",
    ],
    thumbnail: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
  },
  {
    id: "data-science-essentials",
    title: "Data Science Essentials",
    shortDescription: "Comprehensive data science program covering statistics, visualization, and predictive modeling. Transform data into insights.",
    price: 1500,
    duration: "10 Weeks",
    difficulty: "Beginner",
    instructor: {
      name: "Dr. Priya Sharma",
      designation: "Assistant Professor",
      department: "Department of Data Science & Analytics",
    },
    syllabus: [
      {
        module: "Module 1: Data Science Fundamentals",
        topics: [
          "Introduction to Data Science",
          "Python for Data Science",
          "NumPy & Pandas Essentials",
          "Data Types & Structures",
        ],
      },
      {
        module: "Module 2: Statistics & Probability",
        topics: [
          "Descriptive Statistics",
          "Probability Distributions",
          "Hypothesis Testing",
          "Statistical Inference",
        ],
      },
      {
        module: "Module 3: Data Visualization",
        topics: [
          "Matplotlib & Seaborn",
          "Interactive Dashboards with Plotly",
          "Storytelling with Data",
          "Best Practices in Visualization",
        ],
      },
      {
        module: "Module 4: Predictive Analytics",
        topics: [
          "Regression Analysis",
          "Classification Techniques",
          "Time Series Forecasting",
          "Model Deployment Basics",
        ],
      },
    ],
    highlights: [
      "No prior coding experience required",
      "Real-world case studies",
      "Portfolio-ready projects",
      "Certificate from MUJ",
    ],
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
  },
];