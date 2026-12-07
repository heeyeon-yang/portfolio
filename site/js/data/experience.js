
const EXPERIENCE = [
  {
    featured: true,
    roleFirst: true,
    role: { en: "kt cloud Cloud Infrastructure Program", ko: "kt cloud 클라우드 인프라 과정" },
    org: "kt cloud TECH UP",
    period: { en: "2026.08 – Present", ko: "2026.08 – 진행 중" },
    desc: { en: "Team projects and a hackathon", ko: "팀 프로젝트 및 해커톤 수행" },
    // Project ids link to project.html and take their titles from projects.js,
    // so renamed projects update here automatically. Use { title } for a project
    // that has no page yet.
    projects: [
      "ha-failover",
      "hackathon-monitoring",
      { title: { en: "Hybrid Cloud Infrastructure for Privacy-Preserving Analytics", ko: "하이브리드 클라우드 기반 개인정보 보호 분석 인프라 구축" } },
    ],
  },
  {
    featured: true,
    roleFirst: true,
    role: { en: "EFUB Team Lead", ko: "EFUB 팀 리드" },
    org: { en: "Ewha Womans University Web Development Club", ko: "이화여자대학교 웹 개발 동아리" },
    period: "2024.03 – 2025.12",
    desc: {
      en: "Acted as the link between designers and developers across three concurrent projects of 8 to 9 members each, and wrote the shared handoff guide for terms and specifications. Reviewed designs for feasibility before development so issues were caught early.",
      ko: "팀별 8~9명 규모로 동시에 진행된 프로젝트 3개에서 디자이너와 개발자 사이의 소통을 맡아, 용어와 명세를 통일한 공용 핸드오프 가이드를 작성했습니다. 개발 전에 디자인의 구현 가능성을 검토해 문제를 초기에 바로잡았습니다.",
    },
  },
  {
    featured: false,
    roleFirst: true,
    role: { en: "Undergraduate Research Assistant", ko: "학부연구생" },
    org: "UX Design & Research Lab",
    period: "2024.07",
    desc: {
      en: "Worked on a government-funded healthcare data platform project. Narrowed more than 50 proposed features down to 6 core user scenarios that wearable data could support.",
      ko: "정부 지원 헬스케어 데이터 플랫폼 과제에 참여했습니다. 제안된 기능 50여 개를 웨어러블 데이터로 구현 가능한 핵심 사용자 시나리오 6개로 정리했습니다.",
    },
  },
];

const EDUCATION = [
  {
    org: { en: "Ewha Womans University", ko: "이화여자대학교" },
    role: {
      en: "B.S. in Content Convergence, B.E. in Software (Double Major)",
      ko: "융합콘텐츠학사, 소프트웨어공학사 (복수전공)",
    },
    desc: { en: "GPA 4.15 / 4.5", ko: "학점 4.15 / 4.5" },
    period: "2022.03 – 2026.02",
  },
];

const SKILLS = [
  { label: { en: "Cloud", ko: "클라우드" }, items: ["AWS", "EC2", "S3", "VPC", "IAM", "RDS", "EKS", "Lambda", "CloudWatch"] },
  { label: { en: "IaC & CI/CD", ko: "IaC & CI/CD" }, items: ["Terraform", "GitHub Actions", "ArgoCD"] },
  { label: { en: "Container", ko: "컨테이너" }, items: ["Docker", "Kubernetes"] },
  { label: { en: "Language", ko: "언어" }, items: ["Python", "Bash", "SQL"] },
];

const CERTS = [
  {
    name: "AWS Certified Solutions Architect – Associate",
    issuer: "Amazon Web Services (AWS)",
    date: "2026.10",
    icon: "assets/icons/stack/aws.svg",
  },
  {
    name: { en: "Engineer Information Processing", ko: "정보처리기사" },
    issuer: { en: "HRD Korea", ko: "한국산업인력공단" },
    date: "2026.06",
    icon: "assets/icons/certs/hrdk.svg",
  },
];
