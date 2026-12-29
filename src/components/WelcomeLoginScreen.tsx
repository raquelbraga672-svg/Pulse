import React, { useState } from 'react';
import { HERO_IMAGE_URL } from '../data/pulseData';
import { Icon } from './Icon';

interface WelcomeLoginScreenProps {
  defaultEmail: string;
  onEmailLogin: (email: string) => void;
  onGoogleLogin: () => void;
  onCreateAccount: () => void;
  onShowToast: (message: string) => void;
}

export const WelcomeLoginScreen: React.FC<WelcomeLoginScreenProps> = ({
  defaultEmail,
  onEmailLogin,
  onGoogleLogin,
  onCreateAccount,
  onShowToast,
}) => {
  const [email, setEmail] = useState(defaultEmail);
  const [password, setPassword] = useState('••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [heroError, setHeroError] = useState(false);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const cleanedEmail = email.trim() || 'camila@exemplo.com.br';
    onEmailLogin(cleanedEmail);
  };

  return (
    <div className="min-h-screen w-full bg-surface text-on-surface flex items-center justify-center">
      <div className="w-full max-w-md lg:max-w-5xl min-h-screen lg:min-h-[680px] mx-auto px-5 py-6 lg:px-10 lg:py-10 flex flex-col lg:grid lg:grid-cols-12 lg:gap-10 justify-between lg:items-stretch animate-surface-enter">
        {/* Topo / Coluna esquerda desktop: Marca Pulse e destaque visual de voz */}
        <header className="lg:col-span-6 flex flex-col gap-4 lg:gap-6 pt-3 lg:pt-0 lg:justify-between">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 shrink-0">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <Icon name="graphic_eq" className="text-[22px] text-on-primary" />
              </div>
              <span className="font-headline text-headline-lg text-on-surface tracking-tight whitespace-nowrap">
                Pulse
              </span>
            </div>
            <span className="px-3 py-1 rounded-full bg-surface-container border border-outline-variant font-label text-label-sm text-on-surface-variant whitespace-nowrap shrink-0">
              Coach IA por voz
            </span>
          </div>

          {/* Hero visual compacto no mobile e expandido no desktop */}
          <div className="relative rounded-xl overflow-hidden border border-outline-variant/60 bg-surface-container-low lg:flex-1 lg:min-h-[420px]">
            {!heroError ? (
              <img
                src={HERO_IMAGE_URL}
                alt="Corredora em treino noturno urbano"
                referrerPolicy="no-referrer"
                onError={() => setHeroError(true)}
                className="w-full h-48 sm:h-56 lg:h-full object-cover opacity-85"
              />
            ) : (
              <div className="w-full h-48 sm:h-56 lg:h-full bg-gradient-to-br from-surface-container-high via-surface-container to-surface flex items-center justify-center">
                <Icon name="directions_run" className="text-6xl text-primary/40" />
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/55 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 lg:bottom-6 lg:left-6 lg:right-6 flex items-end justify-between gap-3">
              <div className="flex flex-col gap-1.5">
                <h1 className="font-display text-display-md-mobile lg:text-display-md text-on-surface text-balance">
                  Treine com quem te ouve.
                </h1>
                <p className="font-body text-body-md lg:text-body-lg text-on-surface-variant text-pretty max-w-sm">
                  Seu personal trainer com IA adaptado ao seu ritmo e humor de hoje.
                </p>
              </div>
              <div className="relative shrink-0">
                <span className="absolute inset-0 rounded-full bg-primary animate-voice-ring pointer-events-none" />
                <button
                  type="button"
                  onClick={() =>
                    onShowToast('Coach IA: faça login para conversar por voz durante o treino.')
                  }
                  aria-label="Ouvir apresentação do Coach IA"
                  className="relative w-11 h-11 rounded-full bg-primary text-on-primary flex items-center justify-center transition-transform duration-150 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <Icon name="mic" className="text-[22px]" />
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* Coluna direita desktop: Card principal de Login (Glassmorphism) */}
        <div className="lg:col-span-6 flex flex-col justify-center gap-6 mt-6 lg:mt-0">
          <main className="w-full">
            <section className="w-full p-6 lg:p-8 rounded-xl bg-surface-container/80 backdrop-blur-md border border-outline-variant/60 flex flex-col gap-5">
              <header className="flex flex-col gap-1">
                <h2 className="font-headline text-headline-md text-on-surface">
                  Entrar na sua conta
                </h2>
                <p className="font-body text-body-md text-on-surface-variant">
                  Continue sua sequência de treinos e metas.
                </p>
              </header>

              <form className="flex flex-col gap-3.5" onSubmit={handleSubmit}>
                {/* E-mail */}
                <label className="w-full flex flex-col gap-1.5">
                  <span className="font-label text-label-sm text-on-surface-variant">E-mail</span>
                  <div className="relative flex items-center">
                    <Icon
                      name="mail"
                      className="absolute left-4 text-on-surface-variant text-[18px] pointer-events-none"
                    />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="camila@exemplo.com.br"
                      inputMode="email"
                      autoComplete="email"
                      className="w-full min-h-[46px] pl-11 pr-4 py-3 rounded-md bg-surface-container-low border border-outline-variant text-on-surface placeholder-on-surface-variant font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors"
                    />
                  </div>
                </label>

                {/* Senha */}
                <label className="w-full flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-label text-label-sm text-on-surface-variant">Senha</span>
                    <button
                      type="button"
                      onClick={() =>
                        onShowToast('Enviamos um link de recuperação para o seu e-mail.')
                      }
                      className="font-label text-label-sm text-primary hover:underline whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded"
                    >
                      Esqueci a senha
                    </button>
                  </div>
                  <div className="relative flex items-center">
                    <Icon
                      name="lock"
                      className="absolute left-4 text-on-surface-variant text-[18px] pointer-events-none"
                    />
                    <input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      autoComplete="current-password"
                      className="w-full min-h-[46px] pl-11 pr-12 py-3 rounded-md bg-surface-container-low border border-outline-variant text-on-surface placeholder-on-surface-variant font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                      className="absolute right-2 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full text-on-surface-variant hover:text-on-surface focus-visible:outline-2 focus-visible:outline-primary"
                    >
                      <Icon
                        name={showPassword ? 'visibility_off' : 'visibility'}
                        className="text-[18px]"
                      />
                    </button>
                  </div>
                </label>

                {/* CTA Entrar */}
                <button
                  type="submit"
                  className="w-full min-h-[48px] mt-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg whitespace-nowrap transition-transform duration-150 hover:scale-[1.01] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer"
                >
                  <span>Entrar com e-mail</span>
                </button>
              </form>

              {/* Divisor */}
              <div className="flex items-center gap-3">
                <div className="h-px flex-1 bg-outline-variant" />
                <span className="font-label text-label-sm text-on-surface-variant">ou</span>
                <div className="h-px flex-1 bg-outline-variant" />
              </div>

              {/* Login com Google */}
              <button
                type="button"
                onClick={onGoogleLogin}
                className="w-full min-h-[48px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-surface-container-high text-on-surface border border-outline-variant hover:border-primary/60 font-label text-label-lg whitespace-nowrap transition-transform duration-150 hover:scale-[1.01] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer"
              >
                <Icon name="account_circle" className="text-[20px] text-primary" />
                <span>Continuar com Google</span>
              </button>
            </section>
          </main>

          {/* Rodapé de cadastro */}
          <footer className="flex items-center justify-center gap-1.5 pb-2 lg:pb-0">
            <span className="font-body text-body-md text-on-surface-variant">
              Primeira vez no Pulse?
            </span>
            <button
              type="button"
              onClick={onCreateAccount}
              className="font-label text-label-lg text-primary hover:underline whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary rounded cursor-pointer"
            >
              Criar conta grátis
            </button>
          </footer>
        </div>
      </div>
    </div>
  );
};
