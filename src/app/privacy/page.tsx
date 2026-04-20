import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy — MyThings",
  description: "Privacy Policy for the MyThings Personal Inventory app.",
};

export default function PrivacyPage() {
  return (
    <>
      <nav className="nav">
        <div className="nav-inner">
          <Link href="/" className="brand" style={{ textDecoration: "none", color: "inherit" }}>
            <div className="brand-mark">
              <img src="/uploads/app icon.jpg" alt="MyThings icon" />
            </div>
            MyThings: Personal Inventory
          </Link>
        </div>
      </nav>

      <main style={{ maxWidth: 720, margin: "0 auto", padding: "80px 40px 120px" }}>
        <p className="mono" style={{ fontSize: 11, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--muted)", marginBottom: 24 }}>
          Privacy Policy · Last updated April 2026
        </p>

        <h1 style={{ fontSize: "clamp(36px, 5vw, 56px)", fontWeight: 400, letterSpacing: "-0.035em", lineHeight: 1.05, margin: "0 0 64px" }}>
          Your data stays <span style={{ color: "var(--muted)", fontWeight: 300 }}>yours.</span>
        </h1>

        <div className="prose">
          <Section num="1" title="Information We Collect">
            <p>Our app is designed to help you digitize and organize your personal items. We do not collect any personally identifiable information. All data you create (such as categories, images, and object details) is stored locally on your device and, if enabled, synchronized securely via Apple's <strong>iCloud</strong> services.</p>
          </Section>

          <Section num="2" title="How We Use Data">
            <ul>
              <li>Your data remains private and under your control.</li>
              <li>Synchronization across devices is handled by Apple iCloud; we do not have access to your iCloud data.</li>
              <li>We may collect anonymized, non-personal analytics (such as crash reports) solely to improve app stability and performance.</li>
            </ul>
          </Section>

          <Section num="3" title="Data Security">
            <p>We rely on Apple's security infrastructure, including iCloud encryption, to protect your data. However, please note that no system can be guaranteed 100% secure.</p>
          </Section>

          <Section num="4" title="Third-Party Services">
            <p>Our app integrates with <strong>Apple iCloud</strong> and may rely on Apple services (such as in-app purchases and analytics). These services are governed by Apple's Privacy Policy.</p>
          </Section>

          <Section num="5" title="Contact Us">
            <p>If you have any questions about this Privacy Policy or Terms of Use, please contact us at:</p>
            <p><a href="mailto:daisyyang9510@gmail.com">daisyyang9510@gmail.com</a></p>
          </Section>
        </div>
      </main>

      <footer>
        <div className="foot-inner">
          <div>© 2026 MyThings — Everything Matters.</div>
          <div className="links">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms of Use</Link>
          </div>
        </div>
      </footer>

      <style>{`
        .prose { color: var(--ink-2); line-height: 1.75; }
        .prose section { margin-bottom: 56px; }
        .prose .sec-num {
          font-family: 'JetBrains Mono', monospace;
          font-size: 11px; color: var(--accent);
          letter-spacing: 0.08em; text-transform: uppercase;
          margin-bottom: 10px;
        }
        .prose h2 {
          font-size: 22px; font-weight: 500; letter-spacing: -0.02em;
          color: var(--ink); margin: 0 0 16px; line-height: 1.2;
        }
        .prose p { margin: 0 0 14px; }
        .prose ul { padding-left: 0; margin: 0 0 14px; list-style: none; }
        .prose li { margin-bottom: 8px; padding-left: 0; }
        .prose strong { color: var(--ink); font-weight: 600; }
        .prose a { color: var(--ink); }
        .prose a:hover { color: var(--accent); }
        .prose hr { border: none; border-top: 1px solid var(--rule); margin: 0; }
        .prose section { padding: 0; max-width: none; margin: 0; }
      `}</style>
    </>
  );
}

function Section({ num, title, children }: { num: string; title: string; children: React.ReactNode }) {
  return (
    <section>
      <hr />
      <div style={{ paddingTop: 28 }}>
        <div className="sec-num">{num.padStart(2, "0")}</div>
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  );
}
