import Link from "next/link";
import { Navbar } from "@/components/shell/navbar";
import { Footer } from "@/components/shell/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const tools = [
  "Sales emails & follow-ups",
  "Marketing ads + landing copy",
  "Meeting notes → action plans",
  "Support replies with tone control",
  "SOPs, checklists & templates",
  "HR docs, job specs & interviews",
];

export default function Home() {
  return (
    <div>
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-16">
        <section className="grid gap-10 md:grid-cols-2 md:items-center">
          <div>
            <h1 className="text-4xl md:text-6xl font-semibold tracking-tight">
              Norova{" "}
              <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                Business AI
              </span>
              {" "}Tools
            </h1>
            <p className="mt-5 text-lg opacity-80 max-w-xl">
              One dashboard. Every AI workflow your business needs — sales, marketing, support, ops, HR — with
              subscriptions, limits, and team roles built in.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/app"><Button size="lg">Open Dashboard</Button></Link>
              <Link href="/pricing"><Button size="lg" variant="outline">View Pricing</Button></Link>
            </div>
            <p className="mt-4 text-sm opacity-60">Purple/blue premium UI • Glassmorphism • Responsive • Usage limits</p>
          </div>
          <Card className="overflow-hidden">
            <CardContent className="p-0">
              <div className="p-6 border-b border-white/10">
                <div className="text-sm opacity-70">Live Preview</div>
                <div className="mt-1 text-xl font-semibold">AI Workspace</div>
              </div>
              <div className="p-6 grid gap-3">
                {tools.map((t) => (
                  <div key={t} className="rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm opacity-90">
                    {t}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        <section id="features" className="mt-20 grid gap-4 md:grid-cols-3">
          {[
            ["Elite UI", "Glass panels, gradients, animated blobs, and a clean 2026 system."],
            ["Plans + limits", "Credits, daily caps, and requests/min throttling (Upstash optional)."],
            ["Owner + Staff", "Separate dashboards for analytics, support, and team management."],
          ].map(([title, desc]) => (
            <Card key={title}>
              <CardContent>
                <div className="text-lg font-semibold">{title}</div>
                <p className="mt-2 text-sm opacity-80">{desc}</p>
              </CardContent>
            </Card>
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
}
