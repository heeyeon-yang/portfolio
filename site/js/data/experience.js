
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
      "hybrid-privacy",
    ],
  },
  {
    featured: true,
    roleFirst: true,
    role: { en: "Executive Member, EFUB Web Development Club", ko: "웹 개발 동아리 EFUB 임원" },
    org: { en: "Ewha Womans University", ko: "이화여자대학교" },
    period: "2024.03 – 2025.12",
    desc: {
      en: "EFUB is a university club where frontend, backend, and UX/UI members build web services together. I was a member in my first year and an executive in my second, when I managed projects for three teams and ran the design track seminars.",
      ko: "EFUB은 프론트엔드, 백엔드, UX/UI 파트가 협업해 웹 서비스를 개발하는 동아리입니다.\n1년 차에는 부원으로, 2년 차에는 임원으로 활동하며 3개 팀의 프로젝트 관리와 디자인 파트 세미나를 맡았습니다.",
    },
    // Home page shows summary instead of desc.
    summary: {
      en: "EFUB is a university club where frontend, backend, and UX/UI members build web services together. As an executive overseeing three teams' projects, I set up a feasibility review with the development leads at the wireframe stage. Design changes per team fell from 5–8 in the previous cohort to one or fewer.",
      ko: "EFUB은 프론트엔드, 백엔드, UX/UI 파트가 협업해 웹 서비스를 개발하는 동아리입니다. 임원으로 3개 팀의 프로젝트를 관리하며, 와이어프레임 단계에서 개발 리드와 구현 가능 여부를 먼저 검토하는 자리를 만들었습니다. 그 결과 팀당 디자인 수정이 이전 기수 5~8건에서 1건 이하로 줄었습니다.",
    },
    sections: [
      {
        label: { en: "Problem", ko: "문제" },
        text: {
          en: "When I was a member of the design track, feasibility was checked only after development had started, so I had to keep revising designs throughout development.",
          ko: "디자인 파트 부원으로 활동할 당시에는 구현 가능 여부를 개발이 시작된 뒤에야 확인해서, 개발 기간 내내 디자인 수정을 거듭해야 했습니다.",
        },
      },
      {
        label: { en: "Solution", ko: "해결" },
        text: {
          en: "Based on that experience, as an executive I set up a review with the development leads to check feasibility as soon as wireframes were ready. During development, I had change requests logged on a Notion board with a priority, and requests made after the deadline were moved to the next sprint.",
          ko: "이 경험을 토대로, 임원으로 활동하는 동안 와이어프레임이 나오면 개발 리드와 구현 가능 여부를 먼저 검토하는 자리를 만들었습니다. 개발 중 수정 요청은 우선순위와 함께 노션 보드에 남기게 했고, 마감일 이후의 요청은 다음 스프린트로 넘기도록 했습니다.",
        },
      },
      {
        label: { en: "Result", ko: "결과" },
        text: {
          en: "Design changes per team fell from 5–8 in the previous cohort to one or fewer.",
          ko: "팀당 디자인 수정이 이전 기수 5~8건에서 1건 이하로 줄었습니다.",
        },
      },
      {
        label: { en: "Seminar", ko: "세미나" },
        // aside: shown apart from the problem → fix → result flow.
        aside: true,
        text: {
          en: "Since most members were working with developers for the first time, the design track seminars covered writing screen specs, usability testing, and communicating with developers. The year-end review included feedback that \"the collaboration went smoothly even though it was our first time working with developers.\"",
          ko: "부원 대부분이 개발자와 처음 협업하는 만큼, 디자인 파트 세미나에는 화면 명세 작성, 사용성 테스트, 개발자와의 소통 방법을 포함했습니다. 연말 활동 평가에서는 \"개발자와 처음 하는 협업임에도 수월하게 진행할 수 있었다\"라는 피드백을 받았습니다.",
        },
      },
    ],
  },
  {
    featured: false,
    roleFirst: true,
    role: { en: "Undergraduate Research Assistant", ko: "학부연구생" },
    org: "UX Design & Research Lab",
    period: "2024.07",
    desc: {
      en: "As an undergraduate researcher on \"Development and Application of Big Data-Based Personalized Adequate Intake Assessment Technology\" (a national R&D project funded by the Ministry of Food and Drug Safety), I worked on feature definition and user experience design. I organized ideas involving smartwatches, phones, and AI into features, and defined service requirements through personas and user scenarios. I then created the design system and wireframes.",
      ko: "빅데이터 기반 개인 맞춤 적정 섭취 평가 기술 개발·적용(식품의약품안전처 국가 R&D 과제)에 학부연구생으로 참여해 기능 정의와 사용자 경험 설계를 맡았습니다. 스마트워치, 휴대폰과 AI를 활용하는 아이디어를 기능 단위로 정리하고, 페르소나와 사용자 시나리오로 서비스 요구사항을 구체화했습니다. 이후 디자인 시스템과 와이어프레임을 설계했습니다.",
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
    desc: { en: "GPA 4.15 / 4.5 (Major 4.3)", ko: "학점 4.15 / 4.5 (전공 4.3)" },
    period: "2022.03 – 2026.02",
  },
];

const SKILLS = [
  { label: { en: "AWS", ko: "AWS" }, items: ["EC2", "VPC", "ALB", "Route 53", "EKS", "Lambda", "S3", "RDS", "DynamoDB", "Kinesis", "CloudFront"] },
  { label: { en: "Containers", ko: "Containers" }, items: ["Docker", "Kubernetes"] },
  { label: { en: "DevOps", ko: "DevOps" }, items: ["Terraform", "GitHub Actions", "Jenkins", "Argo CD"] },
  { label: { en: "Monitoring", ko: "Monitoring" }, items: ["Prometheus", "Grafana", "CloudWatch"] },
  { label: { en: "OS & DB", ko: "OS & DB" }, items: ["Linux", "MySQL"] },
  { label: { en: "Languages", ko: "Languages" }, items: ["Python", "Bash", "SQL"] },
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
