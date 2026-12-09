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
        en: "Early mornings at the gym, five or more days a week. Two years in and still going.",
        ko: "새벽 헬스장에 주 5회 이상 갑니다. 2년째 이어가고 있습니다.",
      },
    },
    {
      key: "walking",
      image: null,
      tone: "#6b8f3a",
      title: { en: "Walking around", ko: "산책" },
      body: {
        en: "A walk every day, and something longer on weekends. Most of the time it turns into window shopping.",
        ko: "매일 산책을 하고, 주말에는 조금 멀리까지 걸어 다닙니다. 대부분은 구경하고 쇼핑하러 돌아다니는 길입니다.",
      },
      stat: { label: { en: "Average steps a day", ko: "하루 평균 걸음 수" }, value: "[00,000]" },
    },
    {
      key: "coffee",
      image: null,
      tone: "#9a6a3f",
      title: { en: "Café hopping", ko: "카페" },
      body: { en: "[A bean you liked, a café you go back to]", ko: "[좋았던 원두, 자주 가는 카페]" },
    },
    {
      key: "languages",
      image: null,
      tone: "#3b6fd8",
      title: { en: "Japanese & Spanish", ko: "일본어 · 스페인어" },
      body: {
        en: "A little every day. Not good at either yet, but the routine holds.",
        ko: "매일 조금씩 공부합니다. 아직 잘하지는 못하지만 꾸준히 이어가고 있습니다.",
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
