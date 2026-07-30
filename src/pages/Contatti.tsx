import { useState, type SubmitEvent } from 'react'
import { Mail } from 'lucide-react'
import { motion } from 'motion/react'
import { Button } from '@/components/ui/button'
import { Github } from '@/components/icons/github'
import { fadeUp } from '@/lib/animations'

type FormStatus = 'idle' | 'sending' | 'success' | 'error'

export default function Contatti() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState<FormStatus>('idle')

  async function handleSubmit(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus('sending')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: import.meta.env.VITE_WEB3FORMS_KEY,
          subject: `Nuovo messaggio dal portfolio — ${form.name}`,
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      })
      const data = await res.json()
      setStatus(data.success ? 'success' : 'error')
    } catch {
      setStatus('error')
    }
  }

  return (
    <main className="min-h-screen px-12 pt-[140px] pb-20">
      <div className="mx-auto grid max-w-4xl grid-cols-[1fr_1.2fr] gap-16">
        <motion.div initial="hidden" animate="show" custom={0} variants={fadeUp}>
          <h1 className="text-4xl font-semibold tracking-tight text-foreground">Parliamone</h1>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            Rispondo entro 24 ore. Raccontami del tuo progetto.
          </p>
          <div className="mt-8 flex flex-col gap-3.5">
            <a href="mailto:davidelazza00@gmail.com" className="font-medium text-foreground">
              davidelazza00@gmail.com
            </a>
            <span className="text-sm text-muted-foreground">Italia · Disponibile da remoto</span>
          </div>
          <div className="mt-8 flex gap-3">
            <a
              href="https://github.com/kalokaghatia"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex size-[38px] items-center justify-center rounded-full border border-border text-foreground"
            >
              <Github className="size-4" />
            </a>
            <a
              href="mailto:davidelazza00@gmail.com"
              aria-label="Email"
              className="flex size-[38px] items-center justify-center rounded-full border border-border text-foreground"
            >
              <Mail className="size-4" />
            </a>
          </div>
        </motion.div>

        <motion.div initial="hidden" animate="show" custom={0.1} variants={fadeUp}>
          {status !== 'success' ? (
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] text-muted-foreground">Nome</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="h-11 rounded-[10px] border border-border bg-transparent px-3.5 text-sm text-foreground"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] text-muted-foreground">Email</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="h-11 rounded-[10px] border border-border bg-transparent px-3.5 text-sm text-foreground"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-[13px] text-muted-foreground">Messaggio</label>
                <textarea
                  required
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="resize-y rounded-[10px] border border-border bg-transparent px-3.5 py-3 text-sm text-foreground"
                />
              </div>
              <Button type="submit" size="lg" disabled={status === 'sending'} className="mt-2 h-12 rounded-2xl">
                {status === 'sending' ? 'Invio in corso…' : 'Invia messaggio'}
              </Button>
              {status === 'error' && (
                <p role="alert" className="text-sm text-destructive">
                  Non sono riuscito a inviare il messaggio. Riprova, oppure scrivimi direttamente a{' '}
                  <a href="mailto:davidelazza00@gmail.com" className="underline">davidelazza00@gmail.com</a>
                </p>
              )}
            </form>
          ) : (
            <div className="rounded-2xl border border-border p-8 text-center">
              <p className="font-medium text-foreground">Messaggio inviato ✓</p>
              <p className="mt-2 text-sm text-muted-foreground">Ti risponderò il prima possibile.</p>
            </div>
          )}
        </motion.div>
      </div>
    </main>
  )
}
