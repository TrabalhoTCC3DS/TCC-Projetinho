"use client";

import Link from "next/link";
import { FormEvent, useEffect, useMemo, useState } from "react";

type View = "inicio" | "ofertas" | "doar" | "historico" | "chat" | "avaliacoes" | "conta" | "comprovante";
type Offer = {
  id: string;
  emoji: string;
  title: string;
  category: string;
  donor: string;
  distance: number;
  quantity: string;
  expires: string;
  pickup: string;
  conservation: string;
  verified: boolean;
  urgency: "Alta" | "Média" | "Baixa";
};
type Message = { id: number; from: "me" | "them"; text: string; time: string };

const initialOffers: Offer[] = [
  { id: "DOA-2026-00142", emoji: "🍱", title: "Marmitas completas", category: "Marmitas", donor: "Sabor & Cia.", distance: 1.2, quantity: "24 unidades", expires: "Hoje, 20h", pickup: "17h30 – 19h", conservation: "Refrigerado", verified: true, urgency: "Alta" },
  { id: "DOA-2026-00138", emoji: "🍚", title: "Panelão de arroz", category: "Refeições prontas", donor: "Cantina da Praça", distance: 2.6, quantity: "8 kg", expires: "Hoje, 22h", pickup: "18h – 20h", conservation: "Quente / retirada imediata", verified: true, urgency: "Alta" },
  { id: "DOA-2026-00135", emoji: "🥦", title: "Hortifruti selecionado", category: "Hortifruti", donor: "Mercado Boa Colheita", distance: 3.4, quantity: "5 caixas", expires: "Amanhã, 12h", pickup: "Hoje até 21h", conservation: "Local fresco", verified: true, urgency: "Média" },
  { id: "DOA-2026-00129", emoji: "🥖", title: "Pães e salgados assados", category: "Padaria", donor: "Padaria Primavera", distance: 4.8, quantity: "70 unidades", expires: "Amanhã, 8h", pickup: "19h – 21h", conservation: "Temperatura ambiente", verified: false, urgency: "Média" },
  { id: "DOA-2026-00121", emoji: "🥛", title: "Leite e iogurtes", category: "Laticínios", donor: "Empório Avenida", distance: 6.1, quantity: "32 itens", expires: "Em 2 dias", pickup: "9h – 16h", conservation: "Refrigerado", verified: true, urgency: "Baixa" },
  { id: "DOA-2026-00118", emoji: "🥫", title: "Cestas de mercearia", category: "Mercearia", donor: "Atacado União", distance: 7.5, quantity: "12 cestas", expires: "Em 15 dias", pickup: "8h – 17h", conservation: "Local seco", verified: true, urgency: "Baixa" },
];

const historyRows = [
  { code: "DOA-2026-00117", food: "18 marmitas", partner: "Sabor & Cia.", date: "28 jul. 2026", status: "Concluída", proof: true },
  { code: "DOA-2026-00109", food: "4 caixas de legumes", partner: "Mercado Boa Colheita", date: "25 jul. 2026", status: "Concluída", proof: true },
  { code: "DOA-2026-00098", food: "35 pães", partner: "Padaria Primavera", date: "21 jul. 2026", status: "Cancelada", proof: false },
  { code: "DOA-2026-00091", food: "10 kg de arroz", partner: "Cantina da Praça", date: "18 jul. 2026", status: "Concluída", proof: true },
  { code: "DOA-2026-00076", food: "22 itens de mercearia", partner: "Atacado União", date: "10 jul. 2026", status: "Concluída", proof: true },
];

const categories = [
  ["Todos", "✦"], ["Marmitas", "🍱"], ["Refeições prontas", "🍚"], ["Hortifruti", "🥦"],
  ["Padaria", "🥖"], ["Laticínios", "🥛"], ["Mercearia", "🥫"], ["Bebidas", "🧃"],
];

const navItems: Array<[View, string, string]> = [
  ["inicio", "⌂", "Início"],
  ["ofertas", "⌕", "Doadores próximos"],
  ["doar", "+", "Nova doação"],
  ["historico", "↻", "Histórico"],
  ["chat", "◌", "Mensagens"],
  ["avaliacoes", "★", "Avaliações"],
  ["conta", "○", "Minha conta"],
];

function StatusBadge({ status }: { status: string }) {
  const key = status.toLowerCase().replace("í", "i").replace("á", "a");
  return <span className={`status status-${key}`}>{status}</span>;
}

function OfferCard({ offer, onSelect }: { offer: Offer; onSelect: (offer: Offer) => void }) {
  return (
    <article className="offer-card">
      <div className={`offer-image urgency-${offer.urgency.toLowerCase()}`}>
        <span>{offer.emoji}</span>
        <b>{offer.urgency === "Alta" ? "Retirada hoje" : offer.category}</b>
      </div>
      <div className="offer-content">
        <div className="offer-title-row">
          <div><span className="offer-code">{offer.id}</span><h3>{offer.title}</h3></div>
          <button aria-label="Salvar oferta">♡</button>
        </div>
        <p className="donor-line">{offer.donor} {offer.verified && <span title="Doador verificado">✓</span>}</p>
        <div className="offer-meta">
          <span>⌖ {offer.distance.toFixed(1).replace(".", ",")} km</span>
          <span>◷ {offer.expires}</span>
          <span>▣ {offer.quantity}</span>
        </div>
        <button className="card-action" onClick={() => onSelect(offer)}>Ver detalhes</button>
      </div>
    </article>
  );
}

export default function PainelPage() {
  const [view, setView] = useState<View>("inicio");
  const [category, setCategory] = useState("Todos");
  const [search, setSearch] = useState("");
  const [distance, setDistance] = useState("10");
  const [offers, setOffers] = useState(initialOffers);
  const [selectedOffer, setSelectedOffer] = useState<Offer | null>(null);
  const [requestSent, setRequestSent] = useState<string[]>([]);
  const [toast, setToast] = useState("");
  const [historyFilter, setHistoryFilter] = useState("Todas");
  const [profile, setProfile] = useState({ name: "Instituto Horizonte", email: "contato@institutohorizonte.org", role: "ong" });
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, from: "them", text: "Olá! Vimos a solicitação das 24 marmitas. Vocês conseguem retirar até 19h?", time: "14:31" },
    { id: 2, from: "me", text: "Olá! Sim, nosso motorista chega entre 18h e 18h30.", time: "14:34" },
    { id: 3, from: "them", text: "Perfeito. Vou deixar tudo refrigerado e identificado para a retirada.", time: "14:36" },
  ]);
  const [activeChat, setActiveChat] = useState("Sabor & Cia.");
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [rating, setRating] = useState(0);
  const [reviewComment, setReviewComment] = useState("");

  useEffect(() => {
    try {
      const stored = localStorage.getItem("demether-demo-user");
      if (stored) {
        const parsed = JSON.parse(stored);
        queueMicrotask(() => setProfile((current) => ({ ...current, ...parsed })));
      }
    } catch { /* demo profile remains available */ }
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/donations")
      .then((response) => response.ok ? response.json() : Promise.reject())
      .then((data: { donations?: Offer[] }) => {
        if (!cancelled && data.donations?.length) {
          const remoteIds = new Set(data.donations.map((offer) => offer.id));
          setOffers([...data.donations, ...initialOffers.filter((offer) => !remoteIds.has(offer.id))]);
        }
      })
      .catch(() => { /* Preview continues with realistic demo data. */ });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (view !== "chat") return;
    let cancelled = false;
    fetch(`/api/messages?thread=${encodeURIComponent(activeChat)}`)
      .then((response) => response.ok ? response.json() : Promise.reject())
      .then((data: { messages?: Array<{ id: number; sender: "me" | "them"; body: string; createdAt: string }> }) => {
        if (!cancelled && data.messages?.length) {
          setMessages(data.messages.map((message) => ({
            id: message.id,
            from: message.sender,
            text: message.body,
            time: new Date(message.createdAt).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }),
          })));
        }
      })
      .catch(() => { /* Demo conversation remains available. */ });
    return () => { cancelled = true; };
  }, [activeChat, view]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(""), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const filteredOffers = useMemo(() => offers.filter((offer) => {
    const matchesCategory = category === "Todos" || offer.category === category || (category === "Refeições prontas" && offer.title.includes("arroz"));
    const query = search.toLowerCase();
    const matchesSearch = !query || `${offer.title} ${offer.donor} ${offer.category}`.toLowerCase().includes(query);
    return matchesCategory && matchesSearch && offer.distance <= Number(distance);
  }), [category, search, distance, offers]);

  function go(next: View) {
    setView(next);
    setSelectedOffer(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function requestOffer(offer: Offer) {
    setRequestSent((current) => [...current, offer.id]);
    setSelectedOffer(null);
    setToast(`Solicitação enviada para ${offer.donor}.`);
  }

  async function publishDonation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const title = String(data.get("food") ?? "").trim();
    const quantity = String(data.get("quantity") ?? "").trim();
    if (!title || !quantity) {
      setToast("Informe o alimento e a quantidade.");
      return;
    }
    const categoryValue = String(data.get("category") ?? "Refeições prontas");
    const validityValue = String(data.get("validity") ?? "");
    const validityLabel = validityValue
      ? new Date(validityValue).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" })
      : "Hoje";
    const newOffer: Offer = {
      id: `DOA-2026-${String(offers.length + 143).padStart(5, "0")}`,
      emoji: categoryValue === "Marmitas" ? "🍱" : "🍲",
      title,
      category: categoryValue,
      donor: profile.name || "Meu estabelecimento",
      distance: 0.4,
      quantity,
      expires: validityLabel,
      pickup: String(data.get("pickup") ?? "A combinar"),
      conservation: String(data.get("conservation") ?? "Refrigerado"),
      verified: true,
      urgency: "Alta",
    };
    setOffers((current) => [newOffer, ...current]);
    fetch("/api/donations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newOffer),
    }).catch(() => { /* The local demo remains usable if persistence is unavailable. */ });
    event.currentTarget.reset();
    setToast("Doação publicada e visível para organizações próximas.");
    go("ofertas");
  }

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const text = String(form.get("message") ?? "").trim();
    if (!text) return;
    setMessages((current) => [...current, { id: Date.now(), from: "me", text, time: new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }) }]);
    fetch("/api/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ thread: activeChat, sender: "me", body: text }),
    }).catch(() => { /* Message remains visible in the demo session. */ });
    event.currentTarget.reset();
  }

  function submitReview() {
    if (!rating) {
      setToast("Escolha de 1 a 5 estrelas.");
      return;
    }
    fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ donationId: historyRows[0].code, partner: "Sabor & Cia.", rating, comment: reviewComment }),
    }).catch(() => { /* Feedback still appears accepted in the demo interface. */ });
    setToast("Avaliação enviada. Obrigado por fortalecer a rede!");
    setReviewComment("");
  }

  return (
    <main className="app-layout">
      <aside className="app-sidebar">
        <Link className="brand app-brand" href="/"><span className="brand-mark">D</span><span>Demether</span></Link>
        <p className="sidebar-label">Menu principal</p>
        <nav aria-label="Menu da plataforma">
          {navItems.map(([id, icon, label]) => (
            <button key={id} className={view === id ? "selected" : ""} onClick={() => go(id)}>
              <span>{icon}</span>{label}{id === "chat" && <b>2</b>}
            </button>
          ))}
        </nav>
        <div className="sidebar-help">
          <span>?</span><strong>Precisa de ajuda?</strong><p>Consulte o guia ou fale com o suporte.</p><button onClick={() => setToast("Central de ajuda aberta em modo demonstrativo.")}>Abrir central</button>
        </div>
        <Link className="logout-link" href="/login">↪ Sair da conta</Link>
      </aside>

      <section className="app-main">
        <header className="app-topbar">
          <div className="mobile-brand"><span className="brand-mark">D</span><strong>Demether</strong></div>
          <label className="global-search"><span>⌕</span><input value={search} onChange={(event) => setSearch(event.target.value)} onFocus={() => view === "inicio" && setView("ofertas")} placeholder="Buscar alimento ou estabelecimento" /></label>
          <div className="topbar-actions">
            <button className="notification-button" onClick={() => setNotificationsOpen(!notificationsOpen)} aria-label="Notificações">♧<b>3</b></button>
            <button className="profile-button" onClick={() => go("conta")}><span>IH</span><span><strong>{profile.name || "Instituto Horizonte"}</strong><small>{profile.role === "doador" ? "Doador" : "ONG verificada"}</small></span><i>⌄</i></button>
          </div>
          {notificationsOpen && (
            <div className="notification-popover">
              <div><strong>Notificações</strong><button onClick={() => setNotificationsOpen(false)}>×</button></div>
              <p><span>●</span><b>Solicitação aprovada</b><small>Sabor & Cia. confirmou a retirada.</small></p>
              <p><span>●</span><b>Nova oferta a 1,2 km</b><small>24 marmitas disponíveis hoje.</small></p>
              <p><span>○</span><b>Avalie sua última doação</b><small>Ajude a fortalecer a comunidade.</small></p>
            </div>
          )}
        </header>

        <div className="app-content">
          {view === "inicio" && (
            <>
              <section className="welcome-panel">
                <div><span className="eyebrow">Quinta-feira, 30 de julho</span><h1>Olá, {profile.name?.split(" ")[0] || "Instituto"}! 👋</h1><p>Há <strong>6 ofertas</strong> disponíveis em um raio de 10 km.</p></div>
                <button className="button button-primary" onClick={() => go(profile.role === "doador" ? "doar" : "ofertas")}>{profile.role === "doador" ? "+ Nova doação" : "Encontrar alimentos"}</button>
              </section>

              <section className="dashboard-stats">
                <article><span className="stat-icon green">♧</span><div><small>Doações recebidas</small><strong>18</strong><em>+3 este mês</em></div></article>
                <article><span className="stat-icon orange">◷</span><div><small>Aguardando retirada</small><strong>2</strong><em>Próxima às 18h</em></div></article>
                <article><span className="stat-icon blue">▣</span><div><small>Alimentos destinados</small><strong>286 kg</strong><em>Impacto verificado</em></div></article>
                <article><span className="stat-icon yellow">★</span><div><small>Sua avaliação</small><strong>4,9</strong><em>12 avaliações</em></div></article>
              </section>

              <section className="section-head">
                <div><span className="eyebrow">Explore como no seu app de comida favorito</span><h2>O que você precisa hoje?</h2></div>
                <button onClick={() => go("ofertas")}>Ver todas →</button>
              </section>
              <div className="category-strip">
                {categories.map(([label, icon]) => <button key={label} className={category === label ? "active" : ""} onClick={() => { setCategory(label); go("ofertas"); }}><span>{icon}</span>{label}</button>)}
              </div>

              <section className="section-head compact-head">
                <div><h2>Doadores próximos</h2><p>Ordenados por distância e urgência.</p></div>
                <button onClick={() => go("ofertas")}>Ver no raio de busca →</button>
              </section>
              <div className="offers-grid">
                {initialOffers.slice(0, 3).map((offer) => <OfferCard key={offer.id} offer={offer} onSelect={setSelectedOffer} />)}
              </div>

              <section className="pickup-card">
                <div className="pickup-time"><small>PRÓXIMA RETIRADA</small><strong>18:00</strong><span>Hoje</span></div>
                <div><StatusBadge status="Aprovada" /><h3>24 marmitas completas</h3><p>Sabor & Cia. • 1,2 km • Endereço liberado</p></div>
                <div className="pickup-actions"><button onClick={() => go("chat")}>Abrir conversa</button><button className="primary-mini" onClick={() => go("comprovante")}>Ver detalhes</button></div>
              </section>
            </>
          )}

          {view === "ofertas" && (
            <>
              <section className="page-title"><div><span className="eyebrow">Busca por proximidade</span><h1>Doadores próximos</h1><p>O endereço completo só aparece depois que sua solicitação é aprovada.</p></div><div className="location-pill">⌖ Vila Prudente, SP <button onClick={() => setToast("Localização alterada em modo demonstrativo.")}>Alterar</button></div></section>
              <section className="filter-panel">
                <label className="filter-search">⌕<input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Marmita, panelão de arroz, padaria..." /></label>
                <label>Distância<select value={distance} onChange={(event) => setDistance(event.target.value)}><option value="3">Até 3 km</option><option value="5">Até 5 km</option><option value="10">Até 10 km</option><option value="20">Até 20 km</option></select></label>
                <label>Ordenar<select><option>Mais próximos</option><option>Vencem primeiro</option><option>Maior quantidade</option></select></label>
              </section>
              <div className="filter-chips">{categories.map(([label, icon]) => <button key={label} className={category === label ? "active" : ""} onClick={() => setCategory(label)}>{icon} {label}</button>)}</div>
              <div className="results-line"><strong>{filteredOffers.length} ofertas encontradas</strong><span>Raio de {distance} km • sem rastreamento contínuo</span></div>
              {filteredOffers.length ? <div className="offers-grid wide">{filteredOffers.map((offer) => <OfferCard key={offer.id} offer={offer} onSelect={setSelectedOffer} />)}</div> : <div className="empty-state"><span>⌕</span><h3>Nenhuma oferta encontrada</h3><p>Tente ampliar a distância ou remover algum filtro.</p><button onClick={() => { setCategory("Todos"); setDistance("20"); setSearch(""); }}>Limpar filtros</button></div>}
            </>
          )}

          {view === "doar" && (
            <>
              <section className="page-title"><div><span className="eyebrow">Fluxo do doador</span><h1>Publicar nova doação</h1><p>Quanto mais claro o anúncio, mais rápida e segura será a retirada.</p></div><StatusBadge status="Rascunho" /></section>
              <form className="donation-form" onSubmit={publishDonation}>
                <section className="form-section">
                  <div className="form-section-title"><span>1</span><div><h2>O que será doado?</h2><p>Descreva o alimento e a quantidade real disponível.</p></div></div>
                  <div className="field-row"><div className="field"><label htmlFor="food">Nome do alimento *</label><input id="food" name="food" placeholder="Ex.: Panelão de arroz com legumes" /></div><div className="field"><label htmlFor="category">Categoria *</label><select id="category" name="category">{categories.slice(1).map(([label]) => <option key={label}>{label}</option>)}</select></div></div>
                  <div className="field-row"><div className="field"><label htmlFor="quantity">Quantidade *</label><input id="quantity" name="quantity" placeholder="Ex.: 8 kg ou 24 marmitas" /></div><div className="field"><label htmlFor="validity">Validade / consumo até *</label><input id="validity" name="validity" type="datetime-local" /></div></div>
                  <div className="field"><label htmlFor="description">Descrição e ingredientes</label><textarea id="description" name="description" rows={4} placeholder="Informe composição, porcionamento e alergênicos conhecidos." /></div>
                </section>
                <section className="form-section">
                  <div className="form-section-title"><span>2</span><div><h2>Conservação e retirada</h2><p>Essas informações ficam em destaque para a organização.</p></div></div>
                  <div className="field-row"><div className="field"><label htmlFor="conservation">Conservação *</label><select id="conservation" name="conservation"><option>Refrigerado</option><option>Congelado</option><option>Quente / retirada imediata</option><option>Temperatura ambiente</option><option>Local seco e arejado</option></select></div><div className="field"><label htmlFor="pickup">Janela de retirada *</label><input id="pickup" name="pickup" placeholder="Ex.: Hoje, das 18h às 20h" /></div></div>
                  <div className="safety-checklist"><strong>Checklist de segurança alimentar</strong><label><input type="checkbox" required /> O alimento está próprio para consumo e dentro da validade.</label><label><input type="checkbox" required /> A embalagem está íntegra e será identificada.</label><label><input type="checkbox" required /> As condições de conservação informadas serão mantidas até a retirada.</label></div>
                </section>
                <section className="privacy-note"><span>◉</span><div><strong>Privacidade por padrão</strong><p>O cartão público mostra apenas o bairro e a distância aproximada. O endereço completo é liberado somente para a organização aprovada.</p></div></section>
                <div className="form-footer"><button type="button" className="button button-secondary" onClick={() => setToast("Rascunho salvo neste dispositivo.")}>Salvar rascunho</button><button className="button button-primary" type="submit">Publicar doação</button></div>
              </form>
            </>
          )}

          {view === "historico" && (
            <>
              <section className="page-title"><div><span className="eyebrow">Rastreabilidade</span><h1>Histórico de doações</h1><p>Acompanhe solicitações, retiradas, cancelamentos e comprovantes.</p></div><button className="button button-secondary compact" onClick={() => window.print()}>↓ Exportar relatório</button></section>
              <div className="history-summary"><article><small>Concluídas</small><strong>18</strong></article><article><small>Em andamento</small><strong>2</strong></article><article><small>Canceladas</small><strong>1</strong></article><article><small>Total destinado</small><strong>286 kg</strong></article></div>
              <div className="history-filters">{["Todas", "Concluída", "Em andamento", "Cancelada"].map((item) => <button key={item} className={historyFilter === item ? "active" : ""} onClick={() => setHistoryFilter(item)}>{item}</button>)}</div>
              <div className="history-table" role="table" aria-label="Histórico de doações">
                <div className="history-row header" role="row"><span>Código</span><span>Alimento</span><span>Parceiro</span><span>Data</span><span>Status</span><span>Ação</span></div>
                {historyRows.filter((row) => historyFilter === "Todas" || row.status === historyFilter).map((row) => (
                  <div className="history-row" role="row" key={row.code}>
                    <strong>{row.code}</strong><span>{row.food}</span><span>{row.partner}</span><span>{row.date}</span><StatusBadge status={row.status} />{row.proof ? <button onClick={() => go("comprovante")}>Ver comprovante</button> : <button onClick={() => setToast("Detalhes do cancelamento abertos.")}>Ver motivo</button>}
                  </div>
                ))}
              </div>
            </>
          )}

          {view === "chat" && (
            <>
              <section className="page-title chat-title"><div><span className="eyebrow">Comunicação protegida</span><h1>Mensagens</h1><p>Converse sem expor seu telefone pessoal.</p></div></section>
              <section className="chat-layout">
                <aside className="conversation-list">
                  <label>⌕ <input placeholder="Buscar conversa" /></label>
                  {[
                    ["Sabor & Cia.", "24 marmitas • aprovada", "14:36", "2"],
                    ["Mercado Boa Colheita", "Hortifruti selecionado", "Ontem", ""],
                    ["Padaria Primavera", "Obrigado pela retirada!", "28/07", ""],
                  ].map(([name, preview, time, unread], index) => <button key={name} className={activeChat === name ? "active" : ""} onClick={() => setActiveChat(name)}><span className={`avatar avatar-${index}`}>{name.slice(0,2).toUpperCase()}</span><span><strong>{name}</strong><small>{preview}</small></span><i>{time}{unread && <b>{unread}</b>}</i></button>)}
                </aside>
                <div className="chat-panel">
                  <header><span className="avatar avatar-0">SC</span><div><strong>{activeChat}</strong><small>● Online agora • Doador verificado</small></div><button aria-label="Mais opções">•••</button></header>
                  <div className="order-context"><span>🍱</span><div><small>DOAÇÃO {initialOffers[0].id}</small><strong>24 marmitas completas</strong><em>Retirada hoje, 17h30 – 19h</em></div><StatusBadge status="Aprovada" /></div>
                  <div className="messages">
                    <div className="day-divider">Hoje</div>
                    {messages.map((message) => <div key={message.id} className={`message ${message.from}`}><p>{message.text}</p><span>{message.time} {message.from === "me" && "✓✓"}</span></div>)}
                  </div>
                  <div className="quick-replies"><button onClick={() => setMessages((m) => [...m, { id: Date.now(), from: "me", text: "Estou a caminho para a retirada.", time: "agora" }])}>Estou a caminho</button><button onClick={() => setMessages((m) => [...m, { id: Date.now(), from: "me", text: "Posso retirar às 18h30?", time: "agora" }])}>Confirmar horário</button><button onClick={() => setToast("Fluxo de incidente aberto.")}>Informar problema</button></div>
                  <form className="message-box" onSubmit={sendMessage}><button type="button" aria-label="Anexar">＋</button><input name="message" placeholder="Escreva uma mensagem..." autoComplete="off" /><button type="submit" aria-label="Enviar mensagem">➤</button></form>
                </div>
              </section>
            </>
          )}

          {view === "avaliacoes" && (
            <>
              <section className="page-title"><div><span className="eyebrow">Confiança na rede</span><h1>Avaliações</h1><p>A avaliação fica disponível apenas após uma entrega concluída.</p></div></section>
              <section className="rating-overview">
                <div className="rating-score"><strong>4,9</strong><span>★★★★★</span><p>Baseado em 12 avaliações</p></div>
                <div className="rating-bars">{[[5,10],[4,2],[3,0],[2,0],[1,0]].map(([star,count]) => <div key={star}><span>{star} ★</span><i><b style={{width:`${count/12*100}%`}} /></i><small>{count}</small></div>)}</div>
                <article><span>✓</span><div><strong>95% das retiradas no horário</strong><p>Indicador calculado apenas com operações concluídas.</p></div></article>
              </section>
              <section className="review-card">
                <div className="review-partner"><span className="avatar avatar-0">SC</span><div><small>DOAÇÃO CONCLUÍDA EM 28/07</small><h2>Como foi doar com Sabor & Cia.?</h2><p>24 marmitas completas • {historyRows[0].code}</p></div></div>
                <div className="stars-input" aria-label="Escolha de 1 a 5 estrelas">{[1,2,3,4,5].map((star) => <button key={star} className={rating >= star ? "active" : ""} onClick={() => setRating(star)} aria-label={`${star} estrela${star > 1 ? "s" : ""}`}>★</button>)}</div>
                <textarea value={reviewComment} onChange={(event) => setReviewComment(event.target.value)} placeholder="Conte o que funcionou bem ou o que poderia melhorar." rows={4} />
                <button className="button button-primary" onClick={submitReview}>Enviar avaliação</button>
              </section>
              <section className="review-list"><h2>Avaliações recentes</h2>{[
                ["Casa Acolher", "5,0", "Retirada organizada, alimentos bem identificados e equipe muito atenciosa."],
                ["Projeto Mãos Unidas", "5,0", "Comunicação rápida pelo chat e tudo estava conforme o anúncio."],
                ["Instituto Novo Dia", "4,0", "Boa experiência. A janela de retirada poderia ser um pouco maior."],
              ].map(([name,score,text]) => <article key={name}><span className="avatar">{name.slice(0,2)}</span><div><strong>{name}</strong><span>★★★★★ <small>{score}</small></span><p>{text}</p></div></article>)}</section>
            </>
          )}

          {view === "conta" && (
            <>
              <section className="page-title"><div><span className="eyebrow">Configurações e privacidade</span><h1>Minha conta</h1><p>Gerencie o perfil institucional, preferências e segurança.</p></div><StatusBadge status="Verificada" /></section>
              <section className="account-grid">
                <aside className="account-card">
                  <span className="account-avatar">IH</span><h2>{profile.name || "Instituto Horizonte"}</h2><p>{profile.email}</p><StatusBadge status={profile.role === "ong" ? "ONG receptora" : "Doador"} />
                  <div className="profile-completion"><span><strong>Perfil 85% completo</strong><small>Adicione o horário de funcionamento.</small></span><i><b /></i></div>
                </aside>
                <div className="account-sections">
                  <section>
                    <div className="account-section-title"><div><h2>Dados institucionais</h2><p>Visíveis somente quando necessários para uma operação.</p></div><button onClick={() => setToast("Edição de perfil habilitada.")}>Editar</button></div>
                    <dl><div><dt>Nome</dt><dd>{profile.name || "Instituto Horizonte"}</dd></div><div><dt>E-mail</dt><dd>{profile.email}</dd></div><div><dt>Perfil</dt><dd>{profile.role === "doador" ? "Estabelecimento doador" : "Organização receptora"}</dd></div><div><dt>CNPJ</dt><dd>12.345.678/0001-90</dd></div><div><dt>Região</dt><dd>Vila Prudente, São Paulo</dd></div><div><dt>Responsável</dt><dd>Marina Souza</dd></div></dl>
                  </section>
                  <section>
                    <div className="account-section-title"><div><h2>Preferências</h2><p>Controle notificações e uso de localização.</p></div></div>
                    <label className="setting-row"><span><strong>Novas ofertas próximas</strong><small>Receber avisos dentro do raio escolhido.</small></span><input type="checkbox" defaultChecked /></label>
                    <label className="setting-row"><span><strong>Mensagens e decisões</strong><small>Solicitações, aprovações e cancelamentos.</small></span><input type="checkbox" defaultChecked /></label>
                    <label className="setting-row"><span><strong>Localização aproximada</strong><small>Usada apenas para calcular distância; sem rastreamento contínuo.</small></span><input type="checkbox" defaultChecked /></label>
                  </section>
                  <section className="danger-zone"><div><h2>Privacidade e segurança</h2><p>Baixe seus dados, altere sua senha ou solicite exclusão.</p></div><div><button onClick={() => setToast("Solicitação de exportação registrada.")}>Baixar meus dados</button><button onClick={() => setToast("Link seguro de alteração enviado.")}>Alterar senha</button></div></section>
                </div>
              </section>
            </>
          )}

          {view === "comprovante" && (
            <>
              <div className="receipt-toolbar"><button onClick={() => go("historico")}>← Voltar ao histórico</button><button className="button button-primary compact" onClick={() => window.print()}>Imprimir comprovante</button></div>
              <article className="receipt">
                <header><Link className="brand" href="/"><span className="brand-mark">D</span><span>Demether</span></Link><StatusBadge status="Entrega confirmada" /></header>
                <div className="receipt-title"><span>✓</span><h1>Comprovante de entrega</h1><p>Registro gerado após a confirmação da organização receptora.</p></div>
                <div className="receipt-code"><small>CÓDIGO PÚBLICO</small><strong>DOA-2026-00117</strong><span>Registro interno: 60be7a3c…f921</span></div>
                <section><h2>Dados da doação</h2><dl><div><dt>Alimento entregue</dt><dd>18 marmitas completas</dd></div><div><dt>Quantidade confirmada</dt><dd>18 unidades • aprox. 9 kg</dd></div><div><dt>Conservação</dt><dd>Refrigerado até a retirada</dd></div><div><dt>Data e hora</dt><dd>28/07/2026 às 18h42</dd></div></dl></section>
                <section><h2>Participantes</h2><div className="receipt-parties"><article><small>DOADOR</small><strong>Sabor & Cia.</strong><span>CNPJ verificado • Vila Prudente</span></article><i>→</i><article><small>RECEPTOR</small><strong>Instituto Horizonte</strong><span>CNPJ verificado • Mooca</span></article></div></section>
                <section><h2>Linha do tempo</h2><ol className="timeline"><li><b>Oferta publicada</b><span>28/07 • 14h02</span></li><li><b>Solicitação aprovada</b><span>28/07 • 14h28</span></li><li><b>Retirada iniciada</b><span>28/07 • 18h10</span></li><li><b>Recebimento confirmado</b><span>28/07 • 18h42</span></li></ol></section>
                <footer><p>Este comprovante registra a operação realizada na plataforma. A responsabilidade pela avaliação sanitária e pelo transporte permanece com os participantes conforme a legislação aplicável.</p><strong>Documento de demonstração • Gerado em 30/07/2026</strong></footer>
              </article>
            </>
          )}
        </div>
      </section>

      <nav className="mobile-bottom-nav" aria-label="Navegação móvel">
        {navItems.slice(0,5).map(([id, icon, label]) => <button key={id} className={view === id ? "selected" : ""} onClick={() => go(id)}><span>{icon}</span><small>{label === "Doadores próximos" ? "Ofertas" : label}</small></button>)}
      </nav>

      {selectedOffer && (
        <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && setSelectedOffer(null)}>
          <section className="offer-modal" role="dialog" aria-modal="true" aria-labelledby="offer-modal-title">
            <button className="modal-close" onClick={() => setSelectedOffer(null)} aria-label="Fechar">×</button>
            <div className="modal-food">{selectedOffer.emoji}<span>{selectedOffer.category}</span></div>
            <div className="modal-content">
              <span className="offer-code">{selectedOffer.id}</span><h2 id="offer-modal-title">{selectedOffer.title}</h2>
              <p className="donor-line">{selectedOffer.donor} {selectedOffer.verified && <span>✓ Verificado</span>}</p>
              <div className="detail-grid"><article><small>Quantidade</small><strong>{selectedOffer.quantity}</strong></article><article><small>Distância</small><strong>{selectedOffer.distance.toFixed(1).replace(".", ",")} km</strong></article><article><small>Consumir até</small><strong>{selectedOffer.expires}</strong></article><article><small>Retirada</small><strong>{selectedOffer.pickup}</strong></article></div>
              <div className="safety-box"><span>✓</span><div><strong>Conservação informada</strong><p>{selectedOffer.conservation}. O doador confirmou o checklist de segurança.</p></div></div>
              <div className="address-lock"><span>⌖</span><div><strong>Vila Prudente, São Paulo</strong><p>Endereço completo liberado após aprovação.</p></div></div>
              <button className="button button-primary" disabled={requestSent.includes(selectedOffer.id)} onClick={() => requestOffer(selectedOffer)}>{requestSent.includes(selectedOffer.id) ? "Solicitação enviada" : "Solicitar esta doação"}</button>
            </div>
          </section>
        </div>
      )}
      {toast && <div className="app-toast" role="status"><span>✓</span>{toast}</div>}
    </main>
  );
}
