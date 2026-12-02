import { COACHES, GYM, HORARIO } from '@/datos'
import { Logo } from '@/components/Logo'

export function Coaches() {
  return (
    <section id="coaches" className="bg-hueso-2 py-16 md:py-24" aria-labelledby="coaches-titulo">
      <div className="contenedor">
        <h2 id="coaches-titulo" className="titular text-5xl md:text-6xl">Quién te entrena</h2>
        <p className="mt-3 max-w-xl text-gris">Siempre hay un entrenador en la sala de pesas. Pregúntale lo que quieras: está para eso.</p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {COACHES.map((c) => (
            <article key={c.nombre}>
              <img
                src={`/img/${c.foto}-640.webp`}
                width={640}
                height={480}
                loading="lazy"
                alt={`Clase de ${c.rol.toLowerCase()} en CARGA`}
                className="aspect-[4/3] w-full rounded-[var(--radius-tarjeta)] object-cover"
              />
              <h3 className="titular mt-4 text-3xl">{c.nombre}</h3>
              <p className="font-semibold">{c.rol}</p>
              <p className="mt-1 text-gris">{c.texto}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

const PREGUNTAS = [
  { p: '¿Cómo es la clase de prueba?', r: 'Nos escribes por WhatsApp, eliges la clase y vienes. Es gratis, una vez por persona. Te recibimos 10 minutos antes para mostrarte el gimnasio.' },
  { p: '¿Qué tengo que llevar?', r: 'Ropa cómoda, zapatos deportivos, toalla y agua. Para boxeo prestamos guantes, pero si tienes vendas, mejor.' },
  { p: '¿Hay estacionamiento?', r: 'Sí, en el sótano del edificio y es gratis mientras entrenas. También estamos a 5 cuadras del metro Altamira.' },
  { p: '¿Puedo congelar el plan?', r: 'Sí, hasta 15 días al mes si viajas o te enfermas. Solo avísanos por WhatsApp antes.' },
  { p: '¿Abren en feriados?', r: 'Sí, con horario de domingo (8:00 a. m. a 1:00 p. m.). Lo avisamos en Instagram unos días antes.' },
  { p: '¿Hay duchas y lockers?', r: 'Sí. Hay duchas con agua caliente y lockers; trae tu candado. Las toallas las llevas tú.' },
  { p: '¿Puedo pagar en bolívares?', r: 'Sí, a la tasa del BCV del día, por pago móvil o transferencia. También aceptamos Zelle y efectivo en dólares.' },
  { p: '¿Hay clases para menores de edad?', r: 'Desde los 16 años con autorización de un representante. Para menores de esa edad, consúltanos por WhatsApp.' },
  { p: '¿Nunca he ido a un gimnasio, puedo empezar?', r: 'Claro. Empiezas con una evaluación y una rutina de primera semana. El plan Con entrenador es el más cómodo para arrancar.' },
]

export function Preguntas() {
  return (
    <section id="preguntas" className="contenedor grid gap-8 py-16 md:py-24 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16" aria-labelledby="preguntas-titulo">
      <h2 id="preguntas-titulo" className="titular text-5xl md:text-6xl">Lo que más preguntan</h2>
      <div className="border-t border-grafito">
        {PREGUNTAS.map((x) => (
          <details key={x.p} className="group border-b border-grafito/15">
            <summary className="flex min-h-[56px] cursor-pointer list-none items-center justify-between gap-6 py-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
              {x.p}
              <span aria-hidden="true" className="titular text-3xl leading-none transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="max-w-2xl pb-5 text-gris">{x.r}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export function Ubicacion() {
  return (
    <section id="ubicacion" className="bg-grafito py-16 text-hueso md:py-24" aria-labelledby="ubicacion-titulo">
      <div className="contenedor grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 id="ubicacion-titulo" className="titular text-5xl md:text-6xl">Dónde estamos</h2>
          <p className="mt-4 text-lg">{GYM.direccion}</p>
          <p className="mt-1 text-hueso/75">Estacionamiento gratis en el sótano · 5 cuadras del metro Altamira</p>
          <table className="mt-8 w-full max-w-md text-left">
            <caption className="solo-lector">Horario del gimnasio</caption>
            <tbody>
              {HORARIO.map((h) => (
                <tr key={h.dias} className="border-b border-hueso/15">
                  <th scope="row" className="py-3 pr-6 font-semibold">{h.dias}</th>
                  <td className="py-3 text-hueso/80">{h.horas}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <a className="boton boton--senal mt-8" href={GYM.como_llegar} target="_blank" rel="noopener">Cómo llegar</a>
        </div>
        <iframe
          title="Mapa de la ubicación de CARGA en Los Palos Grandes"
          src="https://www.openstreetmap.org/export/embed.html?bbox=-66.8501%2C10.4965%2C-66.8399%2C10.5029&layer=mapnik&marker=10.4997%2C-66.8450"
          loading="lazy"
          className="aspect-[4/3] w-full rounded-[var(--radius-tarjeta)] lg:aspect-auto lg:h-full lg:min-h-[420px]"
        />
      </div>
    </section>
  )
}

export function Pie() {
  return (
    <footer className="bg-grafito-2 text-hueso">
      <div className="contenedor grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo className="text-5xl" />
          <p className="mt-3 max-w-sm text-hueso/75">Gimnasio en Los Palos Grandes. Pesas, cardio, boxeo y clases con entrenador, con un solo pase.</p>
          <p className="mt-5 flex items-center gap-3 text-hueso/85">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" /></svg>
            @carga.gym <span className="text-sm text-hueso/55">(usuario de muestra)</span>
          </p>
        </div>
        <nav aria-label="Enlaces del pie">
          <p className="font-semibold">Entrena</p>
          <ul className="mt-3 grid gap-2 text-hueso/80">
            <li><a className="hover:underline" href="#horario">Horario de clases</a></li>
            <li><a className="hover:underline" href="#planes">Planes y precios</a></li>
            <li><a className="hover:underline" href="#areas">Áreas</a></li>
            <li><a className="hover:underline" href="#coaches">Entrenadores</a></li>
            <li><a className="hover:underline" href="#preguntas">Preguntas</a></li>
          </ul>
        </nav>
        <div>
          <p className="font-semibold">Visítanos</p>
          <p className="mt-3 text-hueso/80">{GYM.direccion}</p>
          <p className="mt-2 text-hueso/80">{HORARIO[0].dias}: {HORARIO[0].horas}</p>
          <a className="boton boton--senal mt-5" href={GYM.como_llegar} target="_blank" rel="noopener">Cómo llegar</a>
        </div>
      </div>
      <div className="border-t border-hueso/10">
        <div className="contenedor grid gap-3 py-6 text-sm text-hueso/65 md:grid-cols-[1fr_auto] md:items-center">
          <p>
            <strong className="text-hueso">Proyecto de muestra.</strong> CARGA es un gimnasio ficticio hecho por{' '}
            <a className="underline underline-offset-2" href="https://josias-palmares.vercel.app" target="_blank" rel="noopener">Josías Palmares</a>{' '}
            para su portafolio. Nombres, precios, horarios y dirección son de ejemplo. Fotos: <a className="underline" href="https://www.pexels.com" target="_blank" rel="noopener">Pexels</a> · Mapa: <a className="underline" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>
          </p>
          <a className="underline-offset-4 hover:underline" href="/privacidad.html">Privacidad</a>
        </div>
      </div>
    </footer>
  )
}
