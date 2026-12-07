import { createFileRoute } from "@tanstack/react-router";
import { LegalPageLayout } from "@/components/LegalPageLayout";

export const Route = createFileRoute("/documentation")({
  component: DocumentationPage,
  head: () => ({ meta: [{ title: "Documentation — Calculin" }] }),
});

function DocumentationPage() {
  return (
    <LegalPageLayout title="Documentation" lastUpdated="December 2026">
      <section>
        <h2>Welcome to Calculin</h2>
        <p>
          Calculin is a free, browser-based calculator suite built for students, teachers,
          and anyone who needs to solve math problems with clear, step-by-step working —
          not just a final number. Every tool below runs entirely in your browser; nothing
          you type is sent to a server, and there's no account or sign-up required for
          any feature.
        </p>
      </section>

      <section>
        <h2>Calculus Tools</h2>
        <p>
          <strong>Derivative</strong> finds f'(x) for polynomials, trigonometric and inverse
          trigonometric functions, exponentials, logarithms and roots — including products,
          quotients and nested functions — and higher-order derivatives (2nd, 3rd and beyond),
          with each product, quotient, chain or trig rule shown as its own step.
        </p>
        <p>
          <strong>Integral</strong> solves definite and indefinite integrals. Indefinite integrals
          use a symbolic solver (power rule, sums, trig and exponential forms, substitution,
          integration by parts and more); definite integrals give an exact value when one exists
          and a high-accuracy numerical value otherwise. If an integral is too complex to solve,
          Calculin stops after 7 seconds and tells you, instead of freezing the page.
        </p>
        <p>
          <strong>Double ∫</strong> evaluates double integrals over a rectangular region, and
          <strong> Partial Deriv.</strong> finds partial derivatives with respect to any variable.
        </p>
        <p>
          <strong>Limits</strong> evaluates two-sided and one-sided limits, including limits at
          infinity, and explains the method — direct substitution, L'Hôpital's rule, or the
          degree rule for rational functions — or shows a table of values when none applies.
        </p>
        <p>
          <strong>Piecewise</strong> lets you define a function in several pieces, evaluates it at
          any point, checks continuity at the boundaries (jump, removable or infinite
          discontinuities) and graphs it with open and closed endpoints.
        </p>
      </section>

      <section>
        <h2>Algebra Tools</h2>
        <ul>
          <li><strong>Equations</strong> — Linear, Quadratic, and Any Equation modes. Type the full equation (terms on either side) and Calculin extracts everything itself, shows the roots, and plots the graph.</li>
          <li><strong>Matrix</strong> — A + B, A − B, A × B, k·A, Aⁿ, determinant, inverse, transpose, trace, adjugate, rank, row echelon form (REF/RREF), Cramer's rule, Gauss–Jordan solving of A·x = b, and eigenvalues &amp; eigenvectors, with working shown.</li>
          <li><strong>Vectors</strong> — 2D and 3D: sum and difference, scaling, magnitude, unit vector, dot and cross product, angle between vectors, projections, parallel/orthogonal test, distance, midpoint, area, direction cosines and the triple product.</li>
          <li><strong>Complex</strong> — arithmetic, modulus and argument, polar ↔ rectangular form, powers, roots, exponentials, logarithms and De Moivre's Theorem.</li>
          <li><strong>Num Systems</strong> — convert any number (including fractions and very large values) between bases 2 and 36 and do arithmetic in any base, using exact big-number arithmetic, with the division/remainder working shown.</li>
        </ul>
      </section>

      <section>
        <h2>Graph</h2>
        <p>
          The <strong>2D</strong> graph plots one or several functions at once with
          intersection-point detection, and also understands parametric curves, polar curves,
          implicit curves (such as circles and ellipses) and inequalities. Drag to pan, scroll
          or pinch to zoom, and double-click to reset.
        </p>
        <p>
          The <strong>3D</strong> graph draws explicit surfaces z = f(x, y), implicit surfaces
          (such as a sphere or plane) and parametric surfaces with a colour map. The view turns
          slowly by itself; grab it to rotate, zoom or pan it yourself, and it resumes turning
          when you let go. You can go fullscreen and save any graph as an image.
        </p>
      </section>

      <section>
        <h2>Definitions &amp; Formula Sheet</h2>
        <p>
          Two reference sections sit next to the calculators: <strong>Definitions</strong> —
          hundreds of key terms from calculus, algebra, vectors, matrices and more — and the{" "}
          <strong>Formula Sheet</strong>, a collection of the formulas used across the tools.
        </p>
      </section>

      <section>
        <h2>Typing Math</h2>
        <p>
          Every input shows a live preview of the expression as you type, and the on-screen math
          keypad inserts symbols and functions for you, so you never have to memorise the syntax.
        </p>
      </section>

      <section>
        <h2>Settings</h2>
        <p>
          The gear icon in the header opens Settings, where you can choose decimal,
          fraction, or scientific notation for results; control decimal precision (1–10
          places); toggle step-by-step solutions and auto-calculate on by default; switch
          between radians and degrees; pick an accent color and light/dark theme; and
          adjust the default graph range and step-reveal animation speed. On a phone, Settings (and the About, Documentation, Feedback and legal pages) live behind the gear button. Every
          preference is saved automatically in your browser and restored next time you visit.
        </p>
      </section>

      <section>
        <h2>Tips for Best Results</h2>
        <p>
          Use <code>^</code> for exponents (e.g. <code>x^2</code>), <code>*</code> for
          multiplication where it isn't implied, and standard function names like{" "}
          <code>sin(x)</code>, <code>cos(x)</code>, <code>log(x)</code>, and{" "}
          <code>sqrt(x)</code>. Pi and e are recognized as constants. If a tool's result
          looks unexpected, try enabling Show Steps in Settings to follow exactly how
          Calculin arrived at the answer.
        </p>
      </section>

      <section>
        <h2>A Note on Accuracy</h2>
        <p>
          Calculin uses a mix of exact symbolic methods and numerical approximation
          (Simpson's Rule, finite differences, grid-based isosurface detection)
          depending on the tool. Results are rounded for display according to your
          Settings, but the underlying calculations retain full floating-point precision
          internally. For anything safety-critical or graded, please double-check
          important results independently.
        </p>
      </section>
    </LegalPageLayout>
  );
}
