import React, { useRef, useState } from 'react';
import { CoachMessage, MoodKey } from '../types/pulse';
import { Icon } from './Icon';

interface CoachViewProps {
  userName: string;
  selectedMood: MoodKey;
  messages: CoachMessage[];
  onSendMessage: (text: string) => void;
  onApplySuggestedMood: (mood: MoodKey) => void;
}

const QUICK_PROMPTS = [
  'Estou cansada hoje',
  'Quero correr mais rápido',
  'Dica para a barra fixa',
  'Como recuperar melhor?',
];

export const CoachView: React.FC<CoachViewProps> = ({
  userName,
  selectedMood,
  messages,
  onSendMessage,
  onApplySuggestedMood,
}) => {
  const [input, setInput] = useState('');
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef<{ stop: () => void } | null>(null);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;
    onSendMessage(trimmed);
    setInput('');
  };

  const handleVoiceToggle = () => {
    if (listening) {
      try {
        recognitionRef.current?.stop();
      } catch {
        // ignore
      }
      setListening(false);
      return;
    }

    const win = window as unknown as {
      SpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
        onerror: (() => void) | null;
        onend: (() => void) | null;
        start: () => void;
        stop: () => void;
      };
      webkitSpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
        onerror: (() => void) | null;
        onend: (() => void) | null;
        start: () => void;
        stop: () => void;
      };
    };

    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;
    setListening(true);

    if (SpeechRec) {
      try {
        const rec = new SpeechRec();
        rec.lang = 'pt-BR';
        rec.interimResults = false;
        rec.onresult = (event) => {
          const transcript = event.results[0]?.[0]?.transcript;
          setListening(false);
          if (transcript) {
            onSendMessage(transcript);
          }
        };
        rec.onerror = () => {
          setListening(false);
        };
        rec.onend = () => {
          setListening(false);
        };
        recognitionRef.current = rec;
        rec.start();
        return;
      } catch {
        // fallback below
      }
    }

    window.setTimeout(() => {
      setListening(false);
      onSendMessage('Estou com energia total hoje, quero um treino forte!');
    }, 1500);
  };

  return (
    <div className="flex flex-col gap-6 animate-surface-enter">
      <header className="flex items-center justify-between gap-3">
        <div className="flex flex-col gap-1">
          <span className="font-label text-label-sm text-primary">
            Personal trainer por voz
          </span>
          <h1 className="font-headline text-headline-lg text-on-surface">
            Coach IA
          </h1>
        </div>
        <span className="font-label text-label-sm text-on-surface-variant">
          Humor atual: {selectedMood}
        </span>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Orbe de voz interativo */}
        <section className="lg:col-span-5 p-6 rounded-xl bg-surface-container/80 backdrop-blur-md border border-outline-variant/60 flex flex-col items-center gap-5 text-center">
          <div className="relative flex items-center justify-center my-3">
            <span
              className={`absolute w-28 h-28 rounded-full pointer-events-none ${
                listening
                  ? 'bg-secondary/35 animate-mic-halo-fast'
                  : 'bg-primary/25 animate-mic-halo'
              }`}
            />
            <button
              type="button"
              onClick={handleVoiceToggle}
              aria-label={listening ? 'Parar escuta' : 'Falar com o Coach IA'}
              className={`relative w-20 h-20 rounded-full flex items-center justify-center transition-transform duration-150 hover:scale-105 active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 ${
                listening
                  ? 'bg-secondary text-on-secondary focus-visible:outline-secondary'
                  : 'bg-primary text-on-primary focus-visible:outline-primary'
              }`}
            >
              <Icon name={listening ? 'graphic_eq' : 'mic'} className="text-[34px]" />
            </button>
          </div>

          <div className="flex items-center justify-center gap-1.5 h-6" aria-hidden="true">
            {[0, 120, 240, 100, 300, 160, 60].map((delay, idx) => (
              <span
                key={idx}
                className={`w-1 rounded-full h-full transition-colors ${
                  listening ? 'bg-secondary animate-voice-bar' : 'bg-primary/45 h-2'
                }`}
                style={listening ? { animationDelay: `${delay}ms` } : undefined}
              />
            ))}
          </div>

          <div className="flex flex-col gap-1">
            <h2 className="font-title text-title-md text-on-surface">
              {listening ? `Ouvindo você, ${userName}...` : 'Pronto para ouvir você'}
            </h2>
            <p className="font-body text-body-md text-on-surface-variant">
              Conte como dormiu, seu nível de energia ou peça dicas técnicas.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 pt-1">
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => onSendMessage(prompt)}
                className="min-h-[38px] px-3.5 py-1.5 rounded-full bg-surface-container-low border border-outline-variant hover:border-primary text-on-surface font-label text-label-sm whitespace-nowrap cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-primary"
              >
                {prompt}
              </button>
            ))}
          </div>
        </section>

        {/* Conversa e envio por texto */}
        <section className="lg:col-span-7 flex flex-col gap-4">
          <div className="flex flex-col gap-3 max-h-[420px] overflow-y-auto pr-1">
            {messages.map((msg) => {
              const isCoach = msg.sender === 'coach';
              return (
                <article
                  key={msg.id}
                  className={`p-4 rounded-xl flex flex-col gap-2 max-w-[92%] ${
                    isCoach
                      ? 'bg-surface-container border border-outline-variant/60 self-start'
                      : 'bg-primary-container border border-primary/50 self-end'
                  }`}
                >
                  <p
                    className={`font-body text-body-md ${
                      isCoach ? 'text-on-surface' : 'text-on-primary-container'
                    }`}
                  >
                    {msg.text}
                  </p>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-label text-[11px] text-on-surface-variant tabular-nums">
                      {isCoach ? 'Coach IA' : userName} · {msg.time}
                    </span>
                    {isCoach && msg.suggestedMood && (
                      <button
                        type="button"
                        onClick={() => onApplySuggestedMood(msg.suggestedMood!)}
                        className="font-label text-label-sm text-primary hover:underline whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-primary rounded"
                      >
                        Aplicar modo {msg.suggestedMood}
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Escreva ou use o microfone..."
              className="flex-1 min-h-[48px] px-4 rounded-full bg-surface-container-low border border-outline-variant text-on-surface placeholder-on-surface-variant font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Enviar mensagem"
              className="w-12 h-12 shrink-0 rounded-full bg-primary text-on-primary flex items-center justify-center transition-transform active:scale-95 cursor-pointer focus-visible:outline-2 focus-visible:outline-primary"
            >
              <Icon name="send" className="text-[20px]" />
            </button>
          </form>
        </section>
      </div>
    </div>
  );
};
