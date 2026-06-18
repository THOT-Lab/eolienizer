interface Option<T extends string> {
  value: T
  label: string
}

export function SegmentedToggle<T extends string>({
  value,
  onChange,
  options,
  size = 'md',
}: {
  value: T
  onChange: (v: T) => void
  options: Option<T>[]
  size?: 'sm' | 'md'
}) {
  const pad = size === 'sm' ? 'px-3 py-1.5 text-xs' : 'px-4 py-2 text-sm'
  return (
    <div className="inline-flex rounded-xl border border-white/10 bg-ink-900/70 p-1">
      {options.map((o) => {
        const active = o.value === value
        return (
          <button
            key={o.value}
            onClick={() => onChange(o.value)}
            className={`rounded-lg font-medium transition-all ${pad} ${
              active
                ? 'bg-breeze-500/90 text-ink-950 shadow-glow'
                : 'text-slate-400 hover:text-slate-100'
            }`}
          >
            {o.label}
          </button>
        )
      })}
    </div>
  )
}
