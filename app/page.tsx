import Image from "next/image";
import WaitlistForm from "./waitlist-form";

const steps = [
  { title: "Tasks near you.", points: ["Food, printing, shopping and delivery", "Search or filter by category", "Fresh errands from your own campus"] },
  { title: "Skip the walk. Post the task.", points: ["Describe the errand in seconds", "Set a runner fee and item budget", "Students nearby can pick it up"] },
  { title: "Run errands, earn money.", points: ["Pick tasks that fit your day", "See the fee before you accept", "RunAm keeps a small 10% commission"] },
  { title: "Follow it to done.", points: ["Accepted, in progress, completed", "Runners share a completion update", "Owners confirm when it is done"] },
];

const tasks = [
  { icon: "🍱", title: "Get jollof rice from the cafeteria", place: "Main Cafeteria", fee: "₦500" },
  { icon: "📄", title: "Print 20 pages of lecture notes", place: "Library Print Shop", fee: "₦400" },
];

export default function Home() {
  return (
    <main>
      <header className="wrap brand">
        <Image src="/runam-app-icon.png" alt="" width={40} height={40} className="icon" />
        <strong>RunAm</strong>
        <span className="pill">COMING SOON</span>
      </header>

      <section className="wrap hero">
        <div>
          <p className="pains">Late for class? Starving? 🍱 Long print queue? 📄</p>
          <h1>Your campus, made easier.</h1>
          <p className="lede">
            Students helping students. Post an errand or earn by running one. Starting at the University of Lagos.
          </p>
          <WaitlistForm />
        </div>

        <div className="phone" aria-label="Preview of the RunAm home screen">
          <div className="screen">
            <div className="notch" />
            <b className="app-name">RunAm</b>
            <h3>Need a hand today?</h3>
            <small>📍 Your campus</small>
            <div className="search">🔍 Find food runs, printing, deliveries…</div>
            <div className="chips"><span className="on">All</span><span>Food</span><span>Printing</span><span>Delivery</span></div>
            <b>Tasks near you</b>
            {tasks.map((t) => (
              <article key={t.title}>
                <span>{t.icon}</span>
                <div><b>{t.title}</b><small>📍 {t.place}</small></div>
                <strong>{t.fee}</strong>
              </article>
            ))}
            <div className="fab">+ Post a task</div>
          </div>
        </div>
      </section>

      <section className="wrap steps">
        {steps.map((s) => (
          <div key={s.title}>
            <h2>{s.title}</h2>
            <ul>{s.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </div>
        ))}
      </section>

      <section className="wrap story">
        <div>
          <h2>See RunAm in action.</h2>
          <p className="lede">Be first in line when we launch.</p>
          <a className="cta" href="#join">Join the waitlist</a>
        </div>
        <video controls playsInline preload="metadata" poster="/runam-video-poster.jpg">
          <source src="/runam-story.mp4" type="video/mp4" />
        </video>
      </section>

      <footer className="wrap">© 2026 RunAm. Get it done, or earn by helping.</footer>
    </main>
  );
}
