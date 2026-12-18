import { useEffect, useState, type ReactNode } from 'react'
import TrilhaEstudos from './estudos/TrilhaEstudos'

const stack = ['Python', 'Django / DRF', 'React', 'TypeScript', 'Next.js', 'IA / RAG']

const proof = [
  { value: '+5 anos', label: 'em Saúde e Segurança do Trabalho' },
  { value: '3 anos', label: 'desenvolvendo sistemas de SST' },
  { value: 'RegTech', label: 'compliance virando software' },
]

type RotaId = 'inicio' | 'portfolio' | 'projetos' | 'estudos'

type SecaoPortfolio = 'experiencia' | 'stack' | 'metodo' | 'contato'

type Destino = { rota: RotaId; secao?: SecaoPortfolio }

const abas: { id: RotaId; rotulo: string; hash: string }[] = [
  { id: 'inicio', rotulo: 'Início', hash: '#/' },
  { id: 'portfolio', rotulo: 'Experiência & Stack', hash: '#/portfolio' },
]

const arvore: { rotulo: string; hash: string; rota: RotaId; secao?: SecaoPortfolio }[] = [
  { rotulo: 'Início', hash: '#/', rota: 'inicio' },
  { rotulo: 'Meus projetos', hash: '#/meus-projetos', rota: 'projetos' },
  { rotulo: 'Trilha de estudos — Engenharia de Software & AI Engineer', hash: '#/estudos', rota: 'estudos' },
]

function destinoDoHash(hash: string): Destino {
  switch (hash) {
    case '#/portfolio':
    case '#portfolio':
      return { rota: 'portfolio' }
    case '#/meus-projetos':
    case '#/projetos':
    case '#projetos':
      return { rota: 'projetos' }
    case '#/engenharia-ia':
    case '#engenharia-ia':
      return { rota: 'estudos' }
    case '#/experiencia':
    case '#experiencia':
      return { rota: 'portfolio', secao: 'experiencia' }
    case '#/stack':
    case '#stack':
      return { rota: 'portfolio', secao: 'stack' }
    case '#/estudos':
    case '#estudos':
      return { rota: 'estudos' }
    case '#/metodo':
    case '#metodo':
      return { rota: 'portfolio', secao: 'metodo' }
    case '#/contato':
    case '#contato':
      return { rota: 'portfolio', secao: 'contato' }
    default:
      return { rota: 'inicio' }
  }
}

const paginaAtual: Record<RotaId, string> = {
  inicio: 'Início',
  portfolio: 'Experiência & Stack',
  projetos: 'Meus projetos',
  estudos: 'Trilha de estudos',
}

function CascaWorkspace({ destino, children }: { destino: Destino; children: ReactNode }) {
  const [menuAberto, setMenuAberto] = useState(false)

  useEffect(() => {
    setMenuAberto(false)
  }, [destino])

  return (
    <div className={`workspace${destino.rota === 'inicio' ? ' is-home' : ''}`}>
      {menuAberto && (
        <button
          type="button"
          className="workspace-backdrop"
          aria-label="Fechar menu de navegação"
          onClick={() => setMenuAberto(false)}
        />
      )}

      <aside className={`workspace-sidebar${menuAberto ? ' is-open' : ''}`}>
        <p className="workspace-sidebar-title">Explore meu workspace</p>
        <nav className="workspace-tree" aria-label="Seções do portfólio">
          <p className="workspace-tree-root">victor.reginaldo/</p>
          {arvore.map((item) => {
            const ativo =
              item.rota === destino.rota &&
              (item.secao === undefined
                ? destino.secao === undefined
                : item.secao === destino.secao)
            return (
              <a
                key={item.hash}
                href={item.hash}
                className={`${ativo ? 'is-active ' : ''}${item.secao ? 'is-child' : ''}`.trim() || undefined}
                aria-current={ativo ? 'page' : undefined}
                onClick={() => setMenuAberto(false)}
              >
                <span aria-hidden="true">{ativo ? '▸' : '·'}</span>
                {item.rotulo}
              </a>
            )
          })}
        </nav>
        <p className="workspace-sidebar-meta">Uberaba, MG</p>
      </aside>

      <div className="workspace-body">
        <header className="topbar workspace-topbar">
          <button
            type="button"
            className="workspace-menu-button"
            aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuAberto}
            onClick={() => setMenuAberto((aberto) => !aberto)}
          >
            <span aria-hidden="true">{menuAberto ? '✕' : '☰'}</span>
          </button>
          <a className="brand" href="#/" aria-label="Victor Reginaldo — início">
            <span className="brand-mark">VR</span>
            <span className="brand-name">victor.reginaldo</span>
            <span className="brand-cursor" aria-hidden="true" />
          </a>
          <p className="topbar-meta workspace-role">
            Desenvolvedor Full-Stack &amp; AI Engineer
          </p>
        </header>

        <nav className="workspace-tabs" aria-label="Abas do portfólio">
          {abas.map((aba) => (
            <a
              key={aba.id}
              href={aba.hash}
              className={aba.id === destino.rota ? 'is-active' : undefined}
              aria-current={aba.id === destino.rota ? 'page' : undefined}
            >
              <span aria-hidden="true">✳</span> {aba.rotulo}
            </a>
          ))}
          <p className="workspace-tabs-breadcrumb" aria-label="Você está aqui">
            workspace pessoal /{' '}
            <span className="workspace-breadcrumb-atual">{paginaAtual[destino.rota]}</span>
          </p>
        </nav>

        <div className="page">{children}</div>
      </div>
    </div>
  )
}

function Rodape() {
  return (
  <footer className="footer">
    <div className="footer-main">
      <div className="footer-identity">
        <p className="footer-brand">
          <span className="brand-mark">VR</span>
          <span>
            victor.reginaldo
            <span className="brand-cursor" aria-hidden="true" />
          </span>
        </p>
        <p className="footer-tagline">
          Desenvolvedor Full-Stack &amp; AI Engineer. Traduzo requisitos
          regulatórios em sistemas.
        </p>
        <p className="footer-status">Uberaba, MG</p>
      </div>

      <nav className="footer-nav" aria-label="Seções do portfólio">
        <p className="footer-heading">Navegação</p>
        <a href="#/">Início</a>
        <a href="#/meus-projetos">Meus projetos</a>
        <a href="#/estudos">Trilha de estudos — Engenharia de Software &amp; AI Engineer</a>
        <a href="#/portfolio">Experiência &amp; Stack</a>
      </nav>

      <div className="footer-nav">
        <p className="footer-heading">Contato</p>
        <a
          href="https://www.linkedin.com/in/devvictor01/"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn ↗
        </a>
        <a
          href="https://github.com/victorreginaldodev"
          target="_blank"
          rel="noreferrer"
        >
          GitHub ↗
        </a>
        <a href="https://wa.me/5534996941992" target="_blank" rel="noreferrer">
          WhatsApp ↗
        </a>
        <a href="mailto:victor@victorreginaldodev.com">E-mail ↗</a>
        <a href="/curriculo-victor-reginaldo.pdf" download="curriculo-victor-reginaldo.pdf">
          Baixar CV ↓
        </a>
      </div>
    </div>

    <div className="footer-bottom">
      <p>© 2026 Victor Reginaldo</p>
      <a href="#/">Voltar ao topo ↑</a>
    </div>
  </footer>

  )
}


function SecaoInicio() {
  return (
    <div className="home">
      <section className="home-hero" aria-labelledby="hero-title">
        <div className="home-hero-copy">
          <h1 id="hero-title">Prazer, eu sou o Victor.</h1>
          <p className="home-hero-role">
            Desenvolvedor Full-Stack &amp; AI Engineer. Entendo domínios complexos
            e traduzo em sistemas.
          </p>
          <div className="actions">
            <a className="button button-primary" href="#/portfolio">
              Experiência &amp; Stack
              <span aria-hidden="true">↗</span>
            </a>
            <a
              className="button button-ghost"
              href="/curriculo-victor-reginaldo.pdf"
              download="curriculo-victor-reginaldo.pdf"
            >
              Baixar CV
              <span aria-hidden="true">↓</span>
            </a>
          </div>
          <p className="home-hero-bio">
            Nos últimos anos, apliquei isso em Saúde e Segurança do Trabalho:
            mais de 5 anos no setor, 3 deles construindo o software dele — do
            levantamento de requisitos e da modelagem ao deploy.
          </p>
          <ul className="stack" aria-label="Stack principal">
            {stack.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <dl className="proof">
            {proof.map((item) => (
              <div key={item.value}>
                <dt>{item.value}</dt>
                <dd>{item.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <figure className="home-photo">
          <img
            src="/foto-perfil.jpeg"
            alt="Foto de Victor Reginaldo"
            width="720"
            height="900"
          />
          <figcaption>
            <span className="terminal-status">
              <span className="status-dot" aria-hidden="true" />
              5 anos em SST · 3 desenvolvendo sistemas
            </span>
          </figcaption>
        </figure>
      </section>

    </div>
  )
}

// Imagem de cada projeto: para usar o screenshot real, salve o arquivo em
// public/projetos/ e passe o caminho em `src`, ex.:
// <ImagemProjeto nome="Ilumetria" src="/projetos/ilumetria.png" />
// Sem `src`, mostra o placeholder com o espaço reservado.
function ImagemProjeto({ nome, src }: { nome: string; src?: string }) {
  return (
    <figure className="project-image">
      {src ? (
        <img src={src} alt={`Tela do ${nome}`} loading="lazy" />
      ) : (
        <div className="project-image-placeholder" aria-hidden="true">
          <span className="project-image-name">{nome}</span>
          <span className="project-image-hint">imagem do projeto</span>
        </div>
      )}
    </figure>
  )
}

function SecaoProjetos() {
  return (
  <section className="projects" id="projetos" aria-labelledby="projects-title">
    <header className="section-header">
      <p className="eyebrow">01 // meus projetos</p>
      <h2 id="projects-title">Meus projetos</h2>
      <p className="section-lead">
        O core que eu construí e os produtos que rodam sobre ele.
      </p>
    </header>

    <nav className="projects-quicknav" aria-label="Índice de projetos">
      <p className="projects-quicknav-header" aria-hidden="true">
        <span>{'// índice'}</span>
        <span className="projects-quicknav-count">05 projetos</span>
      </p>
      {[
        { id: 'projeto-sst-suite', numero: '01', nome: 'SST Suite', sintese: 'o core dos produtos' },
        { id: 'projeto-ilumetria', numero: '02', nome: 'Ilumetria', sintese: 'avaliação de iluminância' },
        { id: 'projeto-ergoaep', numero: '03', nome: 'ErgoAEP', sintese: 'avaliação ergonômica preliminar' },
        { id: 'projeto-gestao-psicossocial', numero: '04', nome: 'Gestão Psicossocial', sintese: 'riscos psicossociais NR-01' },
        { id: 'projeto-sst-knowledge', numero: '05', nome: 'SST Knowledge', sintese: 'respostas com fonte da norma' },
      ].map((projeto) => (
        <button
          key={projeto.id}
          type="button"
          className="projects-quicknav-item"
          onClick={() =>
            document
              .getElementById(projeto.id)
              ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
          }
        >
          <span className="projects-quicknav-number">{projeto.numero}</span>
          <span className="projects-quicknav-text">
            <span className="projects-quicknav-name">{projeto.nome}</span>
            <span className="projects-quicknav-summary">{projeto.sintese}</span>
          </span>
          <span className="projects-quicknav-leader" aria-hidden="true" />
          <span className="projects-quicknav-arrow" aria-hidden="true">→</span>
        </button>
      ))}
    </nav>

    <article className="project-card project-featured" id="projeto-sst-suite">
      <ImagemProjeto nome="SST Suite" src="/projetos/sst-suite.png" />
      <p className="project-index">01 // projeto</p>
      <h3>SST Suite</h3>
      <p className="project-summary">
        O core que eu construí para não refazer a mesma base a cada produto.
      </p>
      <p>
        Em três anos de carreira, desenvolvi sistemas como engenheiro de
        software e também sistemas próprios. Todos repetiam a mesma base:
        contas, usuários, assinaturas, pagamentos e o cadastro das empresas
        atendidas. Em vez de reconstruir essa base em cada produto, criei o SST
        Suite: um core comum em que cada produto entra como um módulo.
      </p>
      <p>
        Um mesmo cliente pode usar mais de um produto. Sem uma base comum, ele
        precisaria cadastrar empresa, unidades, setores, cargos e GHE em cada
        sistema, trocar planilhas entre eles ou depender de integrações entre
        sistemas para manter tudo igual. No SST Suite, essa estrutura é
        cadastrada uma vez e vale para todos os produtos.
      </p>
      <p className="project-label">Arquitetura</p>
      <ul className="project-list">
        <li>
          <strong>Shared Kernel (Domain-Driven Design):</strong> o core é o
          núcleo compartilhado. Ele guarda só o que é comum a todos os
          produtos: conta, organização, usuários, assinaturas, pagamentos e a
          estrutura das empresas. Cada produto é um contexto delimitado
          (bounded context), com o próprio domínio, as próprias regras e o
          próprio schema no banco.
        </li>
        <li>
          <strong>Dependência num sentido só:</strong> o módulo depende do
          core, o core não conhece nenhum módulo e um módulo não importa outro.
          O lint barra a violação.
        </li>
        <li>
          <strong>Monólito modular:</strong> um repositório, um banco e um
          deploy, com fronteiras rígidas entre os módulos. Se um produto
          crescer mais que os outros, ele pode ser extraído como um
          microsserviço próprio sem reescrever o resto.
        </li>
        <li>
          <strong>Produto novo entra registrado, não reescrito:</strong> quem
          chega usa o login, a cobrança e o cadastro de empresas que já
          existem, e traz só a regra do seu domínio.
        </li>
      </ul>
      <p className="project-label">O que o core entrega a cada produto</p>
      <ul className="project-list">
        <li>
          <strong>Conta única:</strong> login, organização, usuários e papéis
          num lugar só.
        </li>
        <li>
          <strong>Assinaturas e pagamentos:</strong> cada produto tem seus
          planos e sua cobrança, integrados ao gateway Asaas (Pix e cartão,
          mensal ou anual).
        </li>
        <li>
          <strong>Estrutura organizacional compartilhada:</strong> empresas,
          unidades, setores, cargos e GHE, cadastrados uma vez.
        </li>
        <li>
          <strong>Isolamento por cliente:</strong> toda tabela tem dono e
          política de acesso no Postgres (RLS), com testes automatizados.
        </li>
      </ul>
      <p className="project-bridge">
        Cada produto é independente, sobre a mesma conta: o cliente assina só o
        que usa.
      </p>
      <p className="project-role">
        Papel: Arquitetura e desenvolvimento, ponta a ponta
      </p>
      <ul className="stack" aria-label="Stack do SST Suite">
        <li>React 19</li>
        <li>TypeScript</li>
        <li>Vite</li>
        <li>Tailwind CSS</li>
        <li>Supabase (Postgres, Auth, RLS, Edge Functions)</li>
        <li>Cloudflare Workers</li>
        <li>Asaas</li>
        <li>DDD</li>
        <li>Monólito modular</li>
      </ul>
    </article>

    <div className="modules-grid">
      <article className="project-card" id="projeto-ilumetria">
        <ImagemProjeto nome="Ilumetria" src="/projetos/ilumetria.png" />
        <p className="project-index">02 // projeto</p>
        <h3>Ilumetria</h3>
        <p className="project-summary">
          Avaliação de iluminância nos locais de trabalho, da medição em campo
          ao laudo.
        </p>
        <p className="project-label">O que é</p>
        <p>
          No Brasil, a NR-17 (a norma regulamentadora de ergonomia) obriga todo
          local de trabalho interno a ter iluminação dentro dos níveis mínimos
          da NHO 11, a norma técnica da Fundacentro que define como medir e qual
          é o mínimo para cada tipo de tarefa. Para provar que cumpre a norma, a
          empresa contrata um técnico de segurança, que mede a luz com um
          luxímetro, ponto a ponto, e emite um laudo.
        </p>
        <p className="project-label">O problema</p>
        <p>
          A avaliação tem muitas regras ao mesmo tempo: a quantidade de pontos
          depende do formato do ambiente, cada tarefa tem o seu mínimo e cada
          resultado passa por vários critérios. Na prática, isso era feito em
          planilha e Word, com cálculo manual e laudo montado à mão, um processo
          lento e sujeito a erro. Além disso, a medição acontece em pé, dentro
          do ambiente, com o luxímetro na mão, e não dá para carregar um
          notebook pelo chão de fábrica.
        </p>
        <p className="project-label">Como resolvi</p>
        <p>
          Fiz a coleta pelo celular, pensada para o campo: o técnico registra o
          ambiente, as condições e as leituras no próprio local. O restante do
          trabalho, como revisar e concluir, também pode ser feito no
          computador. O sistema calcula a média pelo método da norma, aplica
          cada critério e não deixa um critério pendente virar resultado
          aprovado. Onde a norma deixa a decisão ao técnico, o sistema pergunta,
          registra a justificativa e leva tudo para o laudo.
        </p>
        <p className="project-label">Destaques</p>
        <ul className="project-list">
          <li>12 ações do fluxo, cada uma ligada a um item da NHO 11.</li>
          <li>
            O exemplo do Anexo 4 da norma (Ē = 494,2 lux) é teste obrigatório do
            motor de cálculo.
          </li>
          <li>No ar, com pagamento real integrado (Pix e cartão).</li>
        </ul>
        <p className="project-role">
          Papel: Arquitetura e desenvolvimento, ponta a ponta
        </p>
        <ul className="stack" aria-label="Stack do Ilumetria">
          <li>TypeScript (motor de cálculo puro)</li>
          <li>React</li>
          <li>Supabase</li>
          <li>PDF gerado no servidor</li>
        </ul>
      </article>

      <article className="project-card" id="projeto-ergoaep">
        <ImagemProjeto nome="ErgoAEP" src="/projetos/ergoaep.png" />
        <p className="project-index">03 // projeto</p>
        <h3>ErgoAEP — Avaliação Ergonômica Preliminar</h3>
        <p className="project-summary">
          Avaliação ergonômica preliminar das situações de trabalho, com
          classificação de risco.
        </p>
        <p className="project-label">O que é</p>
        <p>
          A NR-17 obriga a empresa a fazer uma Avaliação Ergonômica Preliminar
          (AEP) das situações de trabalho que exigem adaptação ao trabalhador:
          postura, esforço, ritmo, mobiliário, organização do trabalho. A AEP é
          a triagem que alimenta o gerenciamento de riscos exigido pela NR-01.
          Quando ela mostra que o caso precisa de um estudo mais profundo, a
          norma pede uma AET (Análise Ergonômica do Trabalho).
        </p>
        <p className="project-label">O problema</p>
        <p>
          O problema é o trabalho repetitivo. A cada avaliação, o técnico
          refaz o mesmo caminho na mão: preencher as mesmas informações,
          classificar risco por risco e montar o documento final peça por
          peça. É um processo lento, que consome o tempo de quem deveria estar
          avaliando, e qualquer mudança obriga a refazer boa parte do trabalho.
        </p>
        <p className="project-label">Como resolvi</p>
        <p>
          No ErgoAEP, o técnico avalia cada situação de trabalho seguindo o
          roteiro da NR-17. O motor calcula o nível, a classe e a prioridade de
          cada risco, indica quando é preciso uma AET e só deixa concluir quando
          a avaliação está completa. A matriz de risco é configurável e
          versionada: cada laudo guarda a versão exata dos critérios que usou.
        </p>
        <p className="project-label">Destaques</p>
        <ul className="project-list">
          <li>
            Matriz de risco versionada: os critérios de um laudo não mudam
            depois.
          </li>
          <li>Indicação automática de quando a situação exige uma AET.</li>
          <li>
            Coleta, motor, matriz e laudo prontos. A emissão ainda está
            desligada.
          </li>
        </ul>
        <p className="project-role">
          Papel: Arquitetura e desenvolvimento, ponta a ponta
        </p>
        <ul className="stack" aria-label="Stack do ErgoAEP">
          <li>TypeScript</li>
          <li>React</li>
          <li>Supabase</li>
          <li>matriz de risco versionada</li>
        </ul>
      </article>

      <article className="project-card" id="projeto-gestao-psicossocial">
        <ImagemProjeto nome="Gestão Psicossocial" src="/projetos/gestao-psicossocial.png" />
        <p className="project-index">04 // projeto</p>
        <h3>Gestão Psicossocial</h3>
        <p className="project-summary">
          Gestão dos riscos psicossociais do trabalho, do levantamento ao
          monitoramento.
        </p>
        <p className="project-label">O que é</p>
        <p>
          Riscos psicossociais são condições do trabalho que podem adoecer a
          pessoa, como sobrecarga, metas abusivas, assédio, falta de autonomia
          e conflitos. Desde 2026, a NR-01 obriga as empresas a incluir esses
          fatores no gerenciamento de riscos ocupacionais, o mesmo programa
          (GRO/PGR) que já cobre ruído, produtos químicos e acidentes. A
          empresa precisa identificar esses riscos, avaliar, classificar, agir
          e acompanhar.
        </p>
        <p className="project-label">O problema</p>
        <p>
          O caminho mais comum é aplicar um questionário e tratar o resultado
          como a classificação do risco. Só que um questionário sozinho não
          mostra o quadro inteiro: ele precisa ser cruzado com os documentos da
          empresa e com o que o avaliador observa no local. Além disso, a
          pesquisa só funciona se o trabalhador tiver certeza de que não vai ser
          identificado.
        </p>
        <p className="project-label">Como resolvi</p>
        <p>
          Desenhei o módulo como um ciclo de seis etapas: levantamento, coleta,
          avaliação e classificação, inventário, plano de ação e monitoramento.
        </p>
        <ul className="project-list">
          <li>
            No levantamento, o avaliador registra conversas, observações e
            documentos do cliente. Para cada grupo de trabalhadores com
            exposição parecida (GHE, Grupo Homogêneo de Exposição), ele marca os
            13 fatores do Guia de riscos psicossociais do MTE como hipótese, com
            a evidência, ou como &ldquo;sem evidência&rdquo;.
          </li>
          <li>
            Na coleta, os trabalhadores respondem pelo próprio celular, com um
            link ou QR Code por GHE, de forma anônima.
          </li>
          <li>
            Na classificação, o sistema vai cruzar questionário, documentos e
            observação e deixar as divergências à vista. Quem classifica é o
            técnico, não o sistema.
          </li>
        </ul>
        <p className="project-label">Destaques</p>
        <ul className="project-list">
          <li>
            Anonimato desde o banco: a resposta é enviada uma vez, sem nome nem
            horário, e o cálculo é feito no servidor. Ninguém da empresa lê as
            respostas individuais, só a contagem por grupo.
          </li>
          <li>
            Grupo mínimo: abaixo de um número mínimo de respostas, os resultados
            ficam ocultos, para ninguém ser identificado.
          </li>
          <li>
            Cuidado com quem responde: no SRQ-20 (instrumento de triagem de
            saúde mental), quem sinaliza risco vê na hora os canais de ajuda
            (CVV 188, SAMU 192, CAPS/UBS). O alerta fica registrado sem
            identificar a pessoa, para o profissional de saúde acompanhar.
          </li>
          <li>
            Instrumentos validados, com um motor de cálculo testado por vetores
            de teste.
          </li>
          <li>
            Levantamento e coleta anônima prontos. Avaliação, inventário, plano
            de ação e monitoramento ainda vão ser feitos.
          </li>
        </ul>
        <p className="project-role">
          Papel: Arquitetura e desenvolvimento, ponta a ponta
        </p>
        <ul className="stack" aria-label="Stack da Gestão Psicossocial">
          <li>TypeScript</li>
          <li>React</li>
          <li>Supabase</li>
          <li>Edge Functions</li>
          <li>coleta anônima</li>
          <li>LGPD</li>
        </ul>
      </article>

      <article className="project-card" id="projeto-sst-knowledge">
        <ImagemProjeto nome="SST Knowledge" src="/projetos/sst-knowledge.png" />
        <p className="project-index">05 // projeto</p>
        <h3>SST Knowledge</h3>
        <p className="project-summary">
          IA que responde sobre normas de SST só a partir das fontes oficiais,
          sempre citando norma, item e página.
        </p>
        <p className="project-label">A ideia</p>
        <p>
          A inspiração veio do Magisterium AI, um assistente que responde a
          partir de um grande acervo de documentos oficiais da Igreja Católica
          e sempre mostra a fonte. Fiz o mesmo para Saúde e Segurança do
          Trabalho: um acervo com as Normas Regulamentadoras (NRs), as NHOs da
          Fundacentro, portarias e orientações oficiais, que a IA consulta antes
          de responder.
        </p>
        <p className="project-label">O problema</p>
        <p>
          Assistentes de IA genéricos respondem sobre normas com confiança e
          erram com frequência: citam item que não existe, misturam versões
          revogadas e não dizem de onde tiraram a informação. Em SST, um item
          citado errado num laudo ou num programa de gestão de riscos vira
          problema técnico e jurídico.
        </p>
        <p className="project-label">Como funciona</p>
        <ul className="project-list">
          <li>
            <strong>Acervo preparado:</strong> cada documento oficial é
            extraído, dividido em trechos e conferido por um validador
            automático. Cada trecho guarda a norma, o item e a página de onde
            saiu.
          </li>
          <li>
            <strong>Busca híbrida:</strong> a pergunta é procurada por
            significado (busca vetorial) e por palavra (busca textual), e os
            dois resultados são combinados.
          </li>
          <li>
            <strong>Resposta com fonte:</strong> a IA responde só com base nos
            trechos encontrados e cita cada um.
          </li>
          <li>
            <strong>Chat e biblioteca:</strong> quem é da área conversa com o
            acervo ou abre a norma, lê em texto ou PDF e pergunta de dentro da
            própria página.
          </li>
          <li>
            <strong>Área de desenvolvedores:</strong> uma API REST documentada
            (OpenAPI), um servidor MCP para agentes de IA, SDKs em JavaScript e
            Python, chaves de acesso, painel de uso e webhooks.
          </li>
        </ul>
        <p className="project-label">A peça que liga os produtos</p>
        <p>
          O SST Knowledge é a fonte de verdade normativa dos produtos do SST
          Suite. Quando um produto precisa de IA numa tarefa que depende do que
          a norma diz, ele não pergunta a uma IA genérica: busca os trechos
          oficiais no Knowledge, junta com os próprios dados e monta a pergunta.
          A norma é atualizada em um lugar só e vale para todos os produtos, e a
          regra de citar a fonte também fica num lugar só.
        </p>
        <p className="project-label">Destaques</p>
        <ul className="project-list">
          <li>Toda resposta aponta a norma, o item e a página de origem.</li>
          <li>
            Documento novo entra uma vez no acervo e passa a valer para o chat,
            a API, o MCP e os produtos do SST Suite.
          </li>
          <li>
            Cada documento passa por um validador automático antes de entrar no
            acervo.
          </li>
          <li>Ainda não está publicado: roda no ambiente de desenvolvimento.</li>
        </ul>
        <p className="project-role">
          Papel: Arquitetura e desenvolvimento, ponta a ponta
        </p>
        <ul className="stack" aria-label="Stack do SST Knowledge">
          <li>RAG</li>
          <li>Busca híbrida</li>
          <li>Gemini</li>
          <li>Postgres (vetorial + texto)</li>
          <li>Supabase Edge Functions</li>
          <li>API REST (OpenAPI)</li>
          <li>MCP</li>
          <li>SDK JS/Python</li>
        </ul>
      </article>
    </div>
  </section>
  )
}



function SecaoExperiencia() {
  return (
  <section className="experience" id="experiencia" aria-labelledby="experience-title">
    <header className="section-header">
      <p className="eyebrow">01 // experiência</p>
      <h2 id="experience-title">Experiência</h2>
      <p className="section-lead">
        Sistemas de SST construídos e sustentados em produção, com autonomia
        técnica completa.
      </p>
    </header>

    <div className="timeline">
      <article className="timeline-item">
        <p className="timeline-period">Set 2025 — presente</p>
        <div className="timeline-content">
          <h3>Desenvolvedor Full-Stack &amp; AI Engineer</h3>
          <p className="timeline-company">SST Suite — marca e produtos próprios</p>
          <p>
            Em paralelo, desenvolvo os meus próprios produtos sob a minha marca
            pessoal, o SST Suite: um core comum de conta, empresas e cobrança,
            em que cada produto entra como um módulo.
          </p>
          <ul className="project-list">
            <li>
              <strong>Ilumetria:</strong> avaliação de iluminância da medição em
              campo ao laudo, com coleta pelo celular e pagamento integrado.
            </li>
            <li>
              <strong>ErgoAEP:</strong> avaliação ergonômica preliminar com
              classificação de risco e matriz versionada.
            </li>
            <li>
              <strong>Gestão Psicossocial:</strong> gestão dos riscos
              psicossociais do trabalho, com coleta anônima dos trabalhadores.
            </li>
            <li>
              <strong>SST Knowledge:</strong> IA que responde sobre normas só a
              partir das fontes oficiais, sempre citando norma, item e página.
            </li>
          </ul>
          <ul className="stack" aria-label="Stack do SST Suite">
            <li>TypeScript</li>
            <li>React</li>
            <li>Next.js</li>
            <li>Supabase</li>
            <li>PostgreSQL</li>
            <li>RAG</li>
            <li>Asaas</li>
          </ul>
        </div>
      </article>

      <article className="timeline-item">
        <p className="timeline-period">Jan 2023 — Out 2026</p>
        <div className="timeline-content">
          <h3>Desenvolvedor Full-Stack</h3>
          <p className="timeline-company">
            Ergogroup Medicina e Segurança do Trabalho
          </p>
          <p>
            Desenvolvedor responsável pelos sistemas internos e de avaliação da
            empresa, com autonomia técnica completa: da arquitetura ao deploy e
            à sustentação em produção. Três entregas principais:
          </p>
          <ul className="project-list">
            <li>
              <strong>ERP interno:</strong> sistema integrando comercial, técnico
              e financeiro, substituindo planilhas desconexas.
            </li>
            <li>
              <strong>Automação de relatórios técnicos da AEP:</strong> geração
              automatizada dos relatórios da avaliação ergonômica preliminar,
              antes montados à mão.
            </li>
            <li>
              <strong>Sistema de iluminância:</strong> avaliação da iluminação
              dos locais de trabalho, da coleta em campo ao laudo.
            </li>
          </ul>
          <ul className="stack" aria-label="Stack da experiência na Ergo Group">
            <li>Python</li>
            <li>Django</li>
            <li>Django REST Framework</li>
            <li>FastAPI</li>
            <li>PostgreSQL</li>
            <li>MySQL</li>
            <li>React</li>
            <li>PWA</li>
            <li>OpenAI API</li>
            <li>Celery</li>
            <li>Docker</li>
            <li>Linux</li>
          </ul>
        </div>
      </article>
    </div>
  </section>
  )
}

function SecaoStack() {
  return (
  <section className="skills" id="stack" aria-labelledby="skills-title">
    <header className="section-header">
      <p className="eyebrow">02 // stack</p>
      <h2 id="skills-title">Stack e competências</h2>
      <p className="section-lead">
        O que eu uso pra tirar sistema do papel e manter em produção.
      </p>
    </header>

    <div className="skills-grid">
      <article className="skill-card">
        <div className="skill-head">
          <span className="skill-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg></span>
          <div>
            <h3>Backend</h3>
            <p>APIs, regras de negócio e filas</p>
          </div>
        </div>
        <ul className="stack" aria-label="Backend">
          <li className="is-core"><img src="https://cdn.simpleicons.org/python/22d3ee" alt="" loading="lazy" />Python</li>
          <li className="is-core"><img src="https://cdn.simpleicons.org/django/22d3ee" alt="" loading="lazy" />Django</li>
          <li className="is-core"><img src="https://cdn.simpleicons.org/django/22d3ee" alt="" loading="lazy" />Django REST Framework</li>
          <li><img src="https://cdn.simpleicons.org/fastapi/94a3b8" alt="" loading="lazy" />FastAPI</li>
          <li><img src="https://cdn.simpleicons.org/celery/94a3b8" alt="" loading="lazy" />Celery</li>
        </ul>
      </article>
      <article className="skill-card">
        <div className="skill-head">
          <span className="skill-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" /><line x1="3" y1="9" x2="21" y2="9" /><line x1="9" y1="21" x2="9" y2="9" /></svg></span>
          <div>
            <h3>Frontend</h3>
            <p>Interface rápida, mobile first</p>
          </div>
        </div>
        <ul className="stack" aria-label="Frontend">
          <li className="is-core"><img src="https://cdn.simpleicons.org/react/22d3ee" alt="" loading="lazy" />React</li>
          <li className="is-core"><img src="https://cdn.simpleicons.org/typescript/22d3ee" alt="" loading="lazy" />TypeScript</li>
          <li className="is-core"><img src="https://cdn.simpleicons.org/nextdotjs/22d3ee" alt="" loading="lazy" />Next.js</li>
          <li><img src="https://cdn.simpleicons.org/vite/94a3b8" alt="" loading="lazy" />Vite</li>
          <li><img src="https://cdn.simpleicons.org/tailwindcss/94a3b8" alt="" loading="lazy" />Tailwind CSS</li>
          <li><img src="https://cdn.simpleicons.org/pwa/94a3b8" alt="" loading="lazy" />PWA</li>
        </ul>
      </article>
      <article className="skill-card">
        <div className="skill-head">
          <span className="skill-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3" /><path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5" /><path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3" /></svg></span>
          <div>
            <h3>Dados</h3>
            <p>Modelagem, isolamento e consulta</p>
          </div>
        </div>
        <ul className="stack" aria-label="Dados">
          <li className="is-core"><img src="https://cdn.simpleicons.org/postgresql/22d3ee" alt="" loading="lazy" />PostgreSQL</li>
          <li className="is-core"><img src="https://cdn.simpleicons.org/supabase/22d3ee" alt="" loading="lazy" />Supabase</li>
          <li><svg className="chip-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>RLS</li>
          <li><img src="https://cdn.simpleicons.org/mysql/94a3b8" alt="" loading="lazy" />MySQL</li>
          <li><svg className="chip-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2" /><line x1="3" y1="9" x2="21" y2="9" /><line x1="3" y1="15" x2="21" y2="15" /><line x1="9" y1="3" x2="9" y2="21" /></svg>Modelagem relacional</li>
        </ul>
      </article>
      <article className="skill-card">
        <div className="skill-head">
          <span className="skill-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l1.9 5.7L19.5 10l-5.6 1.3L12 17l-1.9-5.7L4.5 10l5.6-1.3L12 3z" /><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z" /></svg></span>
          <div>
            <h3>IA aplicada</h3>
            <p>Resposta com fonte, não chute</p>
          </div>
        </div>
        <ul className="stack" aria-label="IA aplicada">
          <li className="is-core"><svg className="chip-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><line x1="21" y1="21" x2="16.5" y2="16.5" /></svg>RAG</li>
          <li className="is-core"><svg className="chip-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="17 3 21 7 17 11" /><line x1="21" y1="7" x2="9" y2="7" /><polyline points="7 21 3 17 7 13" /><line x1="15" y1="17" x2="3" y2="17" /></svg>Busca híbrida</li>
          <li><img src="https://cdn.simpleicons.org/googlegemini/94a3b8" alt="" loading="lazy" />Gemini</li>
          <li><svg className="chip-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l1.9 5.7L19.5 10l-5.6 1.3L12 17l-1.9-5.7L4.5 10l5.6-1.3L12 3z" /></svg>OpenAI API</li>
          <li><svg className="chip-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" /><polyline points="14 2 14 8 20 8" /><line x1="8" y1="13" x2="16" y2="13" /><line x1="8" y1="17" x2="13" y2="17" /></svg>Análise documental</li>
        </ul>
      </article>
      <article className="skill-card skill-card-wide">
        <div className="skill-head">
          <span className="skill-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="21" x2="4" y2="14" /><line x1="4" y1="10" x2="4" y2="3" /><line x1="12" y1="21" x2="12" y2="12" /><line x1="12" y1="8" x2="12" y2="3" /><line x1="20" y1="21" x2="20" y2="16" /><line x1="20" y1="12" x2="20" y2="3" /><line x1="1" y1="14" x2="7" y2="14" /><line x1="9" y1="8" x2="15" y2="8" /><line x1="17" y1="16" x2="23" y2="16" /></svg></span>
          <div>
            <h3>Infra e ferramentas</h3>
            <p>Deploy, versionamento e produção</p>
          </div>
        </div>
        <ul className="stack" aria-label="Infra e ferramentas">
          <li className="is-core"><img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" alt="" loading="lazy" />Docker</li>
          <li className="is-core"><img src="https://cdn.simpleicons.org/git/22d3ee" alt="" loading="lazy" />Git</li>
          <li><img src="https://cdn.simpleicons.org/linux/94a3b8" alt="" loading="lazy" />Linux</li>
          <li><img src="https://cdn.simpleicons.org/cloudflareworkers/94a3b8" alt="" loading="lazy" />Cloudflare Workers</li>
          <li><svg className="chip-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><polyline points="17 3 21 7 17 11" /><line x1="21" y1="7" x2="9" y2="7" /><polyline points="7 21 3 17 7 13" /><line x1="15" y1="17" x2="3" y2="17" /></svg>APIs REST</li>
        </ul>
      </article>
    </div>
  </section>
  )
}

function SecaoMetodo({ eyebrow = '03 // método' }: { eyebrow?: string }) {
  return (
  <section className="method" id="metodo" aria-labelledby="method-title">
    <header className="section-header">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id="method-title">Como eu construo software</h2>
      <p className="section-lead">
        O fluxo que eu sigo em todo sistema que construo, do levantamento à
        entrega.
      </p>
    </header>

    <div className="method-grid">
      <article className="method-card">
        <div className="method-head">
          <p className="method-number">01</p>
          <span className="method-tag">requisitos</span>
        </div>
        <h3>Levanto requisitos e especificações</h3>
        <p>
          Antes de qualquer código, eu entendo o problema: entrevista de
          levantamento de requisitos, funcionalidades que o sistema precisa ter
          e as especificações de cada uma. É aqui que eu desenho os componentes
          e o fluxo do que vai ser construído.
        </p>
      </article>
      <article className="method-card">
        <div className="method-head">
          <p className="method-number">02</p>
          <span className="method-tag">modelagem</span>
        </div>
        <h3>Modelo o domínio e o sistema</h3>
        <p>
          Com os requisitos na mão, eu modelo o domínio — as regras e os
          conceitos do negócio —, o banco de dados e o sistema como um todo. Já
          separo bem os módulos pensando no futuro: se um dia precisar escalar
          ou extrair um módulo como microsserviço, a fronteira já está pronta.
        </p>
      </article>
      <article className="method-card">
        <div className="method-head">
          <p className="method-number">03</p>
          <span className="method-tag">TDD</span>
        </div>
        <h3>Escrevo os testes antes do código</h3>
        <p>
          Eu trabalho com TDD: primeiro escrevo os testes que descrevem o
          comportamento esperado, depois implemento até eles passarem. O teste é
          a especificação executável do que foi levantado no passo 1.
        </p>
      </article>
      <article className="method-card">
        <div className="method-head">
          <p className="method-number">04</p>
          <span className="method-tag">entrega incremental</span>
        </div>
        <h3>Implemento e entrego de forma incremental</h3>
        <p>
          A implementação sai em entregas pequenas e contínuas, cada uma
          funcionando, em vez de uma entrega única no final. Assim o sistema vai
          ganhando forma com retorno rápido a cada parte entregue.
        </p>
      </article>
    </div>
  </section>
  )
}

function SecaoContato() {
  return (
  <section className="contact" id="contato" aria-labelledby="contact-title">
    <header className="section-header">
      <p className="eyebrow">04 // contato</p>
      <h2 id="contact-title">Vamos conversar?</h2>
      <p className="section-lead">
        Projetos de sistemas para SST e desenvolvimento de software.
      </p>
    </header>

    <div className="contact-grid">
      <a
        className="contact-card is-primary"
        href="https://www.linkedin.com/in/devvictor01/"
        target="_blank"
        rel="noreferrer"
      >
        <span className="contact-icon contact-icon-text" aria-hidden="true">
          in
        </span>
        <span className="contact-info">
          <strong>LinkedIn</strong>
          <span>linkedin.com/in/devvictor01</span>
        </span>
        <span className="contact-arrow" aria-hidden="true">↗</span>
      </a>
      <a
        className="contact-card"
        href="https://wa.me/5534996941992"
        target="_blank"
        rel="noreferrer"
      >
        <span className="contact-icon" aria-hidden="true">
          <img src="https://cdn.simpleicons.org/whatsapp/22d3ee" alt="" loading="lazy" />
        </span>
        <span className="contact-info">
          <strong>WhatsApp</strong>
          <span>(34) 9 9694-1992</span>
        </span>
        <span className="contact-arrow" aria-hidden="true">↗</span>
      </a>
      <a
        className="contact-card"
        href="https://github.com/victorreginaldodev"
        target="_blank"
        rel="noreferrer"
      >
        <span className="contact-icon" aria-hidden="true">
          <img src="https://cdn.simpleicons.org/github/22d3ee" alt="" loading="lazy" />
        </span>
        <span className="contact-info">
          <strong>GitHub</strong>
          <span>github.com/victorreginaldodev</span>
        </span>
        <span className="contact-arrow" aria-hidden="true">↗</span>
      </a>
      <a className="contact-card" href="mailto:victor@victorreginaldodev.com">
        <span className="contact-icon" aria-hidden="true">
          <img src="https://cdn.simpleicons.org/gmail/22d3ee" alt="" loading="lazy" />
        </span>
        <span className="contact-info">
          <strong>E-mail</strong>
          <span>victor@victorreginaldodev.com</span>
        </span>
        <span className="contact-arrow" aria-hidden="true">↗</span>
      </a>
    </div>
  </section>
  )
}

export default function App() {
  const [destino, setDestino] = useState<Destino>(() =>
    destinoDoHash(window.location.hash),
  )

  useEffect(() => {
    const aoMudarHash = () => {
      setDestino(destinoDoHash(window.location.hash))
    }
    window.addEventListener('hashchange', aoMudarHash)
    return () => window.removeEventListener('hashchange', aoMudarHash)
  }, [])

  useEffect(() => {
    if (destino.rota === 'portfolio' && destino.secao) {
      document
        .getElementById(destino.secao)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } else {
      window.scrollTo({ top: 0 })
    }
  }, [destino])

  return (
    <CascaWorkspace destino={destino}>
      <main>
        {destino.rota === 'inicio' && <SecaoInicio />}
        {destino.rota === 'projetos' && <SecaoProjetos />}
        {destino.rota === 'portfolio' && (
          <>
            <SecaoExperiencia />
            <SecaoStack />
            <SecaoMetodo />
            <SecaoContato />
          </>
        )}
        {destino.rota === 'estudos' && <TrilhaEstudos />}
      </main>
      {destino.rota !== 'inicio' && <Rodape />}
    </CascaWorkspace>
  )
}
