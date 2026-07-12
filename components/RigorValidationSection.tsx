import Reveal from "./Reveal";

const cards = [
  {
    title: "A closed mastery loop",
    body: "Assess, generate, train, reinforce, reassess, and prove, one continuous system where every stage feeds the next. Most tools own a single step. We own the whole loop, which is what turns learning into measurable mastery.",
  },
  {
    title: "Grounded in neuroscience",
    body: "Built on active recall, spaced repetition, and the testing effect, and engineered around the forgetting curve, so the system does not just teach. It actively maintains mastery over time and resurfaces knowledge before it fades.",
  },
  {
    title: "Evidence-first assessment",
    body: "Every assessment and every AI grade is anchored to a clear standard and preserved as a traceable record. Nothing is a black box, because every result has a rationale behind it.",
  },
  {
    title: "Defensible, multi-dimensional scoring",
    body: "Mastery is measured across several dimensions of evidence, not a single test score, distinguishing genuine, durable capability from lucky guesses or shallow recall.",
  },
  {
    title: "An enforced proof standard",
    body: "The system will not declare mastery on thin evidence. It requires a sufficiency threshold before making a claim, so a mastered result actually means something.",
  },
  {
    title: "Honest confidence, not false certainty",
    body: "Every result carries a confidence range, so learners, employers, and auditors can see exactly how sure the system is, never more and never less.",
  },
  {
    title: "Adjustable rigor for high-stakes work",
    body: "Organizations can raise the standard for regulated or safety-critical training such as compliance, healthcare, and aviation, and the system tightens its evidence requirements accordingly.",
  },
  {
    title: "AI validated against human experts",
    body: "This is our signature difference. We do not just trust the AI's grading, we measure it. The platform lets human experts grade the same work and quantifies how closely the AI agrees with them, so our claims are auditable, not just asserted.",
  },
  {
    title: "Scoring that checks itself",
    body: "Two independent methods compute every mastery score and must agree before a result stands. If they ever diverge, the system flags it instead of quietly averaging the difference. It is the same discipline auditors use, with no single source of truth grading its own work.",
  },
  {
    title: "Reproducible, and continuously proven",
    body: "Consistency is not a promise here, it is tested around the clock. The same evidence always produces the same result, and the system automatically re-verifies its own scoring on every release. It continuously challenges its own grading with adversarial cases designed to trip it up, and hardens against any it finds, so the checks keep catching real problems rather than rubber-stamping them. Reproducibility you can audit, not just take on faith.",
  },
  {
    title: "It grows harder to fool over time",
    body: "The system gets sharper, not staler. We stress-test our own grading with deliberately tricky answers, the kind designed to slip past an AI. When we find a soft spot, we tighten the grading and add the case to a permanent library of challenges the system must keep passing. Every real-world edge case makes the next learner's result more trustworthy. Most AI tools quietly drift. Ours is engineered to improve.",
  },
  {
    title: "A human is always one click away",
    body: "AI does the work, and humans stay in charge. If a learner ever feels a response missed the mark or a grade was off, one click sends it to a human expert for review, with no penalty and never a silent change to their score. Those reviews also feed back in, making the system stronger. Real oversight, built in rather than bolted on.",
  },
];

export default function RigorValidationSection() {
  return (
    <section className="bg-[var(--bg-muted)] px-6 py-32">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <div className="text-center">
            <p className="text-sm uppercase tracking-[0.2em] text-[var(--accent)]">Rigor &amp; Validation</p>
            <h2 className="mt-4 text-[clamp(1.6rem,3.5vw,2.5rem)] font-semibold tracking-tight">
              The only system that proves mastery, and proves itself.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-black/60">
              Anyone can deliver content or run a quiz. ProveMastery closes the entire loop with scientific and statistical rigor, and it is the only learning system we know of that validates its own AI against human experts.
            </p>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          {cards.map((card) => (
            <Reveal key={card.title}>
              <article className="h-full rounded-2xl bg-white p-8 shadow-[0_8px_40px_rgba(0,0,0,0.05)]">
                <h3 className="text-xl font-semibold">{card.title}</h3>
                <p className="mt-2 leading-relaxed text-black/60">{card.body}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mx-auto mt-16 max-w-3xl text-center text-lg font-medium leading-relaxed text-black/75">
            Each of these on its own is hard. Together, they only work as a system, and that system is the moat. ProveMastery is, to our knowledge, the only agentic learning platform that both proves human mastery and maintains it over time, while holding its own AI to a measurable human standard.
          </p>
          <p className="mt-8 text-center">
            <a
              href="#waitlist"
              className="text-lg font-medium text-[var(--accent)] hover:underline"
            >
              Prove what you know. →
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
