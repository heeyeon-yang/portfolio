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
        en: "I usually go to the gym early in the morning. A workout is how most of my days start.",
        ko: "주로 새벽에 헬스장에 갑니다. 운동으로 하루를 시작하는 날이 많습니다.",
      },
    },
    {
      key: "walking",
      image: null,
      tone: "#6b8f3a",
      title: { en: "Walking around", ko: "산책" },
      body: {
        en: "I like walking without a set destination. It usually ends up as window shopping.",
        ko: "정해 둔 곳 없이 걷는 걸 좋아합니다. 걷다 보면 대부분 가게 구경으로 이어집니다.",
      },
      stat: { label: { en: "Average steps a day", ko: "하루 평균 걸음 수" }, value: "[00,000]" },
    },
    {
      key: "coffee",
      image: null,
      tone: "#9a6a3f",
      title: { en: "Café hopping", ko: "카페" },
      body: { en: "I like finding new cafés and trying their coffee.", ko: "새로운 카페를 찾아가 커피를 마셔 보는 걸 좋아합니다." },
    },
    {
      key: "languages",
      image: null,
      tone: "#3b6fd8",
      title: { en: "Japanese & Spanish", ko: "일본어 · 스페인어" },
      body: {
        en: "Learning a little of each for fun. Still a beginner in both.",
        ko: "재미로 조금씩 배우고 있습니다. 둘 다 아직 초급입니다.",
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
