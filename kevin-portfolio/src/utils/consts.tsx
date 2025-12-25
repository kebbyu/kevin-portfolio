export const githubURL = "https://github.com/kebbyu";
export const linkedinURL = "https://www.linkedin.com/in/kevin-hin/";
export const email = "khin.213213@gmail.com";
export const resumeURL =
  "https://drive.google.com/file/d/1RUJ-DMZeqOs-gHDup4BTtXgpeIqSWpXy/view?usp=sharing";

export const projects = [
  {
    title: "Solaces",
    description:
      "A music media platform where users can discover, share, and connect through their favorite tunes.",
    imageUrl: "/project1.png",
    url: "https://github.com/kebbyu/mb-backend",
  },
  {
    title: "HoloMusic",
    description:
      "A backend web scraping + data management service to archive official Hololive musics.",
    imageUrl: "/project2.png",
    url: "https://github.com/pkim31/holodb/tree/simple",
  },
];

export const aboutMe = {
  name: "Kevin Hin",
  role: "Software Engineer",
  bio: [
    "I am a fullstack developer specialized in building web applications.",
    "I have supported and built scalable products in the tech insurance industry such as web claim submission and management system, and template-based centralized data allocation service for Email and SMS notifications.",
    "Most importantly; I enjoy honing my current skills, discovering new technologies, and building applications in relation to my hobbies.",
    "Feel free to reach out! I am open for opportunities to collaborate and contribute to meaningful projects.",
    "My portfolio is powered by Next.js, TypeScript, DaisyUI, and Tailwind.",
  ],
  resumeURL: resumeURL,
  linkedinURL: linkedinURL,
  githubURL: githubURL,
  profilePicture: "/images/profilepicture.jpg",
};

export const techStacks = [
  {
    name: "Languages",
    icons: [
      { name: "Javascript", path: "/svg/javascript.svg" },
      { name: "Typescript", path: "/svg/typescript.svg" },
      { name: "Java", path: "/svg/java.svg" },
    ],
  },
  {
    name: "Frameworks and Libraries",
    icons: [
      { name: "React", path: "/svg/react.svg" },
      { name: "Next.js", path: "/svg/nextdotjs.svg" },
      { name: "Node.js", path: "/svg/nodedotjs.svg" },
      { name: "Spring Boot", path: "/svg/springboot.svg" },
    ],
  },
  {
    name: "Database",
    icons: [
      { name: "Oracle DB", path: "/svg/oracledb.svg" },
      { name: "MySQL", path: "/svg/mysql.svg" },
      { name: "Redis", path: "/svg/redis.svg" },
    ],
  },
  {
    name: "Testing",
    icons: [
      { name: "Playwright", path: "/svg/playwright.svg" },
      { name: "Puppeteer", path: "/svg/puppeteer.svg" },
      { name: "Cucumber", path: "/svg/cucumber.svg" },
    ],
  },
  {
    name: "Infrastructure and Cloud",
    icons: [
      { name: "AWS", path: "/svg/aws.svg" },
      { name: "DynamoDB", path: "/svg/dynamodb.svg" },
      { name: "Lambda", path: "/svg/awslambda.svg" },
      { name: "S3", path: "/svg/awss3.svg" },
      { name: "API Gateway", path: "/svg/awsapigateway.svg" },
    ],
  },
  {
    name: "Tools and Platforms",
    icons: [
      { name: "Git", path: "/svg/git.svg" },
      { name: "Postman", path: "/svg/postman.svg" },
      { name: "Elasticsearch", path: "/svg/elasticsearch.svg" },
      { name: "Docker", path: "/svg/docker.svg" },
      { name: "VS Code", path: "/svg/vscode.svg" },
    ],
  },
];

export const experiences = [
  {
    title: "Software Engineer II at Asurion",
    time: "2023 - 2024",
    description:
      "Led client launches and supported development for data allocation system, a centralized template-based service for Email and SMS notifications. Collaborated with cross-functional teams to gather requirements, design templates, and implement features to meet client's needs and ease of use across various teams.",
  },
  {
    title: "Software Engineer I at Asurion",
    time: "2022 - 2023",
    description:
      "Built and maintained web claim submission and management system used by clients and internal agents.",
  },
  {
    title: "Quality Assurance Intern at Asurion",
    time: "Summer 2022",
    description:
      "Similar to previous internship, I developed and maintained automated end-to-end testing using Puppeteer. Maintained test documentation and regression suites to support continuous integration and delivery.",
  },
  {
    title: "Quality Assurance Intern at Asurion",
    time: "Summer 2021",
    description:
      "Developed and maintained automated end-to-end testing using Selenium and Cucumber. Maintained test documentation and regression suites to support continuous integration and delivery.",
  },
];
