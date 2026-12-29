import React from 'react';
import { buildLeaderboard, formatKmPt } from '../data/pulseData';
import { FriendActivity, UserProfile } from '../types/pulse';
import { AvatarPreview } from './AvatarPreview';
import { Icon } from './Icon';

interface FriendsViewProps {
  user: UserProfile;
  feed: FriendActivity[];
  onToggleCheer: (activityId: string) => void;
  onShowToast: (message: string) => void;
}

export const FriendsView: React.FC<FriendsViewProps> = ({
  user,
  feed,
  onToggleCheer,
  onShowToast,
}) => {
  const leaderboard = buildLeaderboard(user.name, user.weeklyKm, user.streakDays);

  return (
    <div className="flex flex-col gap-6 lg:gap-8 animate-surface-enter">
      <header className="flex items-center justify-between gap-3">
        <div className="flex flex-col gap-1">
          <span className="font-label text-label-sm text-primary">
            Grupo de corrida
          </span>
          <h1 className="font-headline text-headline-lg text-on-surface">
            Amigos
          </h1>
        </div>
        <button
          type="button"
          onClick={() => onShowToast('Link de convite copiado para compartilhar.')}
          className="min-h-[44px] px-4 rounded-full bg-surface-container border border-outline-variant hover:border-primary text-on-surface font-label text-label-sm inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
        >
          <Icon name="person_add" className="text-[18px] text-primary" />
          <span>Convidar</span>
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Ranking semanal */}
        <section className="lg:col-span-5 flex flex-col gap-3">
          <h2 className="font-headline text-headline-md text-on-surface">
            Ranking da semana
          </h2>
          <div className="p-4 rounded-xl bg-surface-container border border-outline-variant/60 flex flex-col divide-y divide-outline-variant/40">
            {leaderboard.map((entry, idx) => (
              <div
                key={entry.id}
                className="py-3 first:pt-1 last:pb-1 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-6 text-center font-mono text-mono-md tabular-nums shrink-0 ${
                      idx === 0 ? 'text-primary' : 'text-on-surface-variant'
                    }`}
                  >
                    {idx + 1}º
                  </span>
                  <AvatarPreview
                    src={entry.avatar}
                    alt={`Avatar de ${entry.name}`}
                    sizeClass="w-10 h-10"
                    roupa={entry.isCurrentUser ? user.avatar.roupa : idx === 0 ? 'Neon' : 'Coral'}
                    fallbackInitials={entry.name.slice(0, 2).toUpperCase()}
                  />
                  <div className="flex flex-col min-w-0">
                    <span className="font-title text-title-md text-on-surface truncate">
                      {entry.isCurrentUser ? `${entry.name} (você)` : entry.name}
                    </span>
                    <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                      {entry.streak} dias seguidos
                    </span>
                  </div>
                </div>
                <span className="font-mono text-mono-md text-primary tabular-nums whitespace-nowrap shrink-0">
                  {formatKmPt(entry.kmWeek)} km
                </span>
              </div>
            ))}
          </div>

          {/* Desafio coletivo */}
          <article className="p-5 rounded-xl bg-primary-container/40 border border-primary/50 flex flex-col gap-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-label-sm text-primary">
                Desafio de dezembro
              </span>
              <span className="font-mono text-mono-md text-on-primary-container tabular-nums">
                56 / 80 km
              </span>
            </div>
            <h3 className="font-title text-title-md text-on-surface">
              Meta coletiva: 80 km em grupo
            </h3>
            <div className="w-full h-2 rounded-full bg-surface-container-high overflow-hidden">
              <div className="h-full w-[70%] rounded-full bg-primary" />
            </div>
            <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
              Faltam 24 km · encerra em 10 dias
            </span>
          </article>
        </section>

        {/* Feed de atividades */}
        <section className="lg:col-span-7 flex flex-col gap-3">
          <h2 className="font-headline text-headline-md text-on-surface">
            Atividades recentes
          </h2>
          <div className="flex flex-col gap-3">
            {feed.map((item) => (
              <article
                key={item.id}
                className="p-5 rounded-xl bg-surface-container border border-outline-variant/60 flex flex-col gap-3.5"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <AvatarPreview
                      src={item.avatar}
                      alt={`Avatar de ${item.name}`}
                      sizeClass="w-11 h-11"
                      roupa={item.accent === 'primary' ? 'Neon' : 'Coral'}
                      fallbackInitials={item.name.slice(0, 2).toUpperCase()}
                    />
                    <div className="flex flex-col min-w-0">
                      <span className="font-title text-title-md text-on-surface truncate">
                        {item.name}
                      </span>
                      <span className="font-label text-label-sm text-on-surface-variant">
                        {item.timeAgo}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  <h3 className="font-body text-body-lg text-on-surface">
                    {item.activity}
                  </h3>
                  <span className="font-mono text-mono-md text-primary tabular-nums">
                    {item.metrics}
                  </span>
                </div>

                <div className="pt-2 border-t border-outline-variant/40 flex items-center justify-between">
                  <button
                    type="button"
                    aria-pressed={item.cheered}
                    onClick={() => onToggleCheer(item.id)}
                    className={`min-h-[40px] px-4 rounded-full border font-label text-label-sm inline-flex items-center gap-1.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-primary ${
                      item.cheered
                        ? 'bg-secondary-container border-secondary text-on-secondary-container'
                        : 'bg-surface-container-low border-outline-variant text-on-surface-variant hover:text-on-surface'
                    }`}
                  >
                    <Icon
                      name="local_fire_department"
                      filled={item.cheered}
                      className={`text-[18px] ${
                        item.cheered ? 'text-secondary' : 'text-on-surface-variant'
                      }`}
                    />
                    <span className="tabular-nums">
                      {item.cheered ? 'Incentivado' : 'Incentivar'} · {item.cheers}
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
