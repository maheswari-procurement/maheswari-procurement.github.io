import { Building2, Megaphone, Monitor, Package, Briefcase, Truck } from 'lucide-react'
import { profile } from '../data/profileData'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

// Same order as profile.categories
const icons = [Building2, Monitor, Briefcase, Megaphone, Truck, Package]

export default function Categories() {
  return (
    <section aria-labelledby="categories-title" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <SectionHeading
        id="categories-title"
        wide
        eyebrow="Category portfolio"
        title="Category management and cross-regional sourcing"
        intro="End-to-end procurement across six indirect categories plus aviation GSE, fleet and security, sourced across PH, ID, TH, IN and VN."
      />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {profile.categories.map((c, i) => {
          const Icon = icons[i % icons.length]
          return (
            <Reveal as="li" key={c.name} delay={i * 60}>
              <div className="flex h-full gap-4 rounded-2xl border border-line bg-surface p-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-medium text-ink">{c.name}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{c.scope}</p>
                </div>
              </div>
            </Reveal>
          )
        })}
      </ul>
    </section>
  )
}
