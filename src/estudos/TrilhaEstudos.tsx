import { useEffect, useMemo, useState } from 'react'
import trilhaJson from './trilha.json'
import { carregarProgresso, salvarDia, type RegistroProgresso } from './progresso'
import './estudos.css'

type Fase = {
  id: string
  ordem: number
  nome: string
  semana_inicio: number
  semana_fim: number
  objetivo: string
}

type Semana = {
  id: string
  numero: number
  fase_id: string
  titulo: string
  fontes_sugeridas: string[]
  done_when: string[]
}

type Dia = {
  id: string
  semana_id: string
  semana: number
  dia: number
  fase_id: string
  trilha: string
  tipo_sessao: string
  duracao_min: number
  titulo: string
  recordar_5min: string | null
  estudar: string[]
  pratica: { titulo: string; tarefa: string; resultado_esperado: string } | null
  saida_do_dia: string
}

type Entregavel = {
  id: string
  semana_id: string
  tipo: string
  titulo: string
}

const trilha = trilhaJson as unknown as {
  meta: { nome: string; descricao: string }
  fases: Fase[]
  semanas: Semana[]
  dias: Dia[]
  entregaveis: Entregavel[]
}

const rotuloTrilha: Record<string, string> = {
  tronco: 'tronco',
  seguranca: 'segurança',
  produto: 'produto',
  revisao: 'revisão',
}

function BarraProgresso({ feitos, total, rotulo }: { feitos: number; total: number; rotulo: string }) {
  const percentual = total === 0 ? 0 : Math.round((feitos / total) * 100)
  return (
    <div className="estudos-barra" role="progressbar" aria-valuenow={percentual} aria-valuemin={0} aria-valuemax={100} aria-label={rotulo}>
      <div className="estudos-barra-preenchimento" style={{ width: `${percentual}%` }} />
    </div>
  )
}

export default function TrilhaEstudos() {
  const [progresso, setProgresso] = useState<Map<string, RegistroProgresso>>(new Map())
  const [carregado, setCarregado] = useState(false)
  const [semanaAberta, setSemanaAberta] = useState<string | null>(null)

  useEffect(() => {
    carregarProgresso()
      .then((registros) => {
        setProgresso(registros)
        const primeiroPendente = trilha.dias.find((dia) => !registros.get(dia.id)?.concluido)
        setSemanaAberta(primeiroPendente?.semana_id ?? trilha.semanas[0]?.id ?? null)
      })
      .catch(() => setSemanaAberta(trilha.semanas[0]?.id ?? null))
      .finally(() => setCarregado(true))
  }, [])

  const totalDias = trilha.dias.length
  const diasFeitos = useMemo(
    () => trilha.dias.filter((dia) => progresso.get(dia.id)?.concluido).length,
    [progresso],
  )
  const percentualGeral = totalDias === 0 ? 0 : Math.round((diasFeitos / totalDias) * 100)
  const proximoDia = trilha.dias.find((dia) => !progresso.get(dia.id)?.concluido)

  async function alternarDia(dia: Dia, concluido: boolean) {
    const registro = await salvarDia(dia.id, concluido)
    setProgresso((anterior) => new Map(anterior).set(dia.id, registro))
  }

  function irParaProximoDia() {
    if (!proximoDia) return
    setSemanaAberta(proximoDia.semana_id)
    requestAnimationFrame(() => {
      document.getElementById(`dia-${proximoDia.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    })
  }

  return (
    <main className="estudos">
      <header className="estudos-cabecalho">
        <a className="estudos-voltar" href="#topo">
          ← voltar ao portfólio
        </a>
        <p className="eyebrow">trilha de estudos</p>
        <h1>Engenharia de Software, Arquitetura e IA aplicada</h1>
        <p className="estudos-descricao">{trilha.meta.descricao}</p>
        <p className="estudos-explicacao">
          Esta é a trilha de estudos que eu criei pra mim — Engenharia de Software e AI
          Engineer, dia a dia. Você pode acompanhar daqui também: marque os dias conforme
          for estudando. Seu progresso fica salvo no seu navegador, no IndexedDB, sem conta
          e sem servidor — se limpar os dados do site ou trocar de navegador ou aparelho,
          ele some.
        </p>

        <div className="estudos-resumo">
          <div className="estudos-resumo-numeros">
            <p>
              <strong>{percentualGeral}%</strong>
              <span>da trilha</span>
            </p>
            <p>
              <strong>
                {diasFeitos}/{totalDias}
              </strong>
              <span>dias concluídos</span>
            </p>
            <p>
              <strong>24</strong>
              <span>semanas · 6 fases</span>
            </p>
          </div>
          <BarraProgresso feitos={diasFeitos} total={totalDias} rotulo="Progresso geral da trilha" />
          {proximoDia ? (
            <button type="button" className="estudos-continuar" onClick={irParaProximoDia}>
              Continuar: semana {proximoDia.semana}, dia {proximoDia.dia} — {proximoDia.titulo} →
            </button>
          ) : (
            carregado && <p className="estudos-concluida">Trilha concluída. 🎉</p>
          )}
        </div>
      </header>

      {trilha.fases.map((fase) => {
        const diasDaFase = trilha.dias.filter((dia) => dia.fase_id === fase.id)
        const feitosDaFase = diasDaFase.filter((dia) => progresso.get(dia.id)?.concluido).length
        const semanasDaFase = trilha.semanas.filter((semana) => semana.fase_id === fase.id)

        return (
          <section key={fase.id} className="estudos-fase" aria-labelledby={`fase-${fase.id}`}>
            <header className="estudos-fase-cabecalho">
              <p className="estudos-fase-selo">
                fase {fase.ordem} · semanas {fase.semana_inicio}–{fase.semana_fim}
              </p>
              <h2 id={`fase-${fase.id}`}>{fase.nome}</h2>
              <p>{fase.objetivo}</p>
              <div className="estudos-fase-progresso">
                <BarraProgresso feitos={feitosDaFase} total={diasDaFase.length} rotulo={`Progresso da fase ${fase.ordem}`} />
                <span>
                  {feitosDaFase}/{diasDaFase.length} dias
                </span>
              </div>
            </header>

            {semanasDaFase.map((semana) => {
              const diasDaSemana = trilha.dias.filter((dia) => dia.semana_id === semana.id)
              const feitosDaSemana = diasDaSemana.filter((dia) => progresso.get(dia.id)?.concluido).length
              const entregaveis = trilha.entregaveis.filter((item) => item.semana_id === semana.id)
              const aberta = semanaAberta === semana.id
              const semanaCompleta = feitosDaSemana === diasDaSemana.length && diasDaSemana.length > 0

              return (
                <article key={semana.id} className={`estudos-semana${semanaCompleta ? ' is-completa' : ''}`}>
                  <button
                    type="button"
                    className="estudos-semana-botao"
                    aria-expanded={aberta}
                    onClick={() => setSemanaAberta(aberta ? null : semana.id)}
                  >
                    <span className="estudos-semana-numero">{String(semana.numero).padStart(2, '0')}</span>
                    <span className="estudos-semana-titulo">
                      <strong>{semana.titulo}</strong>
                      <span>
                        {feitosDaSemana}/{diasDaSemana.length} dias{semanaCompleta ? ' · concluída ✓' : ''}
                      </span>
                    </span>
                    <span className="estudos-semana-seta" aria-hidden="true">
                      {aberta ? '−' : '+'}
                    </span>
                  </button>
                  <BarraProgresso feitos={feitosDaSemana} total={diasDaSemana.length} rotulo={`Progresso da semana ${semana.numero}`} />

                  {aberta && (
                    <div className="estudos-semana-corpo">
                      <div className="estudos-dias">
                        {diasDaSemana.map((dia) => {
                          const concluido = Boolean(progresso.get(dia.id)?.concluido)
                          return (
                            <article key={dia.id} id={`dia-${dia.id}`} className={`estudos-dia${concluido ? ' is-concluido' : ''}`}>
                              <label className="estudos-dia-check">
                                <input
                                  type="checkbox"
                                  checked={concluido}
                                  onChange={(evento) => alternarDia(dia, evento.target.checked)}
                                />
                                <span className="estudos-check-caixa" aria-hidden="true">
                                  {concluido ? '✓' : ''}
                                </span>
                                <span className="estudos-dia-titulo">
                                  <strong>
                                    Dia {dia.dia} — {dia.titulo}
                                  </strong>
                                  <span>
                                    {rotuloTrilha[dia.trilha] ?? dia.trilha} · {dia.duracao_min} min
                                  </span>
                                </span>
                              </label>

                              {dia.recordar_5min && (
                                <p className="estudos-dia-recordar">
                                  <strong>Recordar (5 min):</strong> {dia.recordar_5min}
                                </p>
                              )}
                              <ul>
                                {dia.estudar.map((item) => (
                                  <li key={item}>{item}</li>
                                ))}
                              </ul>
                              {dia.pratica && (
                                <>
                                  <p>
                                    <strong>Prática — {dia.pratica.titulo}:</strong> {dia.pratica.tarefa}
                                  </p>
                                  <p>
                                    <strong>Resultado esperado:</strong> {dia.pratica.resultado_esperado}
                                  </p>
                                </>
                              )}
                              <p className="estudos-dia-saida">
                                <strong>Saída do dia:</strong> {dia.saida_do_dia}
                              </p>
                            </article>
                          )
                        })}
                      </div>

                      <div className="estudos-semana-extra">
                        <div>
                          <h3>Done when</h3>
                          <ul>
                            {semana.done_when.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        </div>
                        {entregaveis.length > 0 && (
                          <div>
                            <h3>Entregáveis</h3>
                            <ul>
                              {entregaveis.map((item) => (
                                <li key={item.id}>
                                  <span className="estudos-entregavel-tipo">{item.tipo}</span> {item.titulo}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {semana.fontes_sugeridas.length > 0 && (
                          <div>
                            <h3>Fontes sugeridas</h3>
                            <ul>
                              {semana.fontes_sugeridas.map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </article>
              )
            })}
          </section>
        )
      })}
    </main>
  )
}
