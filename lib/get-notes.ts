import fs from "fs";
import path from "path";
import matter from "gray-matter";

const postsDirectory = path.join(process.cwd(), "app", "notes", "posts");

export function getAllPostsData(): {
  slug: string;
  metadata: {
    title?: string;
    publishedAt?: string;
    summary?: string;
    image?: string;
  };
  content: string;
}[] {
  const fileNames = fs.readdirSync(postsDirectory);

  const allPostsData: {
    slug: string;
    metadata: {
      title?: string;
      publishedAt?: string;
      summary?: string;
      image?: string;
    };
    content: string;
  }[] = fileNames.map((fileName) => {
    const slug = fileName.replace(/\.mdx$/, "");
    const fullPath = path.join(postsDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, "utf8");
    const { data: metadata, content } = matter(fileContents);

    return {
      slug,
      metadata,
      content,
    };
  });

  return allPostsData;
}

export function getPostData(slug: string) {
  const fullPath = path.join(postsDirectory, `${slug}.mdx`);
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data: metadata, content } = matter(fileContents);
  return { metadata, content };
}

export function getNoteSlugs(): string[] {
  return fs
    .readdirSync(postsDirectory)
    .filter((fileName) => fileName.endsWith(".mdx"))
    .map((fileName) => fileName.replace(/\.mdx$/, ""));
}

export function noteExists(slug: string): boolean {
  return getNoteSlugs().includes(slug);
}

// Dates in frontmatter are plain YYYY-MM-DD; format them in UTC so the server
// and every visitor see the same day.
export function formatNoteDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}
