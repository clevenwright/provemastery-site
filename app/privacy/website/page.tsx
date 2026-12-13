// Website and waitlist policy, text unchanged from the 7 Jul 2026 /privacy page; moved here and given
// a lead line per Legal END-LEG-GTM-1358. Before the Cloudflare move goes live, the Vercel line changes (Legal checks it first).
import Link from "next/link";

export const metadata = {
    title: "Privacy Policy — ProveMastery",
    description: "How ProveMastery and Pyrigen Incorporated handle your data.",
  };
  
  export default function Privacy() {
    return (
      <main className="mx-auto max-w-3xl px-6 pt-32 pb-24">
        <p className="mb-8 rounded-xl bg-black/[0.03] px-4 py-3 text-sm leading-relaxed text-black/60">This policy covers the provemastery.ai website and its waitlist form. For the ProveMastery app, see our <Link href="/privacy" className="text-[var(--accent)] hover:underline">Privacy Notice</Link>.</p>
        <h1 className="text-4xl font-semibold tracking-tight">Privacy Policy</h1>
        <p className="mt-3 text-sm text-black/40">Effective date: July 7, 2026</p>
  
        <p className="mt-8 text-lg leading-relaxed text-black/60">
          This Privacy Policy explains how ProveMastery, a product of Pyrigen Incorporated (&quot;Pyrigen,&quot; &quot;we,&quot; &quot;us&quot;), collects, uses, and protects your information on this website.
        </p>
  
        <h2 className="mt-12 text-xl font-semibold tracking-tight">Information We Collect</h2>
        <ul className="mt-4 space-y-3 text-black/60">
          <li><span className="font-medium text-black/80">Waitlist email.</span> If you join our waitlist, we collect the email address you provide so we can notify you about early access and launch.</li>
        </ul>
  
        <h2 className="mt-12 text-xl font-semibold tracking-tight">How We Use Your Information</h2>
        <p className="mt-4 text-black/60">We use your email address solely to contact you about ProveMastery early access and launch. We do not sell your information or use it for third-party advertising.</p>
  
        <h2 className="mt-12 text-xl font-semibold tracking-tight">Service Providers</h2>
        <p className="mt-4 text-black/60">We rely on trusted third parties to operate this website. They process your information only to provide their services to us:</p>
        <ul className="mt-4 space-y-3 text-black/60">
          <li><span className="font-medium text-black/80">Formspree.</span> Processes waitlist form submissions so we receive your email address.</li>
          <li><span className="font-medium text-black/80">Vercel.</span> Hosts this website.</li>
        </ul>
  
        <h2 className="mt-12 text-xl font-semibold tracking-tight">Data Retention and Your Choices</h2>
        <p className="mt-4 text-black/60">We keep your email while you remain on our waitlist. You may request access to or deletion of your information at any time by contacting us at the email below.</p>
  
        <h2 className="mt-12 text-xl font-semibold tracking-tight">Children&apos;s Privacy</h2>
        <p className="mt-4 text-black/60">This website is not directed to children under 13, and we do not knowingly collect their information.</p>
  
        <h2 className="mt-12 text-xl font-semibold tracking-tight">Changes to This Policy</h2>
        <p className="mt-4 text-black/60">We may update this policy from time to time. Material changes will be reflected by updating the effective date above.</p>
  
        <h2 className="mt-12 text-xl font-semibold tracking-tight">Contact</h2>
        <p className="mt-4 text-black/60">Pyrigen Incorporated, a Texas corporation. Questions or requests: <a href="mailto:hello@pyrigen.com" className="text-[var(--accent)] hover:underline">hello@pyrigen.com</a></p>
  
        <p className="mt-16"><Link href="/" className="text-[var(--accent)] hover:underline">&larr; Back to ProveMastery</Link></p>
      </main>
    );
  }