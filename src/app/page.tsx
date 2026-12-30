import { DATA } from "@/data/resume";
import Link from "next/link";
import Markdown from "react-markdown";
import ProjectsSection from "@/components/section/projects-section";
import WorkSection from "@/components/section/work-section";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { cn } from "@/lib/utils";


export default function Page() {
  return (
    <main className="min-h-dvh flex flex-col gap-12 relative">
  <section id="hero">
    <div className="mx-auto w-full max-w-2xl space-y-4">
      <div className="gap-4 flex flex-col md:flex-row justify-between items-start">
        <div className="gap-3 flex flex-col order-2 md:order-1 flex-1">
          <div className="flex">
            <span className="inline-block text-5xl font-semibold tracking-tighter sm:text-7xl leading-tight">Andrew Bacigalupi</span>
          </div>
        </div>
        <div className="order-1 md:order-2 shrink-0 flex justify-center md:block order-1 md:order-2 shrink-0">
          <Image
            src={DATA.avatarUrl}
            alt='So glad you could make it to my site! This is a selfie of Andrew Bacigalupi on a beach in Massachussetts.'
            width={240}
            height={240}
            className=" mx-0 rounded-xl object-cover w-[250px] h-[200px] md:w-[230px] md:h-[210px] transition-all duration-300 hover:scale-101 ease-in-out md:mr-4"
            style={{ display: "block" }}
          />
        </div>
      </div>
      <div className="mt-6">
      <div className="relative my-8">
      
        <blockquote className="relative text-muted-foreground">
          <p
            className="text-xl text-foreground italic leading-relaxed"
          >
            To be interesting, be interested.
          </p>

          <footer className="mt-2 flex items-center gap-3">
            
            <cite
              className="not-italic text-md text-muted-foreground tracking-wide"
            >
               - Dale Carnegie
            </cite>
          </footer>
        </blockquote>
      </div>
      </div>
      

      {/* About — full width below name + image */}
      <div className="flex min-h-0 flex-col gap-y-2">
        <div>
          <h2 className="text-xl font-bold">About</h2>
        </div>
        <div>
          <div className="mt-2 prose max-w-full text-pretty font-sans leading-relaxed  dark:prose-invert text-lg">
            I'm from St. Paul, <a className="hover:underline hover:underline-offset-4 decoration-foreground/30 hover:decoration-foreground" href="https://www.exploreminnesota.com/live/why-move-to-minnesota" target="_blank" 
                rel="noopener noreferrer">MN</a>, and I'm studying Computer Science + Applied Math in the School of Engineering at <a className="underline underline-offset-4 decoration-foreground/30 hover:decoration-foreground" href="https://tufts.edu/">Tufts</a>. 
            This spring, I'm studying in the Maths, Computer Science, History, and Philosophy departments at <a className="underline underline-offset-4 decoration-foreground/30 hover:decoration-foreground" href="https://tcd.ie/">Trinity College Dublin <span>🇮🇪</span></a>.

            
            <Markdown>{DATA.summary}</Markdown>
          </div>
          <div>
            <p className="mt-6 prose max-w-full text-pretty font-sans leading-relaxed dark:prose-invert text-lg">
              This past summer, I interned as a Software Engineer at <a className="underline underline-offset-4 decoration-foreground/30 hover:decoration-foreground" href="https://appliedinvention.com/"target="_blank" 
                rel="noopener noreferrer">Applied Invention</a>.
            </p>
          </div>

          <p className="mt-6 prose max-w-full  font-sans leading-relaxed dark:prose-invert text-lg">
             In my free time, I enjoy basketball, tennis, pickleball, running, weightlifting, piano, and chess.
          </p>
          <p className="mt-6 prose max-w-full  font-sans leading-relaxed dark:prose-invert text-lg">
             Lately, I've been trying to learn to learn jazz and blues improv on the piano, especially where these two genres of music can be <a className="underline underline-offset-4 decoration-foreground/30 hover:decoration-foreground" 
                href="https://www.youtube.com/shorts/YbVynUMGEpQ" 
                target="_blank" 
                rel="noopener noreferrer">mashed up with famous tunes.</a>
          </p>
        </div>
      </div>
    </div>
  </section>
  
      <section id="work">
        <div className="flex min-h-0 flex-col gap-y-6">
          <div>
            <h2 className="text-xl font-bold">Work Experience</h2>
          </div>
          <div>
            <WorkSection />
          </div>
        </div>
      </section>
      <section id="education">
        <div className="flex min-h-0 flex-col gap-y-6">
          <div>
            <h2 className="text-xl font-bold">Education</h2>
          </div>
          <div className="flex flex-col gap-8">
            {DATA.education.map((education, index) => (
              <div key={education.school}>
                <Link
                  href={education.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-x-3 justify-between group"
                >
                  <div className="flex items-center gap-x-3 flex-1 min-w-0">
                    {education.logoUrl ? (
                      <img
                        src={education.logoUrl}
                        alt={education.school}
                        className={cn(
                          "size-8 md:size-10 border rounded-full shadow ring-2 ring-border bg-card flex-none",
                          education.logoUrl.includes("tuftsLogo") ||
                            education.logoUrl.includes("trinity")
                            ? "object-contain p-1"
                            : "object-cover"
                        )}
                      />
                    ) : (
                      <div className="size-8 md:size-10 border rounded-full shadow ring-2 ring-border bg-muted flex-none" />
                    )}
                    <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                      <div className="font-semibold leading-none flex items-center gap-2">
                        {education.school}
                        <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground invisible group-hover:visible" aria-hidden />
                      </div>
                      <div className="font-sans text-sm text-muted-foreground">
                        {education.degree}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-xs tabular-nums text-muted-foreground text-right flex-none">
                    <span>
                      {education.end
                        ? `${education.start} - ${education.end}`
                        : education.start}
                    </span>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* <section id="skills">
        <div className="flex min-h-0 flex-col gap-y-4">
          <div>
            <h2 className="text-xl font-bold">Skills</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {DATA.skills.map((skill, id) => (
              <div key={skill.name}>
                <div className="border bg-background border-border ring-2 ring-border/20 rounded-xl h-8 w-fit px-4 flex items-center gap-2">
                  {skill.icon && <skill.icon className="size-4 rounded overflow-hidden object-contain grayscale" />}
                  <span className="text-foreground text-sm font-medium">{skill.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section> */}
      {/* <section id="projects">
        <div>
          <ProjectsSection />
        </div>
      </section> */}
      {/* <section id="hackathons">
        <div>
          <HackathonsSection />
        </div>
      </section> */}
      <div className="flex justify-center">
         <a className="text-xs text-gray-400 underline hover:text-gray-300" href="https://dillion.io/">Template</a>
      </div>
    </main>
  );
}
