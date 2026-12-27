import { ProfileProse } from "@/components/site/profile-prose";
import {
  Block,
  Lines,
  LoadingScreen,
  PageIntroLoading,
} from "@/components/site/route-loading";
import {
  container,
  profileArticle,
  profileText,
  solutionRow,
} from "@/components/site/styles";
import { profileSectorFocus } from "@/lib/profile-content";
import { cn } from "@/lib/utils";

export default function Loading() {
  return (
    <LoadingScreen label="Loading sector…" className={profileArticle}>
      <PageIntroLoading
        parent={{ label: "Sectors", href: "/sectors" }}
        title={["w-1/2"]}
        lead={["w-full", "w-4/5", "w-11/12", "w-1/2"]}
        phoneExtra={2}
        leadClassName={profileText}
      />
      <section
        className={cn(container, "py-8 max-phone:py-6")}
        aria-label="Our approach"
      >
        <ProfileProse
          paragraphs={[
            "Whether it concerns a system upgrade, renovation or new construction, we always focus on:",
          ]}
          bullets={profileSectorFocus}
        />
      </section>
      <section className={cn(container, "py-16 max-desktop:py-10")}>
        <h2>Relevant Solutions</h2>
        {[0, 1].map((row) => (
          <div key={row} aria-hidden="true" className={solutionRow}>
            <Block className="aspect-[16/10] w-full" />
            <div>
              <Block className="mb-4 h-4 w-24" />
              <h3 className="text-[27px] max-phone:text-[26.1px]">
                <Lines widths={["w-2/3"]} />
              </h3>
              <p className="max-w-[65ch]">
                <Lines widths={["w-full", "w-4/5"]} />
              </p>
            </div>
          </div>
        ))}
      </section>
    </LoadingScreen>
  );
}
