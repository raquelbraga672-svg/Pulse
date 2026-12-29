import React, { useState } from 'react';
import {
  AVATAR_OPTIONS,
  CAMILA_AVATAR_URL,
  FITNESS_LEVELS,
  SPORTS_OPTIONS,
} from '../data/pulseData';
import {
  AvatarCategory,
  AvatarCustomization,
  FitnessLevel,
  GoalItem,
} from '../types/pulse';
import { AvatarPreview } from './AvatarPreview';
import { Icon } from './Icon';

interface OnboardingScreenProps {
  initialName: string;
  initialAvatar: AvatarCustomization;
  initialLevel: FitnessLevel;
  initialSports: string[];
  initialGoals: GoalItem[];
  onBack: () => void;
  onSkip: () => void;
  onComplete: (payload: {
    avatar: AvatarCustomization;
    level: FitnessLevel;
    sports: string[];
    goals: GoalItem[];
  }) => void;
}

const AVATAR_TABS: { key: AvatarCategory; icon: string }[] = [
  { key: 'Rosto', icon: 'face' },
  { key: 'Cabelo', icon: 'face_3' },
  { key: 'Roupa', icon: 'apparel' },
];

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({
  initialName,
  initialAvatar,
  initialLevel,
  initialSports,
  initialGoals,
  onBack,
  onSkip,
  onComplete,
}) => {
  const [activeTab, setActiveTab] = useState<AvatarCategory>('Rosto');
  const [avatar, setAvatar] = useState<AvatarCustomization>(initialAvatar);
  const [level, setLevel] = useState<FitnessLevel>(initialLevel);
  const [sports, setSports] = useState<string[]>(initialSports);
  const [goals, setGoals] = useState<GoalItem[]>(initialGoals);

  const selectedOptionForActiveTab =
    activeTab === 'Rosto'
      ? avatar.rosto
      : activeTab === 'Cabelo'
      ? avatar.cabelo
      : avatar.roupa;

  const handleSelectAvatarOption = (label: string) => {
    setAvatar((prev) => ({
      ...prev,
      rosto: activeTab === 'Rosto' ? label : prev.rosto,
      cabelo: activeTab === 'Cabelo' ? label : prev.cabelo,
      roupa: activeTab === 'Roupa' ? label : prev.roupa,
    }));
  };

  const handleToggleSport = (sport: string) => {
    setSports((prev) => {
      if (prev.includes(sport)) {
        return prev.length > 1 ? prev.filter((item) => item !== sport) : prev;
      }
      return [...prev, sport];
    });
  };

  const handleToggleGoal = (goalId: string) => {
    setGoals((prev) =>
      prev.map((goal) =>
        goal.id === goalId ? { ...goal, selected: !goal.selected } : goal
      )
    );
  };

  const handleFinish = () => {
    onComplete({ avatar, level, sports, goals });
  };

  return (
    <div className="min-h-screen w-full bg-surface text-on-surface">
      <div className="w-full max-w-md lg:max-w-5xl mx-auto px-5 py-6 lg:px-10 lg:py-10 flex flex-col gap-6 lg:gap-8 animate-surface-enter">
        {/* Cabeçalho com progresso do onboarding */}
        <header className="flex flex-col gap-3">
          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={onBack}
              aria-label="Voltar"
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container border border-outline-variant text-on-surface hover:border-primary/60 transition-transform duration-150 active:scale-95 focus-visible:outline-2 focus-visible:outline-primary cursor-pointer"
            >
              <Icon name="arrow_back" className="text-[18px]" />
            </button>
            <span className="font-mono text-mono-md text-on-surface-variant tabular-nums whitespace-nowrap">
              Passo 2 de 2
            </span>
            <button
              type="button"
              onClick={onSkip}
              className="min-h-[44px] px-2 font-label text-label-sm text-on-surface-variant hover:text-on-surface whitespace-nowrap focus-visible:outline-2 focus-visible:outline-primary rounded cursor-pointer"
            >
              Pular
            </button>
          </div>

          {/* Barra de progresso */}
          <div className="w-full h-1.5 rounded-full bg-surface-container-high overflow-hidden">
            <div className="h-full w-4/5 rounded-full bg-primary transition-all duration-300" />
          </div>

          <div className="flex flex-col gap-1 pt-1">
            <h1 className="font-headline text-headline-lg lg:text-display-md-mobile text-on-surface">
              Personalize seu perfil
            </h1>
            <p className="font-body text-body-md text-on-surface-variant">
              Crie seu avatar e conte ao Coach IA como você gosta de treinar.
            </p>
          </div>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 pb-6 items-start">
          {/* Seção 1: Criador de Avatar */}
          <section className="lg:col-span-5 lg:sticky lg:top-8 w-full p-6 rounded-xl bg-surface-container/80 backdrop-blur-md border border-outline-variant/60 flex flex-col gap-5">
            <div className="flex items-center gap-4">
              <AvatarPreview
                src={CAMILA_AVATAR_URL}
                alt={`Prévia do avatar de ${initialName}`}
                sizeClass="w-20 h-20"
                roupa={avatar.roupa}
                showEditBadge
              />
              <div className="flex flex-col gap-1 min-w-0">
                <h2 className="font-title text-title-md text-on-surface">
                  Seu avatar atlético
                </h2>
                <p className="font-body text-body-md text-on-surface-variant">
                  Toque para ajustar rosto, cabelo e roupa esportiva.
                </p>
                <p className="font-label text-label-sm text-primary tabular-nums truncate">
                  {avatar.rosto} · {avatar.cabelo} · {avatar.roupa}
                </p>
              </div>
            </div>

            {/* Abas de personalização do avatar */}
            <div
              className="grid grid-cols-3 gap-2"
              role="tablist"
              aria-label="Categorias do avatar"
            >
              {AVATAR_TABS.map((tab) => {
                const isSelected = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveTab(tab.key)}
                    className={`min-h-[44px] py-2 px-3 rounded-full font-label text-label-sm flex items-center justify-center gap-1.5 whitespace-nowrap transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-primary ${
                      isSelected
                        ? 'bg-primary-container border border-primary text-on-primary-container'
                        : 'bg-surface-container-low border border-outline-variant text-on-surface-variant hover:border-outline'
                    }`}
                  >
                    <Icon name={tab.icon} className="text-[16px]" />
                    <span>{tab.key}</span>
                  </button>
                );
              })}
            </div>

            {/* Opções da aba ativa */}
            <div className="grid grid-cols-4 gap-2">
              {AVATAR_OPTIONS[activeTab].map((opt) => {
                const isSelected = selectedOptionForActiveTab === opt.label;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleSelectAvatarOption(opt.label)}
                    className={`min-h-[76px] px-1 py-2.5 min-w-0 rounded-lg flex flex-col items-center justify-center gap-1.5 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-primary ${
                      isSelected
                        ? 'bg-surface-container-high border-2 border-primary'
                        : 'bg-surface-container-low border border-outline-variant hover:border-primary/60'
                    }`}
                  >
                    <Icon
                      name={opt.icon}
                      className={`text-[22px] ${
                        isSelected ? 'text-primary' : 'text-on-surface-variant'
                      }`}
                    />
                    <span
                      className={`font-label text-label-sm truncate max-w-full ${
                        isSelected ? 'text-on-surface' : 'text-on-surface-variant'
                      }`}
                    >
                      {opt.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Coluna direita: Questionário */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            {/* Seção 2: Nível atual */}
            <section className="flex flex-col gap-3">
              <h2 className="font-title text-title-md text-on-surface">
                Qual é o seu nível atual?
              </h2>
              <div className="grid grid-cols-3 gap-2.5">
                {FITNESS_LEVELS.map((item) => {
                  const isSelected = level === item.value;
                  return (
                    <button
                      key={item.value}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setLevel(item.value)}
                      className={`min-h-[76px] px-2 py-3 min-w-0 rounded-lg font-label text-label-sm flex flex-col items-center justify-center gap-1.5 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-primary ${
                        isSelected
                          ? 'bg-primary-container border border-primary text-on-primary-container'
                          : 'bg-surface-container border border-outline-variant text-on-surface-variant hover:border-outline'
                      }`}
                    >
                      <Icon name={item.icon} className="text-[22px]" />
                      <span className="truncate max-w-full">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Seção 3: Esportes favoritos */}
            <section className="flex flex-col gap-3">
              <h2 className="font-title text-title-md text-on-surface">
                Esportes favoritos
              </h2>
              <div className="flex flex-wrap gap-2">
                {SPORTS_OPTIONS.map((sport) => {
                  const isSelected = sports.includes(sport);
                  return (
                    <button
                      key={sport}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => handleToggleSport(sport)}
                      className={`min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-label text-label-sm whitespace-nowrap transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-primary ${
                        isSelected
                          ? 'bg-primary-container border border-primary text-on-primary-container'
                          : 'bg-surface-container border border-outline-variant text-on-surface hover:border-outline'
                      }`}
                    >
                      <span>{sport}</span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Seção 4: Objetivos principais */}
            <section className="flex flex-col gap-3">
              <h2 className="font-title text-title-md text-on-surface">
                Seus objetivos principais
              </h2>
              <div className="grid grid-cols-1 gap-2.5">
                {goals.map((goal) => (
                  <button
                    key={goal.id}
                    type="button"
                    aria-pressed={goal.selected}
                    onClick={() => handleToggleGoal(goal.id)}
                    className={`w-full p-4 rounded-xl flex items-center justify-between gap-3 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-primary ${
                      goal.selected
                        ? 'bg-primary-container/60 border border-primary'
                        : 'bg-surface-container border border-outline-variant hover:border-primary/60'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <Icon
                        name={goal.icon}
                        className={`text-[22px] shrink-0 ${
                          goal.selected ? 'text-primary' : 'text-on-surface-variant'
                        }`}
                      />
                      <div className="flex flex-col gap-0.5 min-w-0">
                        <h3 className="font-title text-title-md text-on-surface truncate">
                          {goal.title}
                        </h3>
                        <p
                          className={`font-label text-label-sm ${
                            goal.selected
                              ? 'text-on-primary-container'
                              : 'text-on-surface-variant'
                          }`}
                        >
                          {goal.subtitle}
                        </p>
                      </div>
                    </div>
                    <Icon
                      name={goal.selected ? 'check_circle' : 'radio_button_unchecked'}
                      filled={goal.selected}
                      className={`text-[24px] shrink-0 ${
                        goal.selected ? 'text-primary' : 'text-outline'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </section>

            {/* CTA Final */}
            <button
              type="button"
              onClick={handleFinish}
              className="w-full min-h-[50px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-label text-label-lg whitespace-nowrap transition-transform duration-150 hover:scale-[1.01] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary cursor-pointer"
            >
              <span>Concluir e conhecer meu Coach</span>
              <Icon name="arrow_forward" className="text-[18px]" />
            </button>
          </div>
        </main>
      </div>
    </div>
  );
};
