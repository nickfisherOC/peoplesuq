import type { Story } from "./types";

/**
 * People Suq stories — video-first.
 *
 * Stories are almost entirely video. Each carries a short 2–3 sentence summary
 * (the `teaser`) shown under the player, and a `youtubeId` for the published
 * video. Photography is the poster frame.
 *
 * Every story here is real and published (a real `youtubeId`, no placeholder
 * flag), so each is indexable and included in the sitemap. New stories lead
 * the page by date — the newest becomes the featured story (see
 * storiesByNewest below).
 */
export const stories: Story[] = [
  {
    slug: "karen-on-taking-care-of-one-another",
    title: "Karen on time together and taking care of one another",
    kind: "Community",
    date: "2026-12-24",
    teaser:
      "In the final episode of the 11 Days of Christmas Spirit, Kerry sits down with Karen from WINS. She grew up in a big family where Christmas was never about the gifts but about the long dinners and the time together, and after years of family moving away, they're slowly coming back around her. It's been a hard couple of weeks for Karen, but days at the holiday gift room, with volunteers and teams pitching in, remind her what the season is really about: \"It makes me know that Calgarians are here to take care of one another.\" She also shares the heart of WINS, which runs on donated goods and helped 24,000 people last year, with over half its team having come through its own community programs.",
    image: {
      src: "/images/story-karen.jpg",
      alt: "Karen on time together and taking care of one another",
    },
    issues: ["community-second-chances", "poverty-homelessness"],
    format: "watch",
    youtubeId: "P0yvqw6v4mo",
  },
  {
    slug: "danisha-on-giving-back",
    title: "Danisha on giving back at Christmas",
    kind: "Community",
    date: "2026-12-23",
    teaser:
      "Kerry sits down with Danisha, VP of External Relations for WINS. She grew up in poverty, raised by a single mom, without the tree or the presents, and remembers the hampers that would arrive at their door on Christmas Eve from their neighbours and community. Now a mom of two, she's teaching her kids the spirit of giving, from collecting mittens and toques to hang on the trees at Central Memorial Park to letting her daughter pick two toys for herself and two for someone else. At the WINS holiday gift room, she loves that families get to come in and choose what they want and need: \"They just know that mom's coming home with a wrapped present for their child. And that's all that matters.\"",
    image: {
      src: "/images/story-danisha.jpg",
      alt: "Danisha on giving back at Christmas",
    },
    issues: ["poverty-homelessness", "community-second-chances"],
    format: "watch",
    youtubeId: "Y-ZY_vCUlGk",
  },
  {
    slug: "ron-on-making-a-difference",
    title: "Ron on kindness and making a difference",
    kind: "Community",
    date: "2026-12-22",
    teaser:
      "Kerry sits down with Ron from The Extraordinaires, who came out to volunteer at The Mustard Seed and the WINS Flames Alumni toy drop-off. He shares a story from his grandpa's funeral in 2022, when people he had never met stood up to thank his grandparents for quietly putting together Christmas boxes of food and clothing for families in need in Slave Lake, Alberta. When a coach once asked Ron his purpose, he kept it simple: \"I want to make a significant difference in the world.\" His reminder for the season is just as plain: be kind, slow to judge, and do what you can.",
    image: {
      src: "/images/story-ron.jpg",
      alt: "Ron on kindness and making a difference",
    },
    issues: ["community-second-chances", "poverty-homelessness"],
    format: "watch",
    youtubeId: "01CQxP83UTU",
  },
  {
    slug: "eric-on-the-mustard-seed",
    title: "Eric on The Mustard Seed and meeting people where they are",
    kind: "Community",
    date: "2026-12-21",
    teaser:
      "Kerry sits down with Eric, a Community Supervisor at The Mustard Seed in downtown Calgary. He spent nine and a half years as a pastor, then brought his youth group to volunteer and saw needs met and real relationships start, which pulled him to the front lines full time. He grew up around it too, from getting snow boots for Christmas at eight to watching his parents invite people off the street into their home. For Eric, Christmas spirit is about lending a helping hand and meeting people where they're at.",
    image: {
      src: "/images/story-eric.jpg",
      alt: "Eric on The Mustard Seed and meeting people where they are",
    },
    issues: ["poverty-homelessness", "community-second-chances"],
    format: "watch",
    youtubeId: "ubGN7DhRW-o",
  },
  {
    slug: "nik-on-grief-and-hope",
    title: "Nik on grief, hope, and getting through Christmas",
    kind: "Mental Health",
    date: "2026-12-20",
    teaser:
      "Kerry sits down with Nik, who prints the hoodies and t-shirts at SUQ Media and has been part of her family since he was two. Christmas has been hard for him: he grew up in foster care and lost his grandpa, a big Christmas person, to cancer on December 21 when he was seven or eight. Every year Nik and his family bring out his grandpa's nutcrackers and add a new one, often a Calgary Flames one. His message for anyone struggling this season: \"There's always somebody to reach out to no matter what.\"",
    image: {
      src: "/images/story-nik.jpg",
      alt: "Nik on grief, hope, and getting through Christmas",
    },
    issues: ["mental-health"],
    format: "watch",
    youtubeId: "9yJ1UyKfUZw",
  },
  {
    slug: "kerry-on-presence-and-connection",
    title: "Kerry on presence, connection, and Christmas in recovery",
    kind: "Recovery",
    date: "2026-12-19",
    teaser:
      "Approaching 25 years clean and sober, Kerry sits down with Krzysztof to talk about how Christmas used to look for her, from the years she stayed away from family to running herself ragged making sure everyone else was taken care of. These days she's learning to give back without giving herself away, and to sit with whatever comes up, good or bad: \"Feelings are fleeting and they change on a dime.\" For Kerry, Christmas spirit comes down to connection, being present, and bringing people together.",
    image: {
      src: "/images/story-kerry-presence.jpg",
      alt: "Kerry on presence, connection, and Christmas in recovery",
    },
    issues: ["addiction-recovery", "mental-health"],
    format: "watch",
    youtubeId: "KhVQO9qzpZ4",
  },
  {
    slug: "sebastian-on-family-after-loss",
    title: "Sebastian on family, loss, and getting everyone together",
    kind: "Community",
    date: "2026-12-18",
    teaser:
      "Kerry sits down with Sebastian from the People Suq media team to talk about what Christmas spirit means to him. After a lot of loss in his family, he's found that getting everyone together takes real effort, and that effort is what makes the day matter. For Sebastian it comes down to family: \"everybody that can be here is here. That's all that matters.\"",
    image: {
      src: "/images/story-sebastian.jpg",
      alt: "Sebastian on family, loss, and getting everyone together",
    },
    issues: ["community-second-chances"],
    format: "watch",
    youtubeId: "tBCwWzVfXGM",
  },
  {
    slug: "justin-on-getting-closer-to-family",
    title: "Justin on moving away and getting closer to his family",
    kind: "Mental Health",
    date: "2026-12-17",
    teaser:
      "About four years ago Justin moved to Vancouver and spent his first Christmas away from family while starting a job he didn't like, and it took a real toll on him mentally. Being away showed him how much he'd taken time with family for granted, and it made it easier for someone fairly quiet to open up and reach out. For Justin, Christmas spirit comes down to connection and the people around you.",
    image: {
      src: "/images/story-justin.jpg",
      alt: "Justin on moving away and getting closer to his family",
    },
    issues: ["mental-health"],
    format: "watch",
    youtubeId: "YqWQ3NQ4cqM",
  },
  {
    slug: "krzysztof-on-recovery-and-purpose",
    title: "Krzysztof on recovery and finding purpose behind the camera",
    kind: "Recovery",
    date: "2026-12-16",
    teaser:
      "Krzysztof came through his own addiction and now leads the audio, video and digital side of People Suq. In this conversation he talks about recovery, the work of rebuilding a life, and why he puts his energy into telling stories that break stigma and give people hope.",
    image: {
      src: "/images/story-krzysztof.jpg",
      alt: "Krzysztof on recovery and finding purpose behind the camera",
    },
    issues: ["addiction-recovery"],
    format: "watch",
    youtubeId: "3az-cjTN0QY",
  },
  {
    slug: "nick-on-getting-his-life-back",
    title: "Nick on getting sober and getting his life back",
    kind: "Recovery",
    date: "2026-12-16",
    teaser:
      "After roughly a decade of addiction, Nick became homeless and spent a few days at the DI downtown in the middle of winter. That was the turning point. Three years sober now, he sits down with Kerry to talk about the internal work it took, getting his kids back in his life, and feeling part of a family again at work.",
    image: {
      src: "/images/story-nick-fisher-podcast.jpg",
      alt: "Nick on getting sober and getting his life back",
    },
    issues: ["addiction-recovery", "poverty-homelessness"],
    format: "watch",
    youtubeId: "oibM_NP11MU",
  },
  {
    slug: "jason-holt-recovery-at-christmas",
    title: "Jason Holt on staying in recovery through Christmas",
    kind: "Recovery",
    date: "2026-12-14",
    teaser:
      "Christmas can be one of the hardest times of year in recovery. Jason Holt sits down to talk about getting through the holidays sober, what the season brings up for him, and the things that keep him steady when it would be easier to slip.",
    image: {
      src: "/images/story-jason-holt-recovery.jpg",
      alt: "Jason Holt on staying in recovery through Christmas",
    },
    issues: ["addiction-recovery"],
    format: "watch",
    youtubeId: "GCyrmnktoJ4",
  },
  {
    slug: "kerry-on-addiction-and-willpower",
    title: "Can't you just quit? Kerry on addiction and willpower",
    kind: "Recovery",
    date: "2026-01-05",
    teaser:
      "\"Can't you just quit?\" is the question people throw at anyone living with addiction, as if willpower were the only thing in the way. Kerry, who has been clean and sober for 24 years, answers it honestly and explains why quitting is never that simple.",
    image: {
      src: "/images/story-cant-you-just-quit.webp",
      alt: "Can't you just quit? Kerry on addiction and willpower",
    },
    issues: ["addiction-recovery"],
    format: "watch",
    youtubeId: "fGVrhqe3uwQ",
  },
];

export const storiesByNewest = [...stories].sort(
  (a, b) => +new Date(b.date) - +new Date(a.date),
);

export function getStory(slug: string): Story | undefined {
  return stories.find((s) => s.slug === slug);
}
