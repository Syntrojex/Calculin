import { createFileRoute } from "@tanstack/react-router";
import { LegalPageLayout } from "@/components/LegalPageLayout";

export const Route = createFileRoute("/about")({
  component: AboutPage,
  head: () => ({ meta: [{ title: "About — Calculin" }] }),
});

function AboutPage() {
  return (
    <LegalPageLayout title="About Calculin" lastUpdated="December 2026">
      <section>
        <h2>What is Calculin?</h2>
        <p>
          Calculin is a free, all-in-one math companion for anyone who wants more
          than just an answer. Type in a derivative, an integral, an equation, a
          matrix, or a graph — and Calculin walks you through it
          step by step, the same way you'd solve it by hand, so the "why" behind
          the result is never a mystery.
        </p>
      </section>

      <section>
        <h2>Why It Exists</h2>
        <p>
          Most calculators online either hide their steps behind a paywall or don't
          show them at all. Calculin was built to fix that: derivatives, integrals,
          limits, equations, matrices, vectors, complex numbers, number
          systems, 2D/3D graphing, plus definitions and formula sheets — 12 calculators and
          2 reference sections, all free, all in one place, with no account required.
        </p>
      </section>

      <section>
        <h2>Who Built It</h2>
        <p>
          Calculin is the work of <strong>Muhammad Mustafa Amir</strong> — a software
          engineer from <strong>FAST National University (FAST-NUCES), Lahore</strong>, where
          he is completing his BS in Software Engineering. Online he goes by{" "}
          <strong>Syntrojex</strong>, which is also his GitHub handle.
        </p>
      </section>

      <section>
        <h2>Message from the Owner</h2>
        <p>
          Hi, I'm Muhammad Mustafa Amir. I built Calculin on my own, alongside my
          software engineering studies.
        </p>
        <p>
          The idea came from something pretty simple: I got tired of calculators
          that just gave a final answer with no explanation, or hid the actual
          steps behind a subscription. So I built the tool I wished existed —
          derivatives, integrals, matrices, graphs, and more, all free, all showing
          their work.
        </p>
        <p>
          It's a one-person project, still growing as I keep learning and adding to
          it in my free time. If you spot a bug, have an idea, or just want to say
          something worked well for you, the Feedback link below actually reaches
          me — I read every message. Thanks for giving it a try.
        </p>
      </section>

      <section>
        <h2>Get in Touch</h2>
        <p>
          Found a bug, have a feature request, or just want to say hello? Use the
          Feedback link in the footer, or connect via the GitHub and LinkedIn links
          at the bottom of the page.
        </p>
      </section>

      <section>
        <h2>Version</h2>
        <p>
          You're using <strong>Calculin v3.8.5</strong> — the <strong>Precision &amp; Polish Update</strong>:
          a redesigned glass-style interface in light and dark, a new mobile layout with a floating
          navigation bar, a live preview of what you type, and 3D graphs that slowly turn on their
          own until you grab them. Under the hood, every calculator was re-checked against
          independent methods across tens of thousands of test cases, number-system conversion
          now uses exact big-number arithmetic, and integrals that are too complex stop after
          7 seconds with a clear message instead of freezing the page. Calculin follows{" "}
          <a href="https://semver.org" target="_blank" rel="noopener noreferrer">
            semantic versioning
          </a>{" "}
          (major.minor.patch) — patch releases are bug fixes and small
          polish, minor releases add new tools or features, and major
          releases mark a significant rework. The project is updated
          regularly, so if something looks off, mentioning the version
          number in your feedback helps track it down faster.
        </p>
      </section>
    </LegalPageLayout>
  );
}
