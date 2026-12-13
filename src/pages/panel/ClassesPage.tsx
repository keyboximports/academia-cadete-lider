import SampleDataNotice from '@/components/SampleDataNotice'

const classes = [
  { day: 'Lunes', time: '06:00 – 08:00', name: 'Circuito de instrucción', place: 'Campo' },
  { day: 'Martes', time: '16:00 – 18:00', name: 'Razonamiento matemático', place: 'Aula 1' },
  { day: 'Miércoles', time: '06:00 – 08:00', name: 'Resistencia', place: 'Pista' },
  { day: 'Jueves', time: '16:00 – 18:00', name: 'Cultura general', place: 'Aula 1' },
  { day: 'Viernes', time: '06:00 – 08:00', name: 'Barras y obstáculos', place: 'Campo' },
  { day: 'Sábado', time: '07:00 – 10:00', name: 'Simulacro integral', place: 'Campo y aula' },
]

export default function ClassesPage() {
  return (
    <>
      <h1 className="mb-6 font-display text-5xl uppercase text-verde">Mis clases</h1>
      <SampleDataNotice />
      <ul className="divide-y-2 divide-arena border-y-2 border-arena">
        {classes.map((item) => (
          <li key={item.day} className="grid gap-1 py-4 sm:grid-cols-[8rem_10rem_1fr_auto]">
            <span className="font-display text-2xl uppercase text-verde">{item.day}</span>
            <span className="font-semibold">{item.time}</span>
            <span>{item.name}</span>
            <span className="w-fit bg-arena px-3 text-sm font-semibold">{item.place}</span>
          </li>
        ))}
      </ul>
    </>
  )
}
