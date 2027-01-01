import type { Metadata } from "next";
import Link from "next/link";
import { FloatingBanner } from "@/components/FloatingBanner";

export const metadata: Metadata = {
  title: "ABOUT — LOGSPACE",
  description: "About the Logspace archival VPN gallery and sourcing standards.",
};

export default function AboutPage() {
  return (
    <>
      <FloatingBanner showWordmark={false} activeRoute="about" />

      <main className="about-shell">
        <article className="about-article">
          <p className="about-kicker">LOGSPACE / ARCHIVE NOTES</p>
          <h1 className="about-heading">ABOUT</h1>

          <p>
            Logspace is a quiet, catalogue-first collection of VPN subscriptions,
            arranged as an <em>archival contact sheet</em> rather than a wall of
            pricing tiers.
          </p>
          <p>
            Each entry represents a single subscription configuration — term, device
            allowance, routing protocol, and legal jurisdiction — documented like a
            physical specimen before it enters circulation.
          </p>
          <p>
            Every listing published here must have a clear source, an active term,
            and a <em>permitted distribution or transfer route</em> from the
            provider. Prices marked <strong>₦—</strong> remain provisional until
            local payment settlement and partner terms are finalised.
          </p>

          <div className="about-formats">
            <div className="about-format-card">
              <strong>PRINT</strong>
              <span>Standard annual and multi-year plans. Open and flip for the full spec card.</span>
            </div>
            <div className="about-format-card">
              <strong>SLIDE</strong>
              <span>Privacy-forward transparency mounts. Click to project in darkroom view.</span>
            </div>
            <div className="about-format-card">
              <strong>PASS</strong>
              <span>Short-term vouchers and paired multi-hop routes awaiting availability.</span>
            </div>
          </div>

          <p>
            Use the <em>SCALE</em> slider at top-left to inspect specimens closely,
            switch between <em>GRID</em> and <em>LIST</em> modes, or navigate any
            entry with your keyboard arrows and <em>ESC</em>.
          </p>

          <p className="about-signature">— LOGSPACE, 2027</p>
        </article>

        <footer className="about-footer">
          <div className="about-footer-col">
            <span className="about-footer-label">CONTACT</span>
            <a href="mailto:hello@example.com">hello@example.com</a>
          </div>
          <div className="about-footer-col">
            <span className="about-footer-label">INDEX</span>
            <Link href="/">RETURN TO ARCHIVE</Link>
          </div>
        </footer>
      </main>
    </>
  );
}
