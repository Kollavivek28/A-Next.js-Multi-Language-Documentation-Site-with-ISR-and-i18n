import { slugify } from "./slug";

export type TocItem = {
  id: string;
  text: string;
  level: number;
};

const HEADING_REGEX = /^(#{2,4})\s+(.+)$/;

export function getToc(markdown: string): TocItem[] {
  return markdown
    .split("\n")
    .map((line) => {
      const match = line.match(HEADING_REGEX);
      if (!match) {
        return null;
      }
      const level = match[1].length;
      const text = match[2].replace(/#+$/, "").trim();
      return {
        id: slugify(text),
        text,
        level,
      };
    })
    .filter((item): item is TocItem => Boolean(item));
}
