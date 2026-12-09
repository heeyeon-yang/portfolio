// About page content. Edit copy here; js/pages/about.js renders it.
// Every text field is { en, ko }. A string wrapped in [brackets] renders as a gray placeholder.

const ABOUT = {
  // Intro: one entry per paragraph. DRAFT from Jade's notes; rewrite freely.
  intro: [
    {
      en: "While majoring in UX design, I became more interested in the systems a screen runs on than in designing the screen itself, and I started studying infrastructure. How easy a service feels to use depends on the technology behind it as well as the design. I like tracing a problem back to its cause in the system, so working on the technology side suited me better than design. I earned certifications and studied through personal projects, and I'm now in kt cloud's cloud infrastructure program to gain experience designing infrastructure as part of a team.",
      ko: "UX 디자인을 전공하던 중, 화면을 설계하는 일보다 그 화면이 어떤 구조 위에서 돌아가는지에 더 관심이 생겨 인프라 공부를 시작했습니다. 사용자가 느끼는 편의성은 기술로도 해결할 수 있고, 문제의 원인을 구조에서 찾는 걸 좋아하는 저에게는 디자인보다 기술로 해결하는 일이 더 잘 맞는다고 생각했습니다. 자격증을 취득하며 개인 프로젝트로 공부했고, 지금은 팀 단위로 인프라를 설계하는 경험을 쌓기 위해 KT Cloud 교육과정에 참여하고 있습니다.",
    },
    {
      en: "I use AI to write and review code in my projects, and to handle repetitive tasks day to day. In each project I try different tools and methods to find a better way of working. I believe using AI well means being able to check whether its output is correct and efficient. So I check what AI produces against the official documentation before I use it, and I keep studying fundamentals such as networking and operating systems.",
      ko: "프로젝트에서는 코드 작성과 리뷰에, 일상에서는 반복되는 일을 처리하는 데 AI를 활용합니다. 프로젝트마다 다른 도구와 방법을 써 보며 더 나은 방식을 찾고 있습니다. AI를 잘 쓰려면 그 결과가 맞는지, 효율적인지 검증할 수 있어야 한다고 생각합니다. 그래서 AI가 만든 결과는 공식 문서로 확인한 뒤에 쓰고, 네트워크와 운영체제 같은 기본기 공부도 이어가고 있습니다.",
    },
    {
      en: "I like making plans and sticking to routines. At the same time, I'm learning not to hold on to a plan too tightly and to enjoy the unexpected.",
      ko: "계획을 세우고 루틴을 지키는 것을 좋아합니다. 다만 계획에 너무 얽매이지 않도록, 예상하지 못한 변화도 즐기는 법을 배우고 있습니다.",
    },
  ],

  // Hobby cards. `image`: one cover, or `images`: up to ~3 covers that cycle on click. 16:10 (1200x750), fills the card.
// Without an image, `tone` colors a gradient.
  hobbiesTitle: { en: "Hobbies", ko: "취미" },
  hobbies: [
    {
      key: "gym",
      image: "assets/hobbies/gym.jpg",
      tone: "#0ab68b",
      title: { en: "Gym", ko: "운동" },
      body: {
        en: "I've been working out in the morning for about two years. Exercising first thing gives me a longer morning, so I've kept it up.",
        ko: "아침 운동을 한 지 2년 정도 되었습니다. 운동을 먼저 하고 나면 오전을 길게 쓸 수 있어서 꾸준히 이어가고 있습니다.",
      },
    },
    {
      key: "travel",
      images: ["assets/hobbies/travel-2.jpg", "assets/hobbies/travel-1.jpg"],
      tone: "#3f7fb5",
      title: { en: "Travel", ko: "여행" },
      body: {
        en: "I love traveling to new places. Rather than the famous sights, I prefer walking around local neighborhoods and taking in the atmosphere.",
        ko: "새로운 곳으로 여행 가는 걸 좋아합니다. 유명한 관광지보다는 동네 골목을 걸어 다니며 분위기를 느끼는 걸 더 좋아합니다.",
      },
    },
    {
      key: "coffee",
      images: ["assets/hobbies/brunch-1.jpg", "assets/hobbies/brunch-2.jpg", "assets/hobbies/brunch-3.jpg"],
      tone: "#9a6a3f",
      title: { en: "Coffee & brunch", ko: "카페" },
      body: {
        en: "I really like coffee, so I try different beans and often go to espresso bars. On weekends I like finding new cafés with friends and going out for brunch.",
        ko: "커피를 정말 좋아해서 다양한 원두를 시도해 보고, 에스프레소 바에도 자주 갑니다. 주말에는 종종 친구와 새로운 카페를 찾아다니며 브런치 투어를 합니다.",
      },
    },
    {
      key: "languages",
      image: "assets/hobbies/languages-1.jpg",
      tone: "#3b6fd8",
      title: { en: "Japanese & Spanish", ko: "일본어 · 스페인어" },
      body: {
        en: "I study a set amount every day, and keeping that up feels rewarding. Lately I've come to see how much speaking matters, so I try to say sentences out loud as often as I can.",
        ko: "매일 정해진 만큼 언어를 공부하는 일이 보람 있습니다. 최근에는 회화의 중요성을 느껴, 문장을 자주 소리 내어 말해 보려고 합니다.",
      },
    },
    {
      key: "books",
      images: ["assets/hobbies/books-1.jpg", "assets/hobbies/books-2.jpg"],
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
