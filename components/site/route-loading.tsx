import { AnimatedCopy } from "@/components/site/animated-copy";
import { cn } from "@/lib/utils";
import { container, dataLabel } from "./styles";

export function RouteLoading() {
  return (
    <main
      id="main"
      className={cn(container, "py-10 text-muted")}
      aria-busy="true"
    >
      <div role="status">
        <span className={dataLabel}>FELIX CONTROLS LIMITED</span>
        <p>
          <AnimatedCopy>Opening page…</AnimatedCopy>
        </p>
      </div>
    </main>
  );
}
