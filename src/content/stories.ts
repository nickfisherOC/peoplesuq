import type { Story } from "./types";

/**
 * People Suq stories — video-first.
 *
 * Stories are almost entirely video. Each carries a short 2–3 sentence summary
 * (the `teaser`) shown under the player, and a `youtubeId` once the video is
 * published (empty until then → the player shows a "video coming soon" state).
 * Photography is the poster frame. Replace summaries/videos with real content
 * as it's produced.
 *
 * The first story is real and published (a real `youtubeId`, no placeholder
 * flag), so it is indexable and included in the sitemap. The rest are
 * demo/scaffold stories, marked `isPlaceholder: true`: they stay live and
 * crawlable but carry a `noindex` and are kept out of the sitemap (see
 * sitemap.ts and stories/[slug]/page.tsx) until replaced with real, published
 * stories. Clear the flag and add the video once a story is real.
 */
export const stories: Story[] = [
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
    youtubeId: "esOu6eG_PhY",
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
    youtubeId: "w3QmghSiWDY",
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
    youtubeId: "Va8LhM6dVdw",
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
  {
    slug: "placeholder-community-profile",
    title: "The people behind the kitchen",
    kind: "Community",
    date: "2025-12-22",
    teaser:
      "Behind every hot meal is a crew who show up before dawn and stay long after the plates are cleared. We spend time with the volunteers keeping a community kitchen running and feeding neighbours with dignity.",
    image: { src: "/images/kitchen-1.jpg", alt: "Volunteers behind a community kitchen" },
    issues: ["food-insecurity", "community-second-chances"],
    format: "watch",
    isPlaceholder: true,
  },
  {
    slug: "placeholder-second-chance",
    title: "Starting over, out loud",
    kind: "Second Chances",
    date: "2025-12-10",
    teaser:
      "What does it look like to rebuild your life in the open, with no hiding and no shame? One person shares their fresh start after a hard chapter, and why saying it out loud made all the difference.",
    image: { src: "/images/person-story-1.jpg", alt: "Portrait accompanying a second-chance story" },
    issues: ["community-second-chances"],
    format: "watch",
    isPlaceholder: true,
  },
  {
    slug: "placeholder-mental-health-interview",
    title: "What helped, in their words",
    kind: "Interview",
    date: "2025-11-28",
    teaser:
      "No clichés, no textbook answers. Just an honest account of living with anxiety and what actually helped. A short, straight-talking conversation about finding support that works.",
    image: { src: "/images/person-story-5.jpg", alt: "Portrait accompanying a mental-health interview" },
    issues: ["mental-health", "treatment-support"],
    format: "watch",
    isPlaceholder: true,
  },
  {
    slug: "placeholder-housing-story",
    title: "A room of one's own",
    kind: "Community",
    date: "2025-11-14",
    teaser:
      "Stable housing changes everything, but the path there is rarely simple. We follow one journey from the street to a place to call home, and the moment a key finally turned in the lock.",
    image: { src: "/images/homeless-2.jpg", alt: "A path from the street to stable housing" },
    issues: ["poverty-homelessness", "treatment-support"],
    format: "watch",
    isPlaceholder: true,
  },
  {
    slug: "placeholder-org-spotlight",
    title: "The organization doing the quiet work",
    kind: "Organization",
    date: "2025-10-30",
    teaser:
      "Some of the most important community work happens without applause. We spotlight an organization quietly changing lives every day, and the people making it happen.",
    image: { src: "/images/community-2.jpg", alt: "An organization doing the quiet work in the community" },
    issues: ["treatment-support", "community-second-chances"],
    format: "watch",
    isPlaceholder: true,
  },
];

export const storiesByNewest = [...stories].sort(
  (a, b) => +new Date(b.date) - +new Date(a.date),
);

export function getStory(slug: string): Story | undefined {
  return stories.find((s) => s.slug === slug);
}
