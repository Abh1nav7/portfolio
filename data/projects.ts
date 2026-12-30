export type Project = {
  slug: string;
  name: string;
  timeline: string;
  category: string;
  description: string;
  stack: string[];
  repo: string;
  demo?: string;
  screenshot?: { src: string; alt: string; width: number; height: number };
  problem: string;
  implementation: string;
  decisions: string;
  results: string;
  steps: [label: string, description: string][];
  edges?: [number, number][];
};

export const projects: Project[] = [
  {
    slug: "swepilot",
    name: "SWEPilot",
    timeline: "Sep 2026 — Oct 2026",
    category: "Autonomous AI / Developer tools",
    description: "An autonomous AI software engineering agent that turns GitHub issues into tested, review-ready pull requests.",
    stack: ["Azure B1s VM", "Azure AI Foundry", "GitHub REST API", "FastAPI", "mini-SWE-agent", "Azure-hosted LLMs"],
    repo: "https://github.com/Hrick-08/SWEPilot",
    demo: "http://swepilot.hrick.in/",
    problem: "An issue describes the change a developer wants. Turning it into a patch requires a working environment, a branch, tests and a handoff to someone who can review it. How much of that work can an agent take on while keeping the merge decision with the team?",
    implementation: "A GitHub webhook starts a FastAPI workflow. The orchestrator prepares an isolated Azure B1s virtual machine for mini-SWE-agent. Using Azure-hosted language models, the agent edits the code and runs tests. The workflow handles branching, commits and pull request creation through the GitHub REST API.",
    decisions: "I separated the predictable Git operations from the agent’s open-ended coding task. The VM isolates each run, and the pull request gives a developer a chance to inspect the diff before any changes reach a production branch.",
    results: "The workflow achieved near-100% pull request success across the scenarios tested. This measures pull request creation in those tests. A human reviewer still decides whether the change is ready to merge.",
    steps: [
      ["GitHub issue", "The issue supplies the task and its repository context."],
      ["Webhook", "GitHub sends the issue event to the service."],
      ["Orchestration", "FastAPI coordinates the steps of the run."],
      ["Isolated Azure VM", "A B1s virtual machine provides a separate execution environment."],
      ["AI agent", "mini-SWE-agent uses Azure-hosted language models to work on the issue."],
      ["Changes & tests", "The agent edits files and tests the changes in the VM."],
      ["Pull request", "The workflow commits to a branch and opens a pull request via GitHub’s API."],
      ["Human review", "A developer inspects the proposed change and controls the merge."],
    ],
  },
  {
    slug: "closetly",
    name: "Closetly",
    timeline: "Aug 2026 — Dec 2026",
    category: "Full-stack development / Applied AI",
    description: "An AI-powered wardrobe manager that classifies clothing photos and helps people discover products by text or image.",
    stack: ["Node.js", "Express.js", "MongoDB", "FastAPI", "Vanilla JavaScript", "Groq", "Qwen Vision", "SerpAPI", "GitHub Actions", "Vercel"],
    repo: "https://github.com/Hrick-08/Closetly.io",
    demo: "https://closetly.hrick.in/",
    problem: "Cataloguing a wardrobe by hand takes time. Even with a photo in hand, finding a similar item online can be difficult when you don’t know how to describe it.",
    implementation: "I built a three-tier application with a vanilla JavaScript interface, an Express API and a Python FastAPI service. MongoDB stores wardrobe records. Qwen Vision via Groq classifies uploaded clothing, while SerpAPI powers text and image searches for purchasable products.",
    decisions: "Keeping AI integrations in a separate service let the Express backend handle accounts and wardrobe operations. I used JWT access and refresh tokens, bcrypt password hashing, Helmet, CORS and rate limiting. GitHub Actions automates continuous integration.",
    results: "The Vercel deployment includes an AI fashion assistant and supports eight clothing categories. The API exposes 30 HTTP operations across 23 routes, including four AI-powered endpoints.",
    steps: [
      ["Frontend", "The vanilla JavaScript client accepts photos and search queries."],
      ["Express API", "The Node.js backend handles authentication and routes requests."],
      ["MongoDB", "The database persists wardrobe data for the application."],
      ["FastAPI", "The Python service coordinates AI-powered requests."],
      ["Qwen via Groq", "The vision model assigns one of eight clothing categories."],
      ["SerpAPI", "Product search accepts text and images."],
    ],
    edges: [[0,1], [1,2], [1,3], [3,4], [3,5]],
  },
  {
    slug: "stress-ml",
    name: "Student Stress Analysis & Predictor",
    timeline: "Jan 2026 — Apr 2026",
    category: "Machine learning / Data science",
    description: "A machine learning pipeline that predicts academic performance from psychological, social and academic indicators.",
    stack: ["Python", "Scikit-learn", "Pandas", "NumPy"],
    repo: "https://github.com/Abh1nav7/stress-ml",
    problem: "The student stress dataset brings together social, psychological and academic indicators. The challenge was to prepare those different inputs for regression and compare how well three models predicted academic performance.",
    implementation: "I explored the dataset, handled missing values and outliers, encoded categorical features and selected inputs for training. I then trained Random Forest, Gradient Boosting and K-Nearest Neighbors regressors.",
    decisions: "I used GridSearchCV to tune hyperparameters across the candidate models. MAE measures the average size of errors, RMSE gives greater weight to large misses, and R² describes the variation explained by a model.",
    results: "The pipeline produced a comparison of three tuned regressors using MAE, RMSE and R². The same preparation and evaluation stages support each model.",
    steps: [
      ["Student data", "Psychological, social and academic variables form the inputs."],
      ["Exploration", "Explore the features and inspect the data for quality issues."],
      ["Cleaning", "Handle missing observations and outliers."],
      ["Feature selection", "Encode categorical values and select features for training."],
      ["Regression", "Fit Random Forest, Gradient Boosting and K-Nearest Neighbors regressors."],
      ["GridSearchCV", "Tune the model hyperparameters with cross-validation."],
      ["Evaluation", "Compare errors using MAE and RMSE, alongside R²."],
    ],
  },
];
