import { ArrowLeft, CalendarCheck, RefreshCw, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { formatCLP } from '@/data/config';
import {
  generateRecommendation,
  type PeopleOption,
  type PlanOption,
  type PreferenceOption,
  type RecommendationResult,
} from '@/utils/recommender';

interface RecommenderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onReserveWithSuggestion: (params: { guests: string; notes: string }) => void;
}

const PEOPLE_OPTIONS: Array<{ value: PeopleOption; label: string; hint: string }> = [
  { value: '1', label: '1 persona', hint: 'En barra o salón' },
  { value: '2', label: '2 personas', hint: 'Ideal para compartir' },
  { value: '3-4', label: '3 a 4 personas', hint: 'Mesa de amigos' },
  { value: '5+', label: '5 o más', hint: 'Grupo grande' },
];

const PLAN_OPTIONS: Array<{ value: PlanOption; label: string; hint: string }> = [
  { value: 'picar', label: 'Picar y tomar algo', hint: 'Tablas, quesadillas y cócteles' },
  { value: 'cenar', label: 'Cena completa', hint: 'Chorrillana, platos o burgers' },
  { value: 'previa', label: 'Noche larga en barra', hint: 'Mesa abundante para compartir' },
];

const PREFERENCE_OPTIONS: Array<{ value: PreferenceOption; label: string; hint: string }> = [
  { value: 'all', label: 'De todo', hint: 'Carnes, tablas, cocina y barra' },
  { value: 'share', label: 'Todo al centro', hint: 'Tablas, chorrillanas y chupe' },
  { value: 'vegetarian', label: 'Vegetariano', hint: '100% sin carnes animales' },
];

function mapPeopleToGuestOption(people: PeopleOption | null): string {
  if (people === '1' || people === '2') return '2 personas';
  if (people === '3-4') return '4 personas';
  if (people === '5+') return '6 personas';
  return '4 personas';
}

export function RecommenderModal({
  isOpen,
  onClose,
  onReserveWithSuggestion,
}: RecommenderModalProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [people, setPeople] = useState<PeopleOption | null>(null);
  const [plan, setPlan] = useState<PlanOption | null>(null);
  const [preference, setPreference] = useState<PreferenceOption | null>(null);
  const [seenSignatures, setSeenSignatures] = useState<string[]>([]);
  const [result, setResult] = useState<RecommendationResult | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const resetWizard = () => {
    setStep(1);
    setPeople(null);
    setPlan(null);
    setPreference(null);
    setSeenSignatures([]);
    setResult(null);
  };

  const handleClose = () => {
    resetWizard();
    onClose();
  };

  const handleSelectPeople = (val: PeopleOption) => {
    setPeople(val);
    setStep(2);
  };

  const handleSelectPlan = (val: PlanOption) => {
    setPlan(val);
    setStep(3);
  };

  const handleSelectPreference = (val: PreferenceOption) => {
    setPreference(val);
    if (!people || !plan) return;
    const rec = generateRecommendation({ people, plan, preference: val }, []);
    setSeenSignatures([rec.signature]);
    setResult(rec);
    setStep(4);
  };

  const handleTryAnother = () => {
    if (!people || !plan || !preference) return;
    const rec = generateRecommendation(
      { people, plan, preference },
      seenSignatures
    );
    const nextSeen = seenSignatures.includes(rec.signature)
      ? [rec.signature]
      : [...seenSignatures, rec.signature];
    setSeenSignatures(nextSeen);
    setResult(rec);
  };

  const handleReserve = () => {
    if (!result) return;
    const summary = result.entries
      .map((e) => `${e.quantity}x ${e.item.name}`)
      .join(', ');
    onReserveWithSuggestion({
      guests: mapPeopleToGuestOption(people),
      notes: `Idea para la mesa: ${summary}`,
    });
    resetWizard();
    onClose();
  };

  const progressPct = step === 4 ? 100 : (step / 3) * 100;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060504]/85 p-4 no-print"
      role="dialog"
      aria-modal="true"
      aria-label="Ayúdame a elegir"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div className="w-full max-w-lg overflow-hidden rounded-3xl bg-[#141310] text-[#F4F2EC]">
        <div className="flex items-center justify-between px-6 pt-6 pb-4">
          <div className="flex items-center gap-3">
            {step > 1 ? (
              <Button
                variant="iconDark"
                size="icon-sm"
                onClick={() => setStep((s) => (s > 1 ? ((s - 1) as 1 | 2 | 3) : 1))}
                aria-label="Volver al paso anterior"
              >
                <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
              </Button>
            ) : null}
            <p className="eyebrow text-[#F2C81B]">
              {step <= 3 ? `PASO ${step} DE 3` : 'NUESTRA PROPUESTA'}
            </p>
          </div>
          <Button
            variant="iconDark"
            size="icon-sm"
            onClick={handleClose}
            aria-label="Cerrar recomendador"
          >
            <X className="h-4 w-4" strokeWidth={1.6} />
          </Button>
        </div>

        <div className="h-1 w-full bg-[#1E1C17]">
          <div
            className="h-full bg-[#F2C81B] transition-[width] duration-200"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="p-6">
          {step === 1 ? (
            <div>
              <h3 className="font-display text-2xl font-bold text-[#F4F2EC]">
                ¿Cuántos son?
              </h3>
              <p className="mt-1 text-sm text-[#A19C92]">
                Armamos una sugerencia de mesa para que nadie se quede corto.
              </p>
              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {PEOPLE_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handleSelectPeople(opt.value)}
                    className="group cursor-pointer rounded-2xl bg-[#1D1B17] p-4 text-left transition-colors duration-200 hover:bg-[#F2C81B] hover:text-[#11100E]"
                  >
                    <p className="font-display text-base font-semibold">{opt.label}</p>
                    <p className="mt-0.5 text-xs text-[#A19C92] group-hover:text-[#11100E]/75">
                      {opt.hint}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {step === 2 ? (
            <div>
              <h3 className="font-display text-2xl font-bold text-[#F4F2EC]">
                ¿Cuál es el plan hoy?
              </h3>
              <p className="mt-1 text-sm text-[#A19C92]">
                Ajustamos el balance entre tablas, cocina caliente y barra.
              </p>
              <div className="mt-6 space-y-2.5">
                {PLAN_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handleSelectPlan(opt.value)}
                    className="group block w-full cursor-pointer rounded-2xl bg-[#1D1B17] p-4 text-left transition-colors duration-200 hover:bg-[#F2C81B] hover:text-[#11100E]"
                  >
                    <p className="font-display text-base font-semibold">{opt.label}</p>
                    <p className="mt-0.5 text-xs text-[#A19C92] group-hover:text-[#11100E]/75">
                      {opt.hint}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {step === 3 ? (
            <div>
              <h3 className="font-display text-2xl font-bold text-[#F4F2EC]">
                ¿Alguna preferencia?
              </h3>
              <p className="mt-1 text-sm text-[#A19C92]">
                Filtramos nuestra carta según el estilo de la mesa.
              </p>
              <div className="mt-6 space-y-2.5">
                {PREFERENCE_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => handleSelectPreference(opt.value)}
                    className="group block w-full cursor-pointer rounded-2xl bg-[#1D1B17] p-4 text-left transition-colors duration-200 hover:bg-[#F2C81B] hover:text-[#11100E]"
                  >
                    <p className="font-display text-base font-semibold">{opt.label}</p>
                    <p className="mt-0.5 text-xs text-[#A19C92] group-hover:text-[#11100E]/75">
                      {opt.hint}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {step === 4 && result ? (
            <div>
              <h3 className="font-display text-2xl font-bold text-[#F4F2EC]">
                {result.headline}
              </h3>

              <div className="mt-5 space-y-2.5">
                {result.entries.map((entry) => (
                  <div
                    key={entry.item.id}
                    className="flex items-start justify-between gap-4 rounded-2xl bg-[#1C1A16] px-4 py-3.5"
                  >
                    <div>
                      <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#F2C81B]">
                        {entry.role}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-[#F4F2EC]">
                        {entry.quantity}x {entry.item.name}
                      </p>
                    </div>
                    <span className="shrink-0 text-sm font-semibold tabular-nums text-[#F4F2EC]">
                      {formatCLP(entry.item.price * entry.quantity)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex items-baseline justify-between rounded-2xl bg-[#0B0A08] px-5 py-4 text-[#F4F2EC]">
                <span className="text-xs uppercase tracking-[0.16em] text-[#A19C92]">
                  Estimado en mesa
                </span>
                <span className="font-display text-xl font-bold tabular-nums text-[#F2C81B]">
                  {formatCLP(result.total)}
                </span>
              </div>

              <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
                <Button variant="primary" size="lg" onClick={handleReserve} className="flex-1">
                  <CalendarCheck className="h-4 w-4" strokeWidth={1.6} />
                  <span>Reservar mesa</span>
                </Button>
                <Button variant="darkSurface" size="lg" onClick={handleTryAnother}>
                  <RefreshCw className="h-4 w-4" strokeWidth={1.6} />
                  <span>Otra opción</span>
                </Button>
              </div>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
