import { ArrowUpRight, Clock, MapPin } from 'lucide-react'
import { Reveal } from './Reveal.jsx'
import { clinic, mapsEmbedUrl, mapsSearchUrl } from '../data/clinic.js'

export default function Location() {
  // Destaca a linha do dia atual na tabela de horários.
  const today = new Date().getDay()

  return (
    <section id="localizacao" className="bg-sand/50 py-24 lg:py-36">
      <div className="shell">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">Localização e horários</p>
          <span className="rule mt-5 mb-7" />
          <h2 className="display text-[clamp(2rem,4.2vw,3.1rem)]">
            No Largo do Machado, <em>Flamengo</em>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-7">
            <div className="h-[22rem] overflow-hidden border border-petrol/15 bg-sage-50 sm:h-[28rem] lg:h-full lg:min-h-[30rem]">
              <iframe
                title="Mapa com a localização do consultório da Dra. Isabel Lopes, no Largo do Machado, Flamengo"
                src={mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="h-full w-full grayscale-[0.35] contrast-[1.05]"
              />
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-5">
            <div className="flex flex-col gap-10">
              <div>
                <h3 className="flex items-center gap-2.5 font-display text-xl text-petrol">
                  <MapPin size={19} strokeWidth={1.6} className="text-clay" />
                  Endereço
                </h3>
                <address className="mt-4 not-italic leading-relaxed text-muted">
                  {clinic.address.line1}
                  <br />
                  {clinic.address.line2}
                  <br />
                  {clinic.address.line3}
                </address>
                <a
                  href={mapsSearchUrl}
                  target="_blank"
                  rel="noopener"
                  className="link-arrow mt-5 inline-flex"
                >
                  Abrir no Google Maps
                  <ArrowUpRight size={17} strokeWidth={1.8} />
                </a>
              </div>

              <div>
                <h3 className="flex items-center gap-2.5 font-display text-xl text-petrol">
                  <Clock size={19} strokeWidth={1.6} className="text-clay" />
                  Horário de funcionamento
                </h3>
                <table className="mt-4 w-full border-collapse text-[0.95rem]">
                  <caption className="sr-only">
                    Horário de funcionamento do consultório por dia da semana
                  </caption>
                  <tbody>
                    {clinic.hours.map((day) => {
                      const isToday = day.weekday === today
                      return (
                        <tr
                          key={day.label}
                          className={`border-b border-petrol/10 last:border-0 ${
                            isToday ? 'bg-sage-50' : ''
                          }`}
                        >
                          <th
                            scope="row"
                            className="py-2.5 pl-2 text-left font-normal text-petrol"
                          >
                            {day.label}
                            {isToday && (
                              <span className="ml-2 align-middle text-[0.6rem] uppercase tracking-[0.16em] text-clay">
                                hoje
                              </span>
                            )}
                          </th>
                          <td
                            className={`py-2.5 pr-2 text-right tabular-nums ${
                              day.closed ? 'text-muted' : 'text-ink'
                            }`}
                          >
                            {day.time}
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>

              <div>
                <h3 className="font-display text-xl text-petrol">Bairros atendidos</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {clinic.neighborhoods.map((bairro) => (
                    <li
                      key={bairro}
                      className="border border-petrol/20 px-4 py-1.5 text-[0.82rem] text-petrol"
                    >
                      {bairro}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
