import rss from "@astrojs/rss";
import { getCollection } from "astro:content";
import { SITE } from "../data/site";

export async function GET(context: { site: URL }) {
  const notes = await getCollection("notes");
  return rss({
    title: `${SITE.name} — Architecture & Field Notes`,
    description: SITE.tagline,
    site: context.site,
    items: notes.map((note) => ({
      title: note.data.title,
      pubDate: note.data.date,
      description: note.data.summary,
      link: `/notes/${note.id.replace(/\.md$/, "")}/`,
    })),
  });
}
