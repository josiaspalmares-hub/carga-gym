import { cn } from '@/lib/utils'

// Logo de CARGA: barra con discos (la carga) + nombre. Es el mismo en cabecera y pie.
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2', className)}>
      <svg aria-hidden="true" viewBox="0 0 44 24" className="h-[0.8em] w-auto shrink-0">
        <rect x="0" y="9" width="44" height="6" rx="1" fill="currentColor" />
        <rect x="6" y="2" width="5" height="20" rx="1.5" fill="var(--color-senal)" />
        <rect x="12.5" y="5" width="3.5" height="14" rx="1" fill="var(--color-senal)" />
        <rect x="33" y="5" width="3.5" height="14" rx="1" fill="var(--color-senal)" />
        <rect x="38" y="2" width="5" height="20" rx="1.5" fill="var(--color-senal)" />
      </svg>
      <span className="titular">CARGA</span>
    </span>
  )
}
