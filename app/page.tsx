import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import RigorValidationSection from "@/components/RigorValidationSection";
import Waitlist from "@/components/Waitlist";

export default function Home() {
  const steps = [
    { n: "01", t: "Assess", d: "Pinpoint exactly what you know and where the gaps are." },
    { n: "02", t: "Generate", d: "Turn any material into targeted practice, built for your gaps." },
    { n: "03", t: "Train", d: "Active recall over passive review — the way memory actually forms." },
    { n: "04", t: "Reinforce", d: "Spaced repetition schedules each review at the perfect moment." },
    { n: "05", t: "Reassess", d: "Confirm the knowledge held, and adapt to what didn't." },
    { n: "06", t: "Prove", d: "Earn a Mastery Proof Report that verifies you can do it." },
  ];

  return (
    <main>
      <Hero />

      <section className="mx-auto max-w-3xl px-6 py-32 text-center">
        <Reveal>
          <h2 className="text-[clamp(1.75rem,4vw,3rem)] font-semibold leading-tight tracking-tight">
            You forget most of what you learn. A certificate can&apos;t tell the difference.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-black/60">
            Within weeks, most of what we study fades. And &quot;course completed&quot; proves you showed up &mdash; not that you can actually do the thing. Attendance isn&apos;t ability.
          </p>
        </Reveal>
      </section>

      <section className="bg-[var(--bg-muted)] px-6 py-32">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <p className="text-sm uppercase tracking-[0.2em] text-[var(--accent)]">Built on the science</p>
            <h2 className="mt-4 text-[clamp(1.6rem,3.5vw,2.5rem)] font-semibold tracking-tight">
              Real retention isn&apos;t rereading. It&apos;s retrieval.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-black/60">
              Decades of learning research point to the same thing: you remember what you actively recall, spaced over time. ProveMastery is built on active recall, spaced repetition, and the testing effect &mdash; so knowledge sticks instead of fading.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-32">
        <Reveal>
          <h2 className="text-center text-[clamp(1.6rem,3.5vw,2.5rem)] font-semibold tracking-tight">The mastery loop</h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-black/55">Six stages that take you from first exposure to proven capability.</p>
        </Reveal>
        <div className="mt-16 grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          {steps.map((s) => (
            <Reveal key={s.n}>
              <div className="h-full rounded-2xl bg-white p-8 shadow-[0_8px_40px_rgba(0,0,0,0.05)]">
                <p className="text-2xl font-semibold text-[var(--accent)]">{s.n}</p>
                <h3 className="mt-2 text-xl font-semibold">{s.t}</h3>
                <p className="mt-2 leading-relaxed text-black/60">{s.d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <RigorValidationSection />

      <section className="px-6 py-32">
        <div className="mx-auto max-w-4xl text-center">
          <Reveal>
            <p className="text-sm uppercase tracking-[0.2em] text-[var(--accent)]">Longitudinal insight</p>
            <h2 className="mt-4 text-[clamp(1.6rem,3.5vw,2.5rem)] font-semibold tracking-tight">
              Mastery you can watch grow.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-black/60">
              This is not a snapshot, it is a trajectory. ProveMastery can show whether knowledge is genuinely strengthening over time, not just whether someone passed on a good day.
            </p>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-black/60">
              Because some organizations are rightly cautious about long-term learner data, this is fully optional. It can be turned on or off for the whole organization or for individual programs, and it stays off until you choose otherwise. Insight when you want it, privacy by default.
            </p>
          </Reveal>
        </div>
      </section>

      <section id="proof" className="scroll-mt-24 bg-[var(--foreground)] px-6 py-32 text-center text-white">
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <p className="text-sm uppercase tracking-[0.2em] text-[var(--accent-soft)]">The difference</p>
            <h2 className="mt-4 text-[clamp(1.75rem,4vw,3rem)] font-semibold tracking-tight">
              The Mastery Proof Report
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/70">
              Not a certificate of completion &mdash; a verifiable record that you&apos;ve genuinely retained and can apply what you learned. Proof of ability, for you, your employer, or your clients.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-32">
        <Reveal>
          <h2 className="text-center text-[clamp(1.6rem,3.5vw,2.5rem)] font-semibold tracking-tight">Who it&apos;s for</h2>
        </Reveal>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl border border-black/5 bg-white p-10 text-left shadow-[0_8px_40px_rgba(0,0,0,0.04)]">
              <h3 className="text-2xl font-semibold">Learners</h3>
              <p className="mt-4 leading-relaxed text-black/60">Study anything and actually keep it. Walk away with knowledge that sticks and proof you can show.</p>
            </div>
          </Reveal>
          <Reveal>
            <div className="h-full rounded-2xl border border-black/5 bg-white p-10 text-left shadow-[0_8px_40px_rgba(0,0,0,0.04)]">
              <h3 className="text-2xl font-semibold">Teams</h3>
              <p className="mt-4 leading-relaxed text-black/60">Move past completion metrics to verified competence. Know your people can truly do the work, not just that they finished the training. Leaders get an auditable record that improves over time, with human oversight built in.</p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-[var(--bg-muted)] px-6 py-32">
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <h2 className="text-[clamp(1.75rem,4vw,3rem)] font-semibold leading-tight tracking-tight">
              Frequently asked questions
            </h2>
          </Reveal>
          <div className="mt-16 space-y-12 text-left">
            <Reveal>
              <div>
                <h3 className="text-xl font-semibold">How is ProveMastery different from other learning platforms?</h3>
                <p className="mt-4 leading-relaxed text-black/60">
                  Most tools own a single step. They deliver content, or they run a quiz. ProveMastery closes the entire loop across six stages: assess, generate, train, reinforce, reassess, and prove. The result is measurable mastery rather than course completion.
                </p>
              </div>
            </Reveal>
            <Reveal>
              <div>
                <h3 className="text-xl font-semibold">Can I trust an AI to grade?</h3>
                <p className="mt-4 leading-relaxed text-black/60">
                  You do not have to trust it on faith. ProveMastery validates its own AI against human experts, who grade the same work so the system can measure how closely the AI agrees with them. Two independent methods compute every mastery score and must agree before a result stands. And a human expert is always one click away for any learner who feels a grade missed the mark.
                </p>
              </div>
            </Reveal>
            <Reveal>
              <div>
                <h3 className="text-xl font-semibold">What science is ProveMastery built on?</h3>
                <p className="mt-4 leading-relaxed text-black/60">
                  ProveMastery is engineered around the forgetting curve, documented by Hermann Ebbinghaus in 1885, which showed that learners forget a majority of new information within days unless it is deliberately reinforced. The platform uses active recall, spaced repetition, and the testing effect to resurface knowledge before it fades.
                </p>
              </div>
            </Reveal>
            <Reveal>
              <div>
                <h3 className="text-xl font-semibold">What is the Mastery Proof Report?</h3>
                <p className="mt-4 leading-relaxed text-black/60">
                  It is an auditable record that a person genuinely knows what they claim to know, backed by evidence rather than a single test score. For anyone who has to defend a training outcome to a regulator or an auditor, that record is the point.
                </p>
              </div>
            </Reveal>
            <Reveal>
              <div>
                <h3 className="text-xl font-semibold">Does ProveMastery track learners over time?</h3>
                <p className="mt-4 leading-relaxed text-black/60">
                  Only if you choose. Longitudinal insight is fully optional, can be enabled for the whole organization or for individual programs, and stays off until you turn it on.
                </p>
              </div>
            </Reveal>
            <Reveal>
              <div>
                <h3 className="text-xl font-semibold">Who builds ProveMastery?</h3>
                <p className="mt-4 leading-relaxed text-black/60">
                  ProveMastery is built by Pyrigen Incorporated, a software studio based in Little Elm, Texas, founded by Cleven Wright.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section id="waitlist" className="scroll-mt-24 bg-[var(--bg-muted)] px-6 py-32 text-center">
        <Reveal>
          <h2 className="text-[clamp(1.75rem,4vw,3rem)] font-semibold tracking-tight">Prove what you know.</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-black/60">Join the waitlist for early access when ProveMastery launches.</p>
          <div className="mt-10"><Waitlist /></div>
        </Reveal>
      </section>

      <footer className="px-6 py-12 text-center text-sm text-black/40">
        <p>ProveMastery, a product of Pyrigen Incorporated</p>
        <p className="mt-2">
          <a href="/privacy" className="hover:text-black/70">Privacy Notice</a>
          <span className="mx-2">·</span>
          <a href="/terms" className="hover:text-black/70">Terms of Use</a>
          <span className="mx-2">·</span>
          <a href="/privacy/website" className="hover:text-black/70">Website Privacy Policy</a>
          <span className="mx-2">·</span>
          <a href="mailto:hello@pyrigen.com" className="hover:text-black/70">hello@pyrigen.com</a>
        </p>
      </footer>
    </main>
  );
}