
import ClientDither from "@/components/Dither/ClientDither";
import { ArrowLeftIcon, GithubIcon, LinkedinIcon } from "@/components/icons";
import Footer from "@/components/sections/footer";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import ImageModal from "@/components/ui/image-modal";
import userData from "@/config/userData";
import { getContentBySlug, getAllContent } from "@/lib/blog";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import Link from "next/link";
import { notFound } from "next/navigation";
import React from "react";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";

// MDX Components
const components = {
    h1: ({ children }: { children: React.ReactNode }) => (
        <h1 className="text-3xl font-bold tracking-tight mb-6 mt-8 text-foreground">
            {children}
        </h1>
    ),
    h2: ({ children }: { children: React.ReactNode }) => (
        <h2 className="text-2xl font-semibold mb-4 mt-8 text-foreground/90">
            {children}
        </h2>
    ),
    h3: ({ children }: { children: React.ReactNode }) => (
        <h3 className="text-xl font-medium tracking-tight mb-3 mt-6 text-foreground/80">
            {children}
        </h3>
    ),
    p: ({ children }: { children: React.ReactNode }) => {
        const hasBlockElements = React.Children.toArray(children).some(
            (child) => React.isValidElement(child) && child.type === "div"
        );

        if (hasBlockElements) {
            return (
                <div className="text-muted-foreground mb-4 leading-relaxed">
                    {children}
                </div>
            );
        }

        return (
            <p className="text-muted-foreground mb-4 leading-relaxed">
                {children}
            </p>
        );
    },
    ul: ({ children }: { children: React.ReactNode }) => (
        <ul className="list-disc list-inside mb-4 text-muted-foreground space-y-2">
            {children}
        </ul>
    ),
    ol: ({ children }: { children: React.ReactNode }) => (
        <ol className="list-decimal list-inside mb-4 text-muted-foreground space-y-2">
            {children}
        </ol>
    ),
    li: ({ children }: { children: React.ReactNode }) => (
        <li className="text-muted-foreground">{children}</li>
    ),
    strong: ({ children }: { children: React.ReactNode }) => (
        <strong className="font-semibold text-foreground/90">{children}</strong>
    ),
    blockquote: ({ children }: { children: React.ReactNode }) => (
        <blockquote className="border-l-4 border-primary/20 pl-4 italic my-4 text-muted-foreground">
            {children}
        </blockquote>
    ),
    img: ({ src, alt }: { src?: string; alt?: string }) => {
        return (
            <div className="my-8">
                <ImageModal
                    src={src ?? ""}
                    alt={alt ?? ""}
                />
                {alt && <p className="text-center text-sm text-muted-foreground mt-2">{alt}</p>}
            </div>
        );
    },
    code: ({ children }: { children: React.ReactNode }) => (
        <code className="bg-muted px-1.5 py-0.5 rounded text-sm font-mono text-foreground/80 bg-muted/50 border border-border/50">
            {children}
        </code>
    ),
    pre: ({ children }: { children: React.ReactNode }) => (
        <pre className="overflow-x-auto p-4 rounded-lg bg-muted/30 border border-border/50 text-sm font-mono mb-4">
            {children}
        </pre>
    ),
    hr: () => <hr className="my-8 border-t border-dashed border-border" />,
};

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
    const posts = getAllContent("interviews");
    return posts.map((post) => ({
        slug: post.slug,
    }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
    const { slug } = await params;
    const post = getContentBySlug(slug, "interviews");

    if (!post) {
        return {
            title: "Interview Not Found",
        };
    }

    return {
        title: `${post.frontmatter.title} | Interview Experience`,
        description: post.frontmatter.description,
    };
}

export default async function InterviewPostPage({ params }: { params: Params }) {
    const { slug } = await params;
    const postData = getContentBySlug(slug, "interviews");

    if (!postData) {
        notFound();
    }

    const { frontmatter, content } = postData;
    const { github, linkedin } = userData.personalInfo;

    return (
        <div className="min-h-screen relative flex flex-col">
            <ClientDither />
            <div className="flex-1 w-full max-w-3xl mx-auto py-8 md:py-16 px-4 relative z-10">

                {/* Navigation & Actions */}
                <div className="flex justify-between items-center mb-8 pb-8 border-b border-dashed border-border">
                    <Button size="icon" variant="outline" asChild className="rounded-full">
                        <Link
                            href="/?tab=interviews"
                            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
                        >
                            <ArrowLeftIcon className="w-4 h-4" />
                        </Link>
                    </Button>

                    <div className="flex items-center gap-1">
                        <Button variant="ghost" size="icon" asChild className="rounded-full">
                            <Link target="_blank" href={github}>
                                <GithubIcon className="size-5" />
                            </Link>
                        </Button>
                        <Button variant="ghost" size="icon" asChild className="rounded-full">
                            <Link target="_blank" href={linkedin}>
                                <LinkedinIcon className="size-5" />
                            </Link>
                        </Button>
                        <ThemeToggle />
                    </div>
                </div>

                {/* Interview Header */}
                <div className="space-y-4 mb-8">
                    <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
                        {frontmatter.title as string}
                    </h1>
                    <div className="flex flex-wrap gap-4 text-sm text-muted-foreground items-center">
                        <time dateTime={frontmatter.date as string}>
                            {new Date(frontmatter.date as string).toLocaleDateString(undefined, {
                                year: 'numeric',
                                month: 'long',
                                day: 'numeric'
                            })}
                        </time>
                        {frontmatter.tags && (
                            <div className="flex gap-2">
                                <span>•</span>
                                {(frontmatter.tags as string[]).map(tag => (
                                    <span key={tag} className="text-primary/80">#{tag}</span>
                                ))}
                            </div>
                        )}
                    </div>
                    <p className="text-lg text-muted-foreground/80 leading-relaxed border-l-2 border-primary/20 pl-4">
                        {frontmatter.description as string}
                    </p>
                </div>

                {/* Content */}
                <div className="prose prose-zinc dark:prose-invert max-w-none prose-headings:font-semibold prose-a:text-primary hover:prose-a:underline prose-code:text-primary">
                    <MDXRemote
                        source={content}
                        components={components}
                        options={{
                            mdxOptions: {
                                remarkPlugins: [remarkGfm],
                                rehypePlugins: [rehypeHighlight]
                            }
                        }}
                    />
                </div>

                {/* Footer Navigation */}
                <div className="mt-16 pt-8 border-t border-dashed border-border flex justify-between">
                    <Button variant="link" asChild className="pl-0 text-muted-foreground hover:text-foreground">
                        <Link href="/?tab=interviews">← Back to all interviews</Link>
                    </Button>
                </div>

            </div>
            <Footer graph={false} />
        </div>
    );
}
