import { Link } from 'react-router-dom'
import { motion } from 'motion/react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { fadeUp } from '@/lib/animations'

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-12 pt-[120px] pb-20 text-center">
      <div className="pointer-events-none absolute -top-32 -right-32 size-[560px] rounded-full bg-primary opacity-15 blur-[90px]" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 size-[420px] rounded-full bg-primary opacity-10 blur-[90px]" />

      <motion.div
        initial="hidden"
        animate="show"
        custom={0}
        variants={fadeUp}
        className="relative z-10 inline-flex items-center gap-2 rounded-full bg-secondary px-4 py-2 font-mono text-xs tracking-wider text-secondary-foreground uppercase"
      >
        Full Stack Developer · 3 anni di esperienza
      </motion.div>

      <motion.h1
        initial="hidden"
        animate="show"
        custom={0.1}
        variants={fadeUp}
        className="relative z-10 mt-7 max-w-3xl text-[clamp(40px,6vw,72px)] leading-[1.05] font-semibold tracking-tight text-foreground"
      >
        Costruisco prodotti digitali puliti, veloci e curati nei dettagli.
      </motion.h1>

      <motion.p
        initial="hidden"
        animate="show"
        custom={0.2}
        variants={fadeUp}
        className="relative z-10 mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground"
      >
        Trasformo idee in software solido, dal backend all'interfaccia — con attenzione ai dettagli che gli utenti notano.
      </motion.p>

      <motion.div
        initial="hidden"
        animate="show"
        custom={0.3}
        variants={fadeUp}
        className="relative z-10 mt-10 flex gap-4"
      >
        <Link to="/contatti" className={cn(buttonVariants({ size: 'lg' }), 'h-12 rounded-2xl px-6')}>
          Contattami
        </Link>
        <Link
          to="/progetti"
          className={cn(buttonVariants({ variant: 'outline', size: 'lg' }), 'h-12 rounded-2xl px-6')}
        >
          Vedi i progetti
        </Link>
      </motion.div>
    </main>
  )
}
