const items = [
  'Brotzeit ab 11 Uhr',
  'Warme Küche bis 21:30',
  'Biergarten, 40 Plätze',
  'Seit 1908 an der Marktstraße',
  'Montag Ruhetag',
  'Bad Tölz, Oberbayern',
]

export default function Marquee() {
  return (
    <div className="relative overflow-hidden border-y border-ivory/12 bg-forest py-5 text-ivory/70" aria-hidden="true">
      <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center gap-10">
            {items.map((item) => (
              <span key={item} className="flex items-center gap-10">
                <span className="font-display text-[1.0625rem] italic tracking-[0.01em]">{item}</span>
                <span className="h-1 w-1 rotate-45 bg-brass/70" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
