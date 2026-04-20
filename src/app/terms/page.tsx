import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms of Use — MyThings",
  description: "Terms of Use for the MyThings Personal Inventory app.",
};

export default function TermsPage() {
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
          Terms of Use · Last updated April 2026
        </p>

        <h1 style={{ fontSize: "clamp(36px, 5vw, 56px)", fontWeight: 400, letterSpacing: "-0.035em", lineHeight: 1.05, margin: "0 0 64px" }}>
          Fair use, <span style={{ color: "var(--muted)", fontWeight: 300 }}>simply stated.</span>
        </h1>

        <div className="prose">
          <Section num="1" title="Eligibility">
            <p>By using this app, you agree that you are at least 13 years old or have obtained parental/guardian consent.</p>
          </Section>

          <Section num="2" title="User Responsibilities">
            <ul>
              <li>You are solely responsible for the accuracy, legality, and ownership of the content you upload (such as photos or notes).</li>
              <li>You agree not to misuse the app for illegal or harmful purposes.</li>
            </ul>
          </Section>

          <Section num="3" title="Intellectual Property">
            <p>All app design, branding, and functionality are owned by the developer. You may not copy, modify, or redistribute the app without explicit permission.</p>
          </Section>

          <Section num="4" title="In-App Purchases">
            <p>Some features may be offered through one-time purchases or subscriptions. Purchases are handled by Apple's App Store and subject to Apple's payment policies. Subscription terms (such as renewal and cancellation) are managed directly through your Apple ID account settings.</p>
          </Section>

          <Section num="5" title="Disclaimer of Warranties">
            <p>The app is provided "as is" without warranties of any kind. We make no guarantees regarding availability, reliability, or fitness for a particular purpose.</p>
          </Section>

          <Section num="6" title="Limitation of Liability">
            <p>To the fullest extent permitted by law, we shall not be liable for any indirect, incidental, or consequential damages arising from the use of this app.</p>
          </Section>

          <Section num="7" title="Changes to This Agreement">
            <p>We may update this Privacy Policy &amp; Terms from time to time. Any changes will be reflected in the app with a new "Last updated" date. Continued use of the app after changes means you accept the revised terms.</p>
          </Section>

          <Section num="8" title="Contact Us">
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
        .prose section { padding: 0; max-width: none; margin: 0; }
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
