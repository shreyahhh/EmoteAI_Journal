import { createFileRoute } from "@tanstack/react-router";

import { EmoteLanding } from "@/components/emote/EmoteLanding";
import { SKY } from "@/components/emote/SkyBackdrop";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Emote: the AI journal that helps you understand who you are" },
      {
        name: "description",
        content:
          "Emote reads between your lines, finds your patterns, and shows you who you are, one star at a time.",
      },
      { property: "og:title", content: "Emote: write the day down, watch yourself come into focus" },
      {
        property: "og:description",
        content: "An AI journal that reads your entries, finds your patterns and helps you understand who you are.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preload", as: "image", href: SKY.mobile, type: "image/webp", media: "(max-width: 767px)", fetchPriority: "high" },
      { rel: "preload", as: "image", href: SKY.desktop, type: "image/webp", media: "(min-width: 768px)", fetchPriority: "high" },
    ],
  }),
  component: EmoteLanding,
});
