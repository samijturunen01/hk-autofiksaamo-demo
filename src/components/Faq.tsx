import { Plus } from 'lucide-react'
import type { Faq as FaqItem } from '../data/services'

/** Native <details> accordion – keyboard and screen reader support for free. */
export function Faq({ items, className = '' }: { items: readonly FaqItem[]; className?: string }) {
  return (
    <div className={`faq border-t border-line ${className}`}>
      {items.map((f) => (
        <details key={f.question} className="border-b border-line">
          <summary className="flex min-h-16 items-center justify-between gap-6 py-4 text-left font-display text-[1.2rem] font-bold italic sm:text-[1.35rem]">
            {f.question}
            <span className="faq-icon grid size-9 flex-none place-items-center rounded-full bg-sign text-blue">
              <Plus aria-hidden="true" className="size-5" strokeWidth={2.4} />
            </span>
          </summary>
          <p className="max-w-3xl pb-6 text-steel">{f.answer}</p>
        </details>
      ))}
    </div>
  )
}
