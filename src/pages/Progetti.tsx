import { motion } from 'motion/react'

const projects = [
  { title: 'Progetto 01', desc: 'Applicazione web full stack con autenticazione, dashboard e API REST.', tags: ['React', 'Node.js', 'PostgreSQL'] },
  { title: 'Progetto 02', desc: 'Piattaforma e-commerce con pagamenti, gestione ordini e pannello admin.', tags: ['TypeScript', 'Next.js', 'Stripe'] },
  { title: 'Progetto 03', desc: 'Tool interno di automazione con integrazione API e reportistica in tempo reale.', tags: ['Node.js', 'Docker', 'Redis'] },
]

export default function Progetti() {
  return (
    <main className="min-h-screen px-12 pt-[140px] pb-20">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-4xl font-semibold tracking-tight text-foreground">Progetti</h1>
        <p className="mt-3 mb-12 max-w-lg text-base text-muted-foreground">
          Una selezione di progetti recenti — dal backend all'interfaccia.
        </p>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-lg hover:-translate-y-1"
            >
              <div className="flex h-[180px] items-center justify-center bg-[repeating-linear-gradient(45deg,var(--muted),var(--muted)_10px,var(--secondary)_10px,var(--secondary)_20px)]">
                <span className="rounded-md bg-background px-2.5 py-1 font-mono text-[11px] tracking-wide text-muted-foreground uppercase">
                  Screenshot progetto
                </span>
              </div>
              <div className="p-6">
                <h3 className="mb-2 text-lg font-semibold text-foreground">{p.title}</h3>
                <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span key={t} className="rounded-full bg-secondary px-2.5 py-1 font-mono text-[11px] text-secondary-foreground">
                      {t}
                    </span>
                  ))}
                </div>
                <a href="#" className="inline-flex items-center gap-1 text-sm font-medium text-primary">
                  Vedi progetto →
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  )
}
