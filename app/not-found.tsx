import { AnimatedCopy } from "@/components/site/animated-copy";
import {
  buttonVariants,
  container,
  dataLabel,
  textLink,
} from "@/components/site/styles";
import Link from "next/link";
export default function NotFound() {
  return (
    <main id="main" className={container}>
      <p className={dataLabel}>
        <AnimatedCopy>PAGE NOT FOUND</AnimatedCopy>
      </p>
      <h1>
        <AnimatedCopy>
          Let’s Get You
          <br />
          Back on Course
        </AnimatedCopy>
      </h1>
      <p>
        <AnimatedCopy>
          This page may have moved, or the address may be incomplete.
        </AnimatedCopy>
      </p>
      <div className="mt-6 flex flex-wrap gap-4">
        <Link className={buttonVariants()} href="/">
          Back to Home
        </Link>
        <Link className={textLink} href="/solutions">
          Explore Solutions
        </Link>
      </div>
    </main>
  );
}
