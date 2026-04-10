import type { Metadata } from "next";
import PodcastContent from "./PodcastContent";

export const metadata: Metadata = {
  title: "Podcast — Weaving Web 3",
  description:
    "The Weaving Web 3 Podcast — conversations with the founders building the future.",
};

export default function PodcastPage() {
  return <PodcastContent />;
}
