import SplitWords from '@/components/SplitWords'
import { pad } from '@/lib/pad'

const LINKS = [
  { label: 'ali@tewairama.digital ↗', href: 'mailto:ali@tewairama.digital' },
  { label: 'LinkedIn ↗', href: 'https://www.linkedin.com/in/tewairama-digital/' },
  { label: 'GitHub ↗', href: 'https://github.com/ali-harrison' },
  { label: 'instagram.com/tewairama.digital ↗', href: 'https://instagram.com/tewairama.digital/' },
  { label: 'CV ↗', href: '/Ali_Harrison_CV.pdf' },
]

export default function ContactPage() {
  return (
    <>
      <div className="page-head grid" data-reveal>
        <SplitWords as="h1" text="Contact" className="page-head__title" />
      </div>

      <ul className="contact-list rows">
        {LINKS.map(({ label, href }, i) => (
          <li key={href} className="contact-row grid" data-reveal>
            <span className="contact-row__index mono muted fade">{pad(i + 1)}</span>
            <a
              href={href}
              target={href.startsWith('mailto:') ? undefined : '_blank'}
              rel="noopener noreferrer"
              className="contact-row__link"
            >
              <SplitWords text={label} />
            </a>
          </li>
        ))}
      </ul>
    </>
  )
}
