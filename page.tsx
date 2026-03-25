import Link from 'next/link';
import TopNav from './components/TopNav';
import AgentPipeline from './components/AgentPipeline';

export default function Home() {
  return (
    <div className="min-h-screen px-6 pb-16 pt-4">
      <TopNav />

      <main className="mx-auto mt-6 max-w-7xl space-y-8">
        <section className="glass-card p-8">
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="space-y-5">
              <p className="text-sm uppercase tracking-wider text-cyan-300">AI content & workflow orchestration</p>
              <h1 className="text-4xl font-black tracking-tight text-white sm:text-6xl">AI Agents That Turn Briefs Into Viral Posts</h1>
              <p className="text-lg text-slate-300">8-agent pipeline (RAG, strategy, compliance, engagement, localization, formatting, human review) built for LinkedIn + Instagram scale.</p>
              <div className="flex flex-wrap gap-3">
                <Link href="/generate" className="rounded-xl bg-gradient-to-r from-cyan-400 to-teal-400 px-6 py-3 font-semibold text-slate-950 shadow-glow transition hover:scale-[1.02]">Get Started Free</Link>
                <Link href="/dashboard" className="rounded-xl border border-cyan-500/35 px-6 py-3 text-cyan-100 hover:bg-white/10">View Demo Dashboard</Link>
              </div>
            </div>

            <div className="space-y-4">
              <AgentPipeline />
              <div className="glass-card p-4 text-sm text-slate-300">
                <p>Trusted by:</p>
                <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-slate-400">
                  <span className="rounded-md bg-white/5 px-3 py-1">LinkedIn</span>
                  <span className="rounded-md bg-white/5 px-3 py-1">Instagram</span>
                  <span className="rounded-md bg-white/5 px-3 py-1">Groq</span>
                  <span className="rounded-md bg-white/5 px-3 py-1">AWS</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="glass-card p-6">
          <h2 className="mb-4 text-2xl font-bold">Core Features</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {['RAG Knowledge', 'Strategy Builder', 'Compliance Engine', 'Engagement Scoring', 'Locale Intelligence', 'Post Formatter'].map((feature) => (
              <div key={feature} className="glass-card p-4">
                <p className="text-sm text-cyan-100">{feature}</p>
                <p className="text-slate-300 text-sm mt-1">Premium AI workflows with real-time pipeline insights and actionable outputs.</p>
              </div>
            ))}
          </div>
        </section>

        <section className="glass-card p-6">
          <h2 className="mb-4 text-2xl font-bold">Customer Voiced Growth</h2>
          <div className="space-y-4">
            {['“Our team hit 2.4x engagement in two weeks”', '“Compliance is finally a feature, not a risk”', '“We drop briefs and get ready-to-publish posts”'].map((text) => (
              <blockquote key={text} className="rounded-xl border border-white/10 p-4 text-slate-300">{text}</blockquote>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
