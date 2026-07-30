import { useEffect, useRef, useState } from 'react'
import { Github } from '@/components/icons/github'
import erpOspedalieroImg from '@/assets/projects/erp-ospedaliero.avif'
import applicativoEsgImg from '@/assets/projects/applicativo-esg.webp'
import regioneLombardiaImg from '@/assets/projects/regione-lombardia.jpg'

const PROJECTS = [
  {
    title: 'ERP ospedaliero',
    desc: 'Modulo HR per la gestione del personale.',
    tags: ['JSP', 'Java', 'Oracle'],
    image: erpOspedalieroImg,
    client: 'Azienda Ospedaliera Regionale',
    duration: '8 mesi',
    role: 'Sviluppo full stack del modulo HR',
    challenge:
      'Digitalizzare processi HR gestiti manualmente su carta e fogli Excel, riducendo errori e tempi di elaborazione per oltre 2.000 dipendenti.',
    result:
      'Riduzione del 60% dei tempi di gestione presenze e ferie, con un sistema di approvazione digitale adottato da tutti i reparti.',
  },
  {
    title: 'Applicativo ESG',
    desc: 'Applicazione web per la gestione delle performance ESG di BPM e Intesa San Paolo.',
    tags: ['React', 'Spring Boot', 'PostgreSQL'],
    image: applicativoEsgImg,
    client: 'BPM Group · Intesa Sanpaolo',
    duration: '10 mesi',
    role: 'Sviluppo frontend e integrazione API',
    challenge:
      'Centralizzare la raccolta e il monitoraggio di indicatori ESG provenienti da fonti eterogenee, in linea con le nuove normative europee.',
    result:
      'Dashboard unica per il reporting ESG di gruppo, con generazione automatica dei report trimestrali e -40% di tempo impiegato dagli analisti.',
  },
  {
    title: 'Regione Lombardia',
    desc: 'Applicazione web per la gestione dei servizi regionali con viewer grafico.',
    tags: ['Angular', 'Spring Boot', 'Oracle'],
    image: regioneLombardiaImg,
    client: 'Regione Lombardia',
    duration: '12 mesi',
    role: 'Sviluppo full stack e viewer cartografico',
    challenge:
      'Fornire ai cittadini un accesso unificato ai servizi regionali con visualizzazione geografica dei dati territoriali.',
    result:
      'Piattaforma utilizzata da oltre 50 enti locali, con viewer grafico che ha semplificato la consultazione dei dati territoriali del 70%.',
  },
]

type Metric = { opacity: number; translateY: number }
const DEFAULT_METRIC: Metric = { opacity: 1, translateY: 0 }

export default function Progetti() {
  const mainRef = useRef<HTMLElement>(null)
  const sectionRefs = useRef<(HTMLElement | null)[]>([])
  const rafRef = useRef<number | null>(null)

  const [mainMetric, setMainMetric] = useState<Metric>({ opacity: 1, translateY: 0 })
  const [sectionMetrics, setSectionMetrics] = useState<Metric[]>([])
  const [atBottom, setAtBottom] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (rafRef.current) return
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null
        const vh = window.innerHeight
        const compute = (el: HTMLElement | null): Metric => {
          if (!el) return { opacity: 1, translateY: 0 }
          const top = el.getBoundingClientRect().top
          const progress = Math.max(-1, Math.min(1, top / vh))
          return { opacity: Math.max(0, 1 - Math.abs(progress) * 1.4), translateY: progress * 90 }
        }
        const doc = document.documentElement
        setMainMetric(compute(mainRef.current))
        setSectionMetrics(sectionRefs.current.map(compute))
        setAtBottom(window.scrollY + window.innerHeight >= doc.scrollHeight - 100)
      })
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => {
      window.removeEventListener('scroll', handleScroll)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  const scrollToProject = (i: number) => {
    const el = sectionRefs.current[i]
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY - 72
    window.scrollTo({ top, behavior: 'smooth' })
  }

  return (
    <>
      <main
        ref={mainRef}
        className="min-h-screen px-12 pt-[140px] pb-20"
        style={{
          opacity: mainMetric.opacity,
          transform: `translateY(${mainMetric.translateY}px)`,
          transition: 'opacity 0.1s linear, transform 0.1s linear',
          scrollSnapAlign: 'start',
          scrollSnapStop: 'always',
        }}
      >
        <div className="mx-auto max-w-5xl">
          <h1 className="text-4xl font-semibold tracking-tight text-foreground">Progetti</h1>
          <p className="mt-3 mb-12 max-w-lg text-base text-muted-foreground">
            Una selezione di progetti recenti — dal backend all'interfaccia.
          </p>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-6">
            {PROJECTS.map((p, i) => (
              <div
                key={p.title}
                className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-shadow hover:shadow-lg hover:-translate-y-1"
              >
                <img src={p.image} alt={`Screenshot di ${p.title}`} className="h-[180px] w-full object-cover" />
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="mb-2 text-lg font-semibold text-foreground">{p.title}</h3>
                  <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {p.tags.map((t) => (
                      <span key={t} className="rounded-full bg-secondary px-2.5 py-1 font-mono text-[11px] text-secondary-foreground">
                        {t}
                      </span>
                    ))}
                  </div>
                  <button
                    onClick={() => scrollToProject(i)}
                    className="mt-auto inline-flex items-center gap-1 self-start text-sm font-medium text-primary"
                  >
                    Vedi progetto →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {PROJECTS.map((p, i) => {
        const metric = sectionMetrics[i] || DEFAULT_METRIC
        return (
          <section
            key={p.title}
            ref={(el) => { sectionRefs.current[i] = el }}
            className="flex min-h-screen items-center border-t border-border px-12 py-20"
            style={{
              opacity: metric.opacity,
              transform: `translateY(${metric.translateY}px)`,
              transition: 'opacity 0.1s linear, transform 0.1s linear',
              scrollSnapAlign: 'start',
              scrollSnapStop: 'always',
            }}
          >
            <div className="mx-auto grid w-full max-w-5xl grid-cols-2 items-center gap-16">
              <img src={p.image} alt={`Screenshot di ${p.title}`} className="w-full rounded-[20px] border border-border object-cover" />
              <div>
                <h2 className="text-4xl font-semibold tracking-tight text-foreground">{p.title}</h2>
                <div className="my-4 flex flex-wrap gap-1.5">
                  {p.tags.map((t) => (
                    <span key={t} className="rounded-full bg-secondary px-2.5 py-1 font-mono text-[11px] text-secondary-foreground">
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mb-7 grid grid-cols-2 gap-5">
                  <div>
                    <div className="mb-1 text-xs uppercase tracking-wide text-muted-foreground">Cliente</div>
                    <div className="text-sm font-medium text-foreground">{p.client}</div>
                  </div>
                  <div>
                    <div className="mb-1 text-xs uppercase tracking-wide text-muted-foreground">Durata</div>
                    <div className="text-sm font-medium text-foreground">{p.duration}</div>
                  </div>
                  <div className="col-span-2">
                    <div className="mb-1 text-xs uppercase tracking-wide text-muted-foreground">Ruolo</div>
                    <div className="text-sm font-medium text-foreground">{p.role}</div>
                  </div>
                </div>
                <div className="mb-5">
                  <h4 className="mb-2 text-sm font-semibold text-foreground">La sfida</h4>
                  <p className="text-[15px] leading-relaxed text-muted-foreground">{p.challenge}</p>
                </div>
                <div>
                  <h4 className="mb-2 text-sm font-semibold text-foreground">Il risultato</h4>
                  <p className="text-[15px] leading-relaxed text-muted-foreground">{p.result}</p>
                </div>
              </div>
            </div>
          </section>
        )
      })}

      <footer
        className="fixed inset-x-0 bottom-0 z-[15] flex items-center justify-between border-t border-border bg-background px-12 py-7"
        style={{ transform: atBottom ? 'translateY(0)' : 'translateY(100%)', transition: 'transform 0.35s ease' }}
      >
        <span className="font-mono text-[13px] text-muted-foreground">© 2026 Davide Lazzarini</span>
        <a
          href="https://github.com/kalokaghatia"
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-1.5 text-[13px] text-muted-foreground hover:text-foreground"
        >
          <Github className="size-4" />
          GitHub
        </a>
      </footer>
    </>
  )
}
