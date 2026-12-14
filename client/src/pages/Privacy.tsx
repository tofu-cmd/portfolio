/* ============================================================
   Privacy Policy — Graphite Blueprint
   One general policy covering every app published by Shaundre.
   Edit LAST_UPDATED and the sections below if an app starts
   collecting something new.
   ============================================================ */
import { ArrowLeft } from "lucide-react";
import { Link } from "wouter";

const LAST_UPDATED = "14 December 2026";
const CONTACT_EMAIL = "officiallytofustudios@outlook.com";

const SECTIONS: { title: string; body: React.ReactNode }[] = [
  {
    title: "Who this covers",
    body: (
      <>
        <p>
          This policy applies to every app, website, game and tool published by
          Shaundre (GitHub: <code>tofu-cmd</code>), on any platform — including
          the App Store, Google Play, the web and GitHub. In this policy, “I”,
          “me” and “my” mean Shaundre, and “the apps” means all of them.
        </p>
        <p>
          If a specific app has its own privacy notice, that notice adds to this
          one. Where the two disagree, the app-specific notice wins for that app.
        </p>
      </>
    ),
  },
  {
    title: "The short version",
    body: (
      <ul>
        <li>I don’t sell your data. Ever.</li>
        <li>I don’t make you create an account unless an app clearly needs one.</li>
        <li>I don’t run ads or ad trackers in my apps.</li>
        <li>Most of my apps work entirely on your device and send me nothing.</li>
        <li>If you want your data deleted, email me and I’ll delete it.</li>
      </ul>
    ),
  },
  {
    title: "Information I collect",
    body: (
      <>
        <p>
          <strong>Things you give me.</strong> If you email me, use a contact
          form, or send feedback, I receive whatever you include — usually your
          name, email address and message.
        </p>
        <p>
          <strong>Things an app needs to work.</strong> Some apps ask for
          permission to use device features such as the camera, photo library,
          microphone, location or storage. That permission is only used for the
          feature you’re using (for example, scanning a puzzle from a photo).
          Unless the app tells you otherwise, this data is processed on your
          device and is not uploaded to me.
        </p>
        <p>
          <strong>Data saved on your device.</strong> Apps may store settings,
          progress or saved items locally on your device. This stays on your
          device and is removed when you delete the app or clear its data.
        </p>
        <p>
          <strong>Basic technical data.</strong> Some apps may collect anonymous
          crash reports or usage statistics (such as device model, OS version
          and which screens were used) to fix bugs and improve the app. This is
          not used to identify you.
        </p>
      </>
    ),
  },
  {
    title: "How I use it",
    body: (
      <ul>
        <li>To make the app work and provide the features you asked for.</li>
        <li>To fix bugs, prevent abuse and improve the apps.</li>
        <li>To reply when you contact me.</li>
        <li>To comply with the law if I’m legally required to.</li>
      </ul>
    ),
  },
  {
    title: "Third-party services",
    body: (
      <>
        <p>
          Some apps use third-party services — for example, app stores, hosting
          providers, databases, analytics or crash reporting tools, or public
          APIs (such as a card or game database). These services may receive
          limited technical data (like your IP address) when the app talks to
          them, and they handle it under their own privacy policies.
        </p>
        <p>
          I only use services I need to run the apps, and I don’t give them your
          data for their own advertising.
        </p>
      </>
    ),
  },
  {
    title: "Sharing your information",
    body: (
      <p>
        I don’t sell, rent or trade your personal information. I only share it
        with the service providers mentioned above when needed to run an app, or
        when required by law (for example, a valid court order).
      </p>
    ),
  },
  {
    title: "How long I keep it",
    body: (
      <p>
        I keep personal information only as long as needed for the purpose it
        was collected for. Emails and feedback are kept until the conversation
        is done and then deleted when no longer needed. Anonymous diagnostic
        data may be kept longer since it can’t identify you.
      </p>
    ),
  },
  {
    title: "Security",
    body: (
      <p>
        I take reasonable steps to protect any information I hold, including
        using encrypted connections (HTTPS) where data is sent over the
        internet. No system is 100% secure, though, so I can’t guarantee
        absolute security.
      </p>
    ),
  },
  {
    title: "Children",
    body: (
      <p>
        My apps are not aimed at children under 13, and I don’t knowingly collect
        personal information from them. If you believe a child has sent me
        personal information, contact me and I’ll delete it.
      </p>
    ),
  },
  {
    title: "Your rights",
    body: (
      <>
        <p>
          Depending on where you live (including under Singapore’s PDPA, the EU/UK
          GDPR and California’s CCPA), you may have the right to:
        </p>
        <ul>
          <li>ask what personal information I hold about you;</li>
          <li>ask me to correct it;</li>
          <li>ask me to delete it;</li>
          <li>withdraw consent you previously gave.</li>
        </ul>
        <p>
          To do any of these, email me at{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. I’ll respond
          within 30 days. You can also revoke app permissions at any time in
          your device settings.
        </p>
      </>
    ),
  },
  {
    title: "Changes to this policy",
    body: (
      <p>
        I may update this policy from time to time. When I do, I’ll change the
        “Last updated” date at the top of this page. Continuing to use the apps
        after a change means you accept the updated policy.
      </p>
    ),
  },
  {
    title: "Contact",
    body: (
      <p>
        Questions about this policy or your data? Email{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        <br />
        Based in Singapore.
      </p>
    ),
  },
];

export default function Privacy() {
  return (
    <div
      className="min-h-screen py-20 md:py-28"
      style={{ background: "oklch(0.175 0.01 255)" }}
    >
      <div className="container max-w-3xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm mb-12 transition-colors duration-200 hover:text-white"
          style={{
            fontFamily: "'Space Grotesk', sans-serif",
            color: "oklch(0.52 0.01 255)",
          }}
        >
          <ArrowLeft size={14} />
          Back to home
        </Link>

        <p
          className="text-xs font-medium tracking-widest uppercase mb-4"
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            color: "oklch(0.45 0.01 255)",
          }}
        >
          // legal.privacy
        </p>
        <h1 className="section-heading text-3xl md:text-4xl mb-6">
          Privacy Policy
        </h1>
        <p
          className="text-sm mt-6 mb-14"
          style={{
            fontFamily: "'JetBrains Mono', monospace",
            color: "oklch(0.52 0.01 255)",
          }}
        >
          Last updated: {LAST_UPDATED}
        </p>

        <div className="privacy-body space-y-12">
          {SECTIONS.map((s, i) => (
            <section key={s.title}>
              <h2
                className="text-lg md:text-xl font-bold mb-4 flex items-baseline gap-3"
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  color: "oklch(0.93 0.005 255)",
                }}
              >
                <span
                  className="text-xs"
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    color: "oklch(0.78 0.18 200)",
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                {s.title}
              </h2>
              <div
                className="space-y-4 leading-relaxed pl-0 md:pl-8"
                style={{ color: "oklch(0.78 0.01 255)" }}
              >
                {s.body}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
