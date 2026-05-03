import fs from "fs";
import path from "path";
import matter from "gray-matter";

const contentDirectory = path.join(process.cwd(), "content");

export interface BlogPost {
    slug: string;
    title: string;
    description: string;
    date: string;
    tags?: string[];
    type?: "blogs" | "life" | "interviews";
}

export interface WebLogPost extends BlogPost {
    content: string;
    frontmatter: Record<string, unknown>;
}


export function getAllContent(type: "blogs" | "life" | "interviews" = "blogs"): BlogPost[] {
    const dir = path.join(contentDirectory, type);

    if (!fs.existsSync(dir)) {
        return [];
    }

    const fileNames = fs.readdirSync(dir);
    const allData = fileNames.filter(fileName => fileName.endsWith(".mdx") || fileName.endsWith(".md")).map((fileName) => {
        const slug = fileName.replace(/\.mdx?$/, "");
        const fullPath = path.join(dir, fileName);
        const fileContents = fs.readFileSync(fullPath, "utf8");
        const { data } = matter(fileContents);

        return {
            slug,
            title: data.title || slug,
            description: data.description || "",
            date: data.date || new Date().toISOString(),
            tags: data.tags || [],
            type: type
        };
    });

    // Sort posts by date
    return allData.sort((a, b) => {
        if (a.date < b.date) {
            return 1;
        } else {
            return -1;
        }
    });
}

// Keep backward compatibility
export function getAllBlogs(): BlogPost[] {
    return getAllContent("blogs");
}

export function getContentBySlug(slug: string, type: "blogs" | "life" | "interviews" = "blogs") {
    const dir = path.join(contentDirectory, type);
    const fullPath = path.join(dir, `${slug}.mdx`);
    const fullPathMd = path.join(dir, `${slug}.md`);

    let filePathToUse = fullPath;
    if (!fs.existsSync(fullPath)) {
        if (fs.existsSync(fullPathMd)) {
            filePathToUse = fullPathMd;
        } else {
            return null;
        }
    }

    const fileContents = fs.readFileSync(filePathToUse, "utf8");
    const { data, content } = matter(fileContents);

    return {
        slug,
        frontmatter: data,
        content,
    };
}

export function getBlogBySlug(slug: string) {
    return getContentBySlug(slug, "blogs");
}
