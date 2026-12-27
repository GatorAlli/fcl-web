import {
  Block,
  Lines,
  ListLoading,
  LoadingScreen,
  PageIntroLoading,
} from "@/components/site/route-loading";
import {
  container,
  labelledRow,
  profileArticle,
  profileText,
} from "@/components/site/styles";
import { profileResources } from "@/lib/profile-content";
import { cn } from "@/lib/utils";

export default function Loading() {
  return (
    <LoadingScreen label="Loading partner…" className={profileArticle}>
      <PageIntroLoading
        parent={{ label: "Partners", href: "/partners" }}
        title={["w-11/12", "w-1/2"]}
        lead={["w-full", "w-3/5"]}
        leadClassName={profileText}
      />
      <div aria-hidden="true" className={cn(container, "py-8 max-phone:py-6")}>
        {[0, 1, 2].map((paragraph) => (
          <p
            key={paragraph}
            className={cn(
              "max-w-[72ch] leading-[1.4] last-of-type:mb-0",
              profileText,
            )}
          >
            <Lines widths={["w-full", "w-3/5", "w-4/5"]} phoneExtra={1} />
          </p>
        ))}
        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Block className="h-12 w-44" />
          <Block className="h-11 w-40" />
        </div>
      </div>
      <div className={cn(container, "py-16 max-desktop:py-10")}>
        <section className={labelledRow}>
          <div>
            <h2>Product Lines</h2>
            <Block className="my-3 h-5 w-40" />
          </div>
          <ListLoading widths={["w-2/3", "w-1/2", "w-3/5", "w-2/5"]} />
        </section>
        <section className={labelledRow}>
          <div>
            <h2>Relevant Sectors</h2>
          </div>
          <ListLoading widths={["w-1/4", "w-1/5", "w-1/4"]} />
        </section>
        <section className={labelledRow}>
          <div>
            <h2>Support From Felix</h2>
          </div>
          <ul className="m-0 list-none p-0">
            {profileResources.map((item) => (
              <li key={item} className="border-b border-rule py-3">
                {item}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </LoadingScreen>
  );
}
