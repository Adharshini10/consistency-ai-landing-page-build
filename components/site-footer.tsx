import { Logo } from '@/components/logo'
import { navLinks } from '@/lib/nav'

export function SiteFooter() {
  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 py-14 sm:px-6">
        <p className="max-w-2xl text-balance text-2xl font-medium leading-snug text-ink-foreground sm:text-3xl">
          Every developer starts somewhere.{' '}
          <span className="text-accent">Keep going.</span>
        </p>
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="flex flex-col gap-3">
            <Logo tone="dark" />
            <p className="font-mono text-sm text-ink-foreground/70">
              Learn. Practice. Improve. Repeat.
            </p>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-3">
              {[...navLinks, { href: '#register', label: 'Register' }].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-ink-foreground/75 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="border-t border-ink-foreground/10 pt-6 text-sm text-ink-foreground/60">
          © {new Date().getFullYear()} Consistency.AI. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
