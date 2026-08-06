"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const password = String(form.get("password") ?? "");
    if (!email || password.length < 6) {
      setError("Digite um e-mail válido e uma senha com pelo menos 6 caracteres.");
      return;
    }
    localStorage.setItem("demether-demo-user", JSON.stringify({ email, role: "ong" }));
    router.push("/painel");
  }

  return (
    <main className="auth-page">
      <aside className="auth-side">
        <Link className="brand" href="/"><span className="brand-mark">D</span><span>Demether</span></Link>
        <h1>Bem-vindo de volta!</h1>
        <p>Continue conectando alimentos próprios para consumo a organizações que transformam comunidades.</p>
        <div className="auth-flow" aria-hidden="true">
          <span>DOADOR<br />▤</span><i>→</i><span>♡<br />DOAÇÃO</span><i>→</i><span>ONG<br />⌂</span>
        </div>
      </aside>
      <section className="auth-form-wrap">
        <form className="auth-form" onSubmit={submit}>
          <span className="eyebrow">Acesso à plataforma</span>
          <h2>Entrar na sua conta</h2>
          <p>Acesse o ambiente demonstrativo e continue fazendo a diferença.</p>
          <div className="field">
            <label htmlFor="email">Usuário ou e-mail</label>
            <input id="email" name="email" type="email" autoComplete="email" placeholder="exemplo@ong.org.br" />
          </div>
          <div className="field">
            <label htmlFor="password">Senha</label>
            <div className="input-wrap">
              <input id="password" name="password" type={showPassword ? "text" : "password"} autoComplete="current-password" placeholder="Digite sua senha" />
              <button className="password-toggle" type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}>{showPassword ? "◉" : "◎"}</button>
            </div>
          </div>
          <div className="form-meta">
            <label><input type="checkbox" /> Lembrar de mim</label>
            <a href="#recuperar">Esqueci minha senha</a>
          </div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button button-primary" type="submit">Entrar</button>
          <div className="divider">ou</div>
          <Link className="button button-secondary" href="/signin-with-chatgpt?return_to=%2Fpainel">Entrar com ChatGPT</Link>
          <div className="divider">primeiro acesso</div>
          <Link className="button button-secondary" href="/cadastro">Criar uma conta</Link>
          <div className="auth-info"><span>✓</span><span><strong>Ambiente demonstrativo do TCC</strong>Use qualquer e-mail e uma senha com 6 caracteres para conhecer o fluxo.</span></div>
        </form>
      </section>
    </main>
  );
}
