// About page content. Edit copy here; js/pages/about.js renders it.
// Every text field is { en, ko }. A string wrapped in [brackets] renders as a gray placeholder.

const ABOUT = {
  // Intro: one entry per paragraph. DRAFT from Jade's notes; rewrite freely.
  intro: [
    {
      en: "While studying UX design, I became more interested in the structure a screen runs on than in designing the screen itself, so I started studying infrastructure. The convenience users feel can also be solved with technology, and since I like finding the cause of a problem in the structure, solving things with technology felt like a better fit for me than design. I studied for certifications and built personal projects, and I'm now designing and running infrastructure as part of a team in the kt cloud Cloud Infrastructure Program.",
      ko: "UX 디자인을 전공하던 중, 화면을 설계하는 일보다 그 화면이 어떤 구조 위에서 돌아가는지에 더 관심이 생겨 인프라 공부를 시작했습니다. 사용자가 느끼는 편의성은 기술로도 해결할 수 있고, 문제의 원인을 구조에서 찾는 걸 좋아하는 저에게는 디자인보다 기술로 해결하는 일이 더 잘 맞는다고 생각했습니다. 자격증을 취득하며 개인 프로젝트로 공부했고, 지금은 kt cloud 클라우드 인프라 과정에서 팀 단위로 인프라를 설계하고 운영하고 있습니다.",
    },
    {
      en: "I use AI for writing and reviewing code in projects, and for repetitive tasks day to day. I try different tools and approaches in each project to find a better way of working. To use AI well, I think you have to be able to check whether its output is correct and efficient. So I verify AI output against the official documentation before using it, and I keep studying fundamentals like networking and operating systems.",
      ko: "프로젝트에서는 코드 작성과 리뷰에, 일상에서는 반복되는 일을 처리하는 데 AI를 활용합니다. 프로젝트마다 다른 도구와 방법을 써 보며 더 나은 방식을 찾고 있습니다. AI를 잘 쓰려면 그 결과가 맞는지, 효율적인지 검증할 수 있어야 한다고 생각합니다. 그래서 AI가 만든 결과는 공식 문서로 확인한 뒤에 쓰고, 네트워크와 운영체제 같은 기본기 공부도 이어가고 있습니다.",
    },
    {
      en: "I like making plans and keeping routines. At the same time, I'm learning to enjoy the unexpected so I don't get too tied to the plan.",
      ko: "계획을 세우고 루틴을 지키는 것을 좋아합니다. 다만 계획에 너무 얽매이지 않도록, 예상하지 못한 변화도 즐기는 법을 배우고 있습니다.",
    },
  ],

  // Hobby cards. `image`: cover image path, 16:10 (e.g. 1600x1000), fills the card. Until then `tone` colors a gradient.
  hobbiesTitle: { en: "Beyond the code", ko: "취미" },
  hobbies: [
    {
      key: "gym",
      image: "/assets/hobbies/gym.jpg",
      tone: "#0ab68b",
      title: { en: "Gym", ko: "운동" },
      body: {
        en: "I started working out in the mornings about two years ago. Starting the day with exercise makes the morning feel longer and fresher.",
        ko: "아침 운동을 시작한 지 2년 정도 되었습니다. 하루를 운동으로 시작하면 아침을 길고 상쾌하게 쓸 수 있어서 좋습니다.",
      },
    },
    {
      key: "walking",
      image: null,
      tone: "#6b8f3a",
      title: { en: "Walking around", ko: "산책" },
      body: {
        en: "I really enjoy short walks. On weekends I head downtown with friends to shop or try new cafés and restaurants.",
        ko: "짧은 산책을 정말 좋아합니다. 주말에는 친구와 시내에 나가 쇼핑을 하거나 새로운 카페와 식당에 가는 걸 좋아합니다.",
      },
      stat: { label: { en: "Average steps a day", ko: "하루 평균 걸음 수" }, value: "[00,000]" },
    },
    {
      key: "coffee",
      image: null,
      tone: "#9a6a3f",
      title: { en: "Café hopping", ko: "카페" },
      body: { en: "I love coffee, so I try all kinds of beans. I often go to espresso bars.", ko: "커피를 정말 좋아해서 다양한 원두를 시도해 봅니다. 에스프레소 바에도 자주 갑니다." },
    },
    {
      key: "languages",
      image: null,
      tone: "#3b6fd8",
      title: { en: "Japanese & Spanish", ko: "일본어 · 스페인어" },
      body: {
        en: "Studying a set amount every day feels rewarding. Lately I've realized how much speaking matters, so I try to say sentences out loud as often as I can.",
        ko: "매일 정해진 만큼 언어를 공부하는 일이 보람 있습니다. 최근에는 회화의 중요성을 느껴, 문장을 자주 소리 내어 말해 보려고 합니다.",
      },
    },
    {
      key: "books",
      image: null,
      tone: "#e66386",
      title: { en: "Reading", ko: "독서" },
      body: { en: "A few I keep coming back to.", ko: "자꾸 다시 꺼내 보게 되는 책 몇 권." },
      list: [
        { en: "[Book title]", ko: "[책 제목]" },
        { en: "[Book title]", ko: "[책 제목]" },
        { en: "[Book title]", ko: "[책 제목]" },
      ],
    },
  ],

  writingTitle: { en: "Writing", ko: "기록" },
};

// Writing. Each post has one tag key from POST_TAGS. Filtering is not wired yet.
// Example entry:
// { slug: "cloudfront-cache", tag: "troubleshooting", date: "2026-12-10",
//   title: { en: "...", ko: "..." }, url: "posts/cloudfront-cache.html" }
const POST_TAGS = {
  notes: { en: "Notes", ko: "기술 노트" },
  troubleshooting: { en: "Troubleshooting", ko: "트러블슈팅" },
  retro: { en: "Project retrospective", ko: "프로젝트 회고" },
};

const POSTS = [];
