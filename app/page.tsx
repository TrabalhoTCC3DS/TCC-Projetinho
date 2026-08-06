import Link from "next/link";

const steps = [
  ["01", "Doador publica", "Informa alimento, quantidade, validade e retirada."],
  ["02", "ONG encontra", "Compara opções próximas e solicita a doação."],
  ["03", "Retirada combinada", "O endereço completo é liberado após a aprovação."],
  ["04", "Entrega confirmada", "O sistema gera histórico e comprovante."],
];

const impacts = [
  ["1.248 kg", "alimentos destinados"],
  ["42", "organizações ativas"],
  ["318", "doações concluídas"],
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <Link className="brand" href="/" aria-label="Demether - início">
          <span className="brand-mark">D</span>
          <span>Demether</span>
        </Link>
        <nav className="desktop-nav" aria-label="Navegação principal">
          <a className="active" href="#inicio">Início</a>
          <a href="#como-funciona">Como funciona</a>
          <a href="#doadores">Para doadores</a>
          <a href="#ongs">Para ONGs</a>
          <a href="#impacto">Impacto</a>
        </nav>
        <div className="header-actions">
          <Link className="button button-ghost compact" href="/login">Entrar</Link>
          <Link className="button button-primary compact" href="/cadastro">Cadastrar</Link>
        </div>
      </header>

      <section className="hero page-shell" id="inicio">
        <div className="hero-copy">
          <span className="eyebrow">Rede local de doação de alimentos</span>
          <h1>Conectamos quem <em>doa</em> com quem <em>transforma</em>.</h1>
          <p>
            Aproximamos estabelecimentos com alimentos próprios para consumo
            e organizações que já cuidam de quem mais precisa.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" href="/cadastro?tipo=doador">
              ♡ Quero doar
            </Link>
            <Link className="button button-secondary" href="/cadastro?tipo=ong">
              ◉ Sou uma ONG
            </Link>
          </div>
          <div className="trust-note">
            <span className="trust-icon">✓</span>
            <span><strong>Menos desperdício. Mais solidariedade.</strong><br />Fluxo rastreável do início ao fim.</span>
          </div>
        </div>

        <div className="hero-visual" aria-label="Ilustração de uma caixa com alimentos">
          <span className="orbit orbit-left">LOJA<br /><strong>Doador</strong></span>
          <div className="food-halo">
            <div className="food-box">
              <div className="food-row" aria-hidden="true">🥖 🥕 🥫</div>
              <div className="food-row second" aria-hidden="true">🍚 🥬 🧃</div>
              <div className="box-front"><span>♡</span> DOAR<br /><small>TRANSFORMA</small></div>
            </div>
          </div>
          <span className="orbit orbit-right">ONG<br /><strong>Receptora</strong></span>
          <span className="route-line" aria-hidden="true">· · · · · · · →</span>
        </div>
      </section>

      <section className="steps-band page-shell" id="como-funciona">
        <div className="section-intro">
          <span className="eyebrow">Simples e transparente</span>
          <h2>Como funciona</h2>
        </div>
        <div className="steps-grid">
          {steps.map(([number, title, text]) => (
            <article className="step-card" key={number}>
              <span className="step-number">{number}</span>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="impact-section page-shell" id="impacto">
        <div className="impact-copy">
          <span className="eyebrow">Dados demonstrativos do piloto</span>
          <h2>Uma corrente local que já dá para medir</h2>
          <p>
            Os indicadores consideram apenas operações concluídas. Assim,
            o impacto apresentado continua verificável e sem promessas vazias.
          </p>
        </div>
        <div className="impact-grid">
          {impacts.map(([value, label]) => (
            <article className="impact-card" key={label}>
              <strong>{value}</strong>
              <span>{label}</span>
            </article>
          ))}
        </div>
      </section>

      <section className="dual-section page-shell">
        <article className="audience-card donor-card" id="doadores">
          <span className="audience-icon">▤</span>
          <span className="eyebrow">Para comércios e cozinhas</span>
          <h2>Doe sem complicação</h2>
          <p>Publique uma oferta em poucos minutos, acompanhe solicitações e mantenha seus comprovantes organizados.</p>
          <Link href="/cadastro?tipo=doador">Cadastrar como doador →</Link>
        </article>
        <article className="audience-card ong-card" id="ongs">
          <span className="audience-icon">⌂</span>
          <span className="eyebrow">Para organizações</span>
          <h2>Encontre o que está perto</h2>
          <p>Use filtros de alimento, distância e validade para planejar retiradas com agilidade e segurança.</p>
          <Link href="/cadastro?tipo=ong">Cadastrar como ONG →</Link>
        </article>
      </section>

      <section className="cta-band page-shell">
        <div>
          <span>♡</span>
          <p><strong>Pequenas atitudes geram grandes transformações.</strong><br />Faça parte dessa corrente do bem.</p>
        </div>
        <Link className="button button-light" href="/cadastro">Quero fazer a diferença</Link>
      </section>

      <footer>
        <div className="page-shell footer-grid">
          <div>
            <Link className="brand brand-light" href="/"><span className="brand-mark">D</span><span>Demether</span></Link>
            <p>Tecnologia para reduzir desperdícios e aproximar comunidades.</p>
          </div>
          <p>Projeto acadêmico • Etec Prof. Camargo Aranha • 2026</p>
        </div>
      </footer>
    </main>
  );
}
