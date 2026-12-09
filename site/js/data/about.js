// About page content. Edit copy here; js/pages/about.js renders it.
// Every text field is { en, ko }. A string wrapped in [brackets] renders as a gray placeholder.

const ABOUT = {
  // Intro: one entry per paragraph. DRAFT from Jade's notes; rewrite freely.
  intro: [
    { en: "Introduction coming soon.", ko: "소개 글을 준비하고 있습니다." },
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
