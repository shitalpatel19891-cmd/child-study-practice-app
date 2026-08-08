import Link from "next/link";

const highlights = [
  {
    title: "Upload lesson pages",
    copy: "A parent can add photos from the phone camera, gallery, or file picker.",
  },
  {
    title: "Learn with Gujarati support",
    copy: "Simple English remains primary, with Gujarati help when a word is hard.",
  },
  {
    title: "Practice every day",
    copy: "Vocabulary, meanings, and short questions will later become daily drills.",
  },
];

const practiceSteps = [
  "Capture one page from the school lesson.",
  "Turn the page into easy words and questions.",
  "Practice offline after the first processing step.",
];

export function HomeScreen() {
  return (
    <section className="page-frame">
      <div className="page-hero">
        <p className="eyebrow">Mobile-first study help</p>
        <h1 className="hero-title">
          Lesson images become simple daily practice for your child.
        </h1>
        <p className="hero-copy">
          Built for a 7-year-old learning in English with Gujarati support
          where needed. The web app will focus on short, friendly study sessions
          instead of a heavy tutor experience.
        </p>
      </div>

      <div className="hero-layout">
        <div className="hero-card">
          <div className="hero-actions">
            <Link href="/capture" className="button button-primary">
              Start with a lesson page
            </Link>
            <Link href="/practice" className="button button-secondary">
              View practice
            </Link>
            <Link href="/progress" className="button button-ghost">
              See progress
            </Link>
          </div>

          <div className="feature-grid">
            {highlights.map((item) => (
              <article key={item.title} className="panel feature-card">
                <p className="feature-kicker">Feature</p>
                <h2 className="feature-title">{item.title}</h2>
                <p className="feature-copy">{item.copy}</p>
              </article>
            ))}
          </div>
        </div>

        <aside className="panel">
          <h2 className="panel-title">How it will work</h2>
          <ol className="list">
            {practiceSteps.map((step) => (
              <li key={step} className="list-item">
                <strong>{step}</strong>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </section>
  );
}
