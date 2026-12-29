import React from 'react';
import { CAMILA_AVATAR_URL } from '../data/pulseData';
import { NavTab, UserProfile } from '../types/pulse';
import { AvatarPreview } from './AvatarPreview';
import { Icon } from './Icon';

interface AppShellProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  user: UserProfile;
  children: React.ReactNode;
}

const NAV_ITEMS: { id: NavTab; label: string; icon: string }[] = [
  { id: 'inicio', label: 'Início', icon: 'home' },
  { id: 'treino', label: 'Treino', icon: 'exercise' },
  { id: 'coach', label: 'Coach IA', icon: 'graphic_eq' },
  { id: 'amigos', label: 'Amigos', icon: 'group' },
  { id: 'perfil', label: 'Perfil', icon: 'person' },
];

export const AppShell: React.FC<AppShellProps> = ({
  activeTab,
  onSelectTab,
  user,
  children,
}) => {
  return (
    <div className="min-h-screen w-full bg-surface text-on-surface flex">
      {/* Navegação lateral desktop (expande o app sem aprisionar em max-w-md no desktop) */}
      <aside className="hidden lg:flex lg:w-64 lg:fixed lg:inset-y-0 lg:left-0 lg:flex-col lg:justify-between bg-surface-container-low border-r border-outline-variant/60 px-5 py-6 z-30">
        <div className="flex flex-col gap-8">
          <div className="flex items-center gap-2.5 px-2">
            <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center shrink-0">
              <Icon name="graphic_eq" className="text-[20px] text-on-primary" />
            </div>
            <span className="font-headline text-headline-lg text-on-surface tracking-tight whitespace-nowrap">
              Pulse
            </span>
          </div>

          <nav aria-label="Navegação principal" className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`min-h-[46px] px-3.5 py-2.5 rounded-xl flex items-center gap-3 font-label text-label-lg whitespace-nowrap transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-primary ${
                    isActive
                      ? 'bg-primary-container text-on-primary-container border border-primary/40'
                      : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container border border-transparent'
                  }`}
                >
                  <Icon name={item.icon} filled={isActive} className="text-[22px]" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <button
          type="button"
          onClick={() => onSelectTab('perfil')}
          className="p-3 rounded-xl bg-surface-container border border-outline-variant/60 hover:border-primary/50 flex items-center gap-3 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
        >
          <AvatarPreview
            src={CAMILA_AVATAR_URL}
            alt={`Avatar de ${user.name}`}
            sizeClass="w-10 h-10"
            roupa={user.avatar.roupa}
          />
          <div className="flex flex-col min-w-0">
            <span className="font-title text-title-md text-on-surface truncate">
              {user.name}
            </span>
            <span className="font-label text-label-sm text-on-surface-variant truncate tabular-nums">
              {user.streakDays} dias · {user.level}
            </span>
          </div>
        </button>
      </aside>

      {/* Conteúdo principal */}
      <div className="flex-1 w-full lg:pl-64">
        <div className="w-full max-w-md lg:max-w-5xl mx-auto px-5 pt-6 pb-28 lg:px-10 lg:py-8">
          {children}
        </div>
      </div>

      {/* Barra de navegação inferior fixa com 5 abas (mobile & tablet) */}
      <nav
        aria-label="Navegação principal"
        className="lg:hidden fixed bottom-0 left-0 right-0 z-30 flex justify-center px-5 pb-3 pointer-events-none"
      >
        <div className="w-full max-w-md pointer-events-auto rounded-xl bg-surface-container/90 backdrop-blur-md border border-outline-variant/60 px-2 py-1.5 grid grid-cols-5 items-center">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`min-h-[48px] flex flex-col items-center justify-center gap-0.5 py-1 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-primary rounded-lg ${
                  isActive
                    ? 'text-primary'
                    : 'text-on-surface-variant hover:text-on-surface'
                }`}
              >
                <Icon name={item.icon} filled={isActive} className="text-[22px]" />
                <span className="font-label text-[11px] leading-4 whitespace-nowrap">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
