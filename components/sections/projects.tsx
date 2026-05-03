"use client";

import userData from "@/config/userData";
import { useRouter, useSearchParams } from "next/navigation";
import { useCallback } from "react";
import ProjectCard from "../ui/project-card";
import { Tabs, TabsList, TabsPanel, TabsTab } from "../ui/tabs";

import { BlogPost } from "@/lib/blog";
import Link from "next/link";

const TAB_VALUES = ["projects", "blog", "life", "interviews"] as const;
type TabValue = (typeof TAB_VALUES)[number];

function isValidTab(tab: string | null): tab is TabValue {
  return tab !== null && TAB_VALUES.includes(tab as TabValue);
}

interface ProjectsProps {
  blogs?: BlogPost[];
  life?: BlogPost[];
  interviews?: BlogPost[];
}

const Projects = ({ blogs = [], life = [], interviews = [] }: ProjectsProps) => {
  const { projects } = userData;
  const router = useRouter();
  const searchParams = useSearchParams();
  const tabParam = searchParams.get("tab");
  const activeTab: TabValue = isValidTab(tabParam) ? tabParam : "projects";

  const setTab = useCallback(
    (value: TabValue) => {
      const params = new URLSearchParams(searchParams.toString());
      params.set("tab", value);
      router.replace(`?${params.toString()}`, { scroll: false });
    },
    [router, searchParams]
  );

  return (
    <div className="border-b border-border border-dashed">
      <div className="border-x border-border border-dashed p-4 max-w-screen-xl w-full mx-auto space-y-4 py-8 md:py-16">
        <div className="w-full inline-flex items-center justify-center gap-1 font-normal tracking-tight text-xl">
          <Tabs
            className="gap-6 w-full"
            value={activeTab}
            onValueChange={(value) => setTab(value as TabValue)}
          >
            <TabsList className="w-fit">
              <TabsTab value="projects" className="uppercase">Projects</TabsTab>
              <TabsTab value="blog" className="uppercase">Technical Blogs</TabsTab>
              <TabsTab value="life" className="uppercase">Life Experiences</TabsTab>
              <TabsTab value="interviews" className="uppercase">Interviews</TabsTab>
            </TabsList>
            <TabsPanel value="projects">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 group/projects">
                {projects.map((project, index) => (
                  <ProjectCard
                    key={index}
                    title={project.title}
                    description={project.description}
                    tags={project.tags}
                    liveLink={project.Livelink}
                    imageSrc={project.imageSrc}
                    gitHubLink={project.gitHubLink}
                    date={project.date}
                    working={project.working}
                  />
                ))}
              </div>
            </TabsPanel>

            <TabsPanel value="blog">
              <div className="grid grid-cols-1 gap-3 group/blog max-w-2xl mx-auto w-full">
                {blogs.map((blog) => (
                  <Link
                    key={blog.slug}
                    href={`/blog/${blog.slug}`}
                    className="block group"
                  >
                    <div className="flex flex-col gap-1 p-4 border border-border/50 hover:border-border transition-colors rounded-lg hover:bg-muted/50 border-dashed">
                      <div className="flex justify-between items-center">
                        <h3 className="font-medium text-foreground group-hover:underline decoration-muted-foreground/50 underline-offset-4">
                          {blog.title}
                        </h3>
                        <span className="text-xs text-muted-foreground font-mono">
                          {new Date(blog.date).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {blog.description}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </TabsPanel>

            <TabsPanel value="life">
              <div className="grid grid-cols-1 gap-3 group/life max-w-2xl mx-auto w-full">
                {life.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/life/${post.slug}`}
                    className="block group"
                  >
                    <div className="flex flex-col gap-1 p-4 border border-border/50 hover:border-border transition-colors rounded-lg hover:bg-muted/50 border-dashed">
                      <div className="flex justify-between items-center">
                        <h3 className="font-medium text-foreground group-hover:underline decoration-muted-foreground/50 underline-offset-4">
                          {post.title}
                        </h3>
                        <span className="text-xs text-muted-foreground font-mono">
                          {new Date(post.date).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {post.description}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </TabsPanel>

            <TabsPanel value="interviews">
              <div className="grid grid-cols-1 gap-3 group/interviews max-w-2xl mx-auto w-full">
                {interviews.map((interview) => (
                  <Link
                    key={interview.slug}
                    href={`/interviews/${interview.slug}`}
                    className="block group"
                  >
                    <div className="flex flex-col gap-1 p-4 border border-border/50 hover:border-border transition-colors rounded-lg hover:bg-muted/50 border-dashed">
                      <div className="flex justify-between items-center">
                        <h3 className="font-medium text-foreground group-hover:underline decoration-muted-foreground/50 underline-offset-4">
                          {interview.title}
                        </h3>
                        <span className="text-xs text-muted-foreground font-mono">
                          {new Date(interview.date).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {interview.description}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </TabsPanel>

          </Tabs>
        </div>

      </div>
    </div>
  );
};

export default Projects;
