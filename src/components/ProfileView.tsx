import React from 'react';
import { CAMILA_AVATAR_URL, formatKmPt } from '../data/pulseData';
import { UserProfile } from '../types/pulse';
import { AvatarPreview } from './AvatarPreview';
import { Icon } from './Icon';

interface ProfileViewProps {
  user: UserProfile;
  onEditOnboarding: () => void;
  onToggleAudioCues: () => void;
  onSignOut: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  user,
  onEditOnboarding,
  onToggleAudioCues,
  onSignOut,
}) => {
  return (
    <div className="flex flex-col gap-6 lg:gap-8 animate-surface-enter">
      <header className="flex items-center justify-between gap-3">
        <h1 className="font-headline text-headline-lg text-on-surface">
          Perfil
        </h1>
        <button
          type="button"
          onClick={onEditOnboarding}
          className="min-h-[44px] px-4 rounded-full bg-surface-container border border-outline-variant hover:border-primary text-on-surface font-label text-label-sm inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
        >
          <Icon name="edit" className="text-[16px] text-primary" />
          <span>Editar perfil</span>
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Card principal da usuária */}
        <section className="lg:col-span-5 p-6 rounded-xl bg-surface-container/80 backdrop-blur-md border border-outline-variant/60 flex flex-col items-center text-center gap-4">
          <AvatarPreview
            src={CAMILA_AVATAR_URL}
            alt={`Avatar de ${user.name}`}
            sizeClass="w-24 h-24"
            roupa={user.avatar.roupa}
            showEditBadge
          />
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-headline-md text-on-surface">
              {user.name}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              {user.email}
            </p>
            <p className="font-label text-label-sm text-primary pt-0.5">
              Avatar: {user.avatar.rosto} · {user.avatar.cabelo} · {user.avatar.roupa}
            </p>
          </div>

          <div className="w-full grid grid-cols-3 gap-2 pt-3 border-t border-outline-variant/50">
            <div className="flex flex-col">
              <span className="font-display text-headline-lg text-on-surface tabular-nums">
                {formatKmPt(user.weeklyKm)}
              </span>
              <span className="font-label text-label-sm text-on-surface-variant">km/sem</span>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-headline-lg text-primary tabular-nums">
                {user.weeklyWorkouts}
              </span>
              <span className="font-label text-label-sm text-on-surface-variant">treinos</span>
            </div>
            <div className="flex flex-col">
              <span className="font-display text-headline-lg text-secondary tabular-nums">
                {user.streakDays}
              </span>
              <span className="font-label text-label-sm text-on-surface-variant">dias</span>
            </div>
          </div>
        </section>

        {/* Preferências e informações */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <section className="p-5 rounded-xl bg-surface-container border border-outline-variant/60 flex flex-col gap-4">
            <h3 className="font-title text-title-md text-on-surface">
              Configurações de treino
            </h3>

            <div className="flex items-center justify-between gap-3 py-1">
              <span className="font-body text-body-md text-on-surface-variant">
                Nível atual
              </span>
              <span className="font-label text-label-lg text-primary">
                {user.level}
              </span>
            </div>

            <div className="flex items-start justify-between gap-3 py-1 border-t border-outline-variant/40 pt-3">
              <span className="font-body text-body-md text-on-surface-variant shrink-0">
                Esportes
              </span>
              <span className="font-label text-label-sm text-on-surface text-right">
                {user.sports.join(' · ')}
              </span>
            </div>

            <div className="flex items-start justify-between gap-3 py-1 border-t border-outline-variant/40 pt-3">
              <span className="font-body text-body-md text-on-surface-variant shrink-0">
                Objetivos ativos
              </span>
              <span className="font-label text-label-sm text-on-surface text-right">
                {user.goals.filter((g) => g.selected).map((g) => g.title).join(' · ') ||
                  'Nenhum objetivo marcado'}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 border-t border-outline-variant/40 pt-3">
              <div className="flex flex-col">
                <span className="font-body text-body-md text-on-surface">
                  Dicas por voz durante o treino
                </span>
                <span className="font-label text-label-sm text-on-surface-variant">
                  Feedback sonoro em português no player
                </span>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={user.audioCuesEnabled}
                onClick={onToggleAudioCues}
                className={`w-12 h-7 rounded-full p-0.5 transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-primary ${
                  user.audioCuesEnabled ? 'bg-primary' : 'bg-surface-container-high border border-outline-variant'
                }`}
              >
                <span
                  className={`block w-6 h-6 rounded-full transition-transform ${
                    user.audioCuesEnabled
                      ? 'translate-x-5 bg-on-primary'
                      : 'translate-x-0 bg-on-surface-variant'
                  }`}
                />
              </button>
            </div>
          </section>

          <button
            type="button"
            onClick={onSignOut}
            className="w-full min-h-[48px] px-6 rounded-full bg-surface-container border border-outline-variant hover:border-secondary text-on-surface font-label text-label-lg inline-flex items-center justify-center gap-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-secondary"
          >
            <Icon name="logout" className="text-[18px] text-secondary" />
            <span>Sair da conta</span>
          </button>
        </div>
      </div>
    </div>
  );
};
