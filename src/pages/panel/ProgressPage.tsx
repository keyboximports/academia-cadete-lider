import SampleDataNotice from '@/components/SampleDataNotice'

const marks = [
  { test: 'Carrera de resistencia', value: 70, detail: 'Meta: bajar 30 segundos' },
  { test: 'Barras', value: 55, detail: '6 de 11 repeticiones' },
  { test: 'Abdominales', value: 80, detail: '48 de 60 repeticiones' },
  { test: 'Razonamiento', value: 65, detail: 'Promedio de simulacros: 13/20' },
  { test: 'Cultura general', value: 75, detail: 'Promedio de simulacros: 15/20' },
]

export default function ProgressPage() {
  return (
    <>
      <h1 className="mb-6 font-display text-5xl uppercase text-verde">Mi progreso</h1>
      <SampleDataNotice />
      <ul className="grid gap-4 md:grid-cols-2">
        {marks.map((mark) => (
          <li key={mark.test} className="border-2 border-arena p-4">
            <div className="flex justify-between font-semibold">
              <span>{mark.test}</span>
              <span>{mark.value}%</span>
            </div>
            <progress
              className="meter mt-2"
              max={100}
              value={mark.value}
              aria-label={`Avance en ${mark.test}`}
            />
            <p className="mt-1 text-sm">{mark.detail}</p>
          </li>
        ))}
      </ul>
    </>
  )
}
