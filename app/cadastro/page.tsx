"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function CadastroPage() {
  const router = useRouter();
  const params = useSearchParams();
  const [role, setRole] = useState(params.get("tipo") === "doador" ? "doador" : "ong");
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "").trim();
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");
    const confirmation = String(form.get("confirmation") ?? "");
    const terms = form.get("terms");
    if (!name || !email || password.length < 6 || password !== confirmation || !terms) {
      setError("Revise os campos, confirme as senhas e aceite os termos para continuar.");
      return;
    }
    localStorage.setItem("demether-demo-user", JSON.stringify({ name, email, role }));
    const phone = String(form.get("phone") ?? "");
    const document = String(form.get("document") ?? "");
    fetch("/api/profiles", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, role, phone, document }),
    }).catch(() => { /* O cadastro demonstrativo segue disponível localmente. */ });
    router.push("/painel?novo=1");
  }

  return (
    <main className="auth-page">
      <aside className="auth-side">
        <Link className="brand" href="/"><span className="brand-mark">D</span><span>Demether</span></Link>
        <h1>Faça parte dessa corrente do bem!</h1>
        <p>Cadastre seu estabelecimento ou organização e ajude a conectar alimentos a quem mais precisa.</p>
      </aside>
      <section className="auth-form-wrap">
        <form className="auth-form" onSubmit={submit}>
          <span className="eyebrow">Novo participante</span>
          <h2>Criar sua conta</h2>
          <p>Preencha apenas os dados essenciais para começar.</p>
          <span className="group-label">Tipo de conta</span>
          <div className="type-cards">
            <label className="type-card">
              <input type="radio" name="role" value="doador" checked={role === "doador"} onChange={() => setRole("doador")} />
              <span><strong>▤ Sou doador</strong><small>Tenho um estabelecimento e quero disponibilizar alimentos.</small></span>
            </label>
            <label className="type-card">
              <input type="radio" name="role" value="ong" checked={role === "ong"} onChange={() => setRole("ong")} />
              <span><strong>⌂ Sou ONG</strong><small>Represento uma organização e quero receber doações.</small></span>
            </label>
          </div>
          <div className="field-row">
            <div className="field">
              <label htmlFor="name">{role === "ong" ? "Nome da organização" : "Nome do estabelecimento"}</label>
              <input id="name" name="name" placeholder={role === "ong" ? "Instituto Esperança" : "Restaurante Sabor & Cia."} />
            </div>
            <div className="field">
              <label htmlFor="email">E-mail</label>
              <input id="email" name="email" type="email" placeholder="contato@exemplo.org" />
            </div>
          </div>
          <div className="field-row">
            <div className="field"><label htmlFor="phone">Telefone</label><input id="phone" name="phone" inputMode="tel" placeholder="(11) 99999-0000" /></div>
            <div className="field"><label htmlFor="document">CNPJ</label><input id="document" name="document" inputMode="numeric" placeholder="00.000.000/0001-00" /></div>
          </div>
          <div className="field-row">
            <div className="field"><label htmlFor="password">Senha</label><input id="password" name="password" type="password" placeholder="Mínimo de 6 caracteres" /></div>
            <div className="field"><label htmlFor="confirmation">Confirmar senha</label><input id="confirmation" name="confirmation" type="password" placeholder="Repita a senha" /></div>
          </div>
          <label className="terms"><input type="checkbox" name="terms" /><span>Li e concordo com os <a href="#termos">Termos de Uso</a> e a <a href="#privacidade">Política de Privacidade</a>.</span></label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button button-primary" type="submit">Cadastrar</button>
          <div className="divider">ou</div>
          <Link className="button button-secondary" href="/login">Já tenho uma conta: entrar</Link>
        </form>
      </section>
    </main>
  );
}
