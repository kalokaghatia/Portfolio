import { Github } from '@/components/icons/github'

export default function Footer() {
  return (
    <footer className="flex items-center justify-between border-t border-border px-12 py-7">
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
  )
}
