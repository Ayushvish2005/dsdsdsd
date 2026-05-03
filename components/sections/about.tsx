import userData from "@/config/userData";
import Link from "next/link";

const About = () => {
  const { about, experience } = userData;
  const { leetcode } = userData.personalInfo;

  return (
    <div className="border-b border-border border-dashed">
      <div className="border-x border-border border-dashed p-4 w-full mx-auto space-y-4 py-8 md:py-16">
        <div className="text-muted-foreground text-base tracking-tight">
          <div className="leading-relaxed">
            {about}
          </div>

          {/* Previous work section */}
          {experience && experience.length > 0 && (
            <div className="mt-6">
              <div className="text-muted-foreground leading-relaxed">
                I&apos;ve worked with&nbsp;
                {experience.map((exp, index) => (
                  <span key={exp.id}>
                    {exp.link ? (
                      <Link
                        href={exp.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="border-b cursor-pointer border-dashed border-foreground/60 text-foreground hover:text-primary transition-colors mx-1"
                      >
                        {exp.company}
                      </Link>
                    ) : (
                      <span className="text-foreground mx-1">{exp.company}</span>
                    )}
                    {index < experience.length - 2 ? ", " : index === experience.length - 2 ? " and " : ""}
                  </span>
                ))}
                , most recently as a {experience[0].role}.
              </div>
            </div>
          )}

          {/* proof of work */}
          <div className="mt-6">
            <div className="text-muted-foreground leading-relaxed">
              Checkout my&nbsp;
              {/* Proof of Work */}
              <Link
                href="/work"
                rel="noopener noreferrer"
                className="border-b cursor-pointer border-dashed border-foreground/60 text-foreground hover:text-primary transition-colors"
              >
                Proof of Work
              </Link>
              &nbsp;and my&nbsp;
              <Link
                href={leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="border-b cursor-pointer border-dashed border-foreground/60 text-foreground hover:text-primary transition-colors"
              >
                LeetCode
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
