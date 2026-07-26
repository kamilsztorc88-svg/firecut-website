"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { ProgressBar } from "@/components/forms/progress-bar";
import { StepQueryType } from "@/components/forms/steps/step-query-type";
import { StepObjectType } from "@/components/forms/steps/step-object-type";
import { StepPowerSystem } from "@/components/forms/steps/step-power-system";
import { StepScope } from "@/components/forms/steps/step-scope";
import { StepDocuments } from "@/components/forms/steps/step-documents";
import { StepContact } from "@/components/forms/steps/step-contact";
import { initialConfiguratorState, type ConfiguratorState } from "@/types/configurator";
import { validateContactStep } from "@/lib/validation";
import { trackEvent, analyticsEvents } from "@/lib/analytics";

const TOTAL_STEPS = 6;

type SubmitState = "idle" | "submitting" | "success" | "error";

export function Configurator() {
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [state, setState] = useState<ConfiguratorState>(initialConfiguratorState);
  const [stepError, setStepError] = useState<string | null>(null);
  const [contactErrors, setContactErrors] = useState<Record<string, string>>({});
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const [started, setStarted] = useState(false);

  const goNext = () => {
    setStepError(null);

    if (!started) {
      setStarted(true);
      trackEvent(analyticsEvents.configuratorStart);
    }

    if (step === 1 && !state.queryType) {
      setStepError("Wybierz typ zapytania, aby kontynuować.");
      return;
    }
    if (step === 2 && !state.objectType) {
      setStepError("Wybierz rodzaj obiektu, aby kontynuować.");
      return;
    }

    if (step === TOTAL_STEPS) {
      void handleSubmit();
      return;
    }

    setDirection(1);
    setStep((s) => s + 1);
  };

  const goBack = () => {
    setStepError(null);
    setDirection(-1);
    setStep((s) => Math.max(1, s - 1));
  };

  const handleSubmit = async () => {
    const errors = validateContactStep({
      fullName: state.contact.fullName,
      phone: state.contact.phone,
      email: state.contact.email,
      location: state.contact.location,
    });
    if (!state.consentContact || !state.consentPrivacy || !state.consentProcessing) {
      errors.consents = "Zaznacz wymagane zgody, aby wysłać zgłoszenie.";
    }
    setContactErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setSubmitState("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(state),
      });
      if (!res.ok) throw new Error("submit failed");
      setSubmitState("success");
      trackEvent(analyticsEvents.formSubmit);
      trackEvent(analyticsEvents.configuratorComplete);
    } catch {
      setSubmitState("error");
    }
  };

  const variants = {
    enter: (dir: number) => ({ opacity: 0, x: dir > 0 ? 24 : -24 }),
    center: { opacity: 1, x: 0 },
    exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -24 : 24 }),
  };

  return (
    <section id="konfigurator" className="border-y border-steel bg-graphite py-24">
      <Container className="max-w-4xl">
        <Reveal>
          <SectionHeading
            label="Konfigurator"
            title="Wyceń swój PWP"
            lead="Kilka kroków wystarczy, byśmy przygotowali wstępną analizę zakresu."
            align="center"
          />
        </Reveal>

        <Reveal delay={0.1} className="mt-12 rounded-lg border border-steel bg-anthracite p-6 md:p-10">
          {submitState === "success" ? (
            <div className="py-10 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-alarm text-alarm">
                ✓
              </div>
              <p className="mx-auto mt-6 max-w-md text-balance text-base text-paper">
                Dziękujemy. Dokumentacja została przyjęta do analizy. Skontaktujemy się w celu
                potwierdzenia zakresu technicznego.
              </p>
            </div>
          ) : (
            <>
              <ProgressBar step={step} />

              <div className="relative mt-8 min-h-[320px] overflow-hidden">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={step}
                    custom={direction}
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  >
                    {step === 1 && (
                      <StepQueryType
                        value={state.queryType}
                        onChange={(v) => setState((s) => ({ ...s, queryType: v }))}
                      />
                    )}
                    {step === 2 && (
                      <StepObjectType
                        value={state.objectType}
                        onChange={(v) => setState((s) => ({ ...s, objectType: v }))}
                      />
                    )}
                    {step === 3 && (
                      <StepPowerSystem
                        values={state.powerSystem}
                        unknown={state.unknownParameters}
                        onFieldChange={(key, value) =>
                          setState((s) => ({
                            ...s,
                            powerSystem: { ...s.powerSystem, [key]: value },
                          }))
                        }
                        onUnknownChange={(v) => setState((s) => ({ ...s, unknownParameters: v }))}
                      />
                    )}
                    {step === 4 && (
                      <StepScope
                        values={state.scope}
                        onToggle={(v) =>
                          setState((s) => ({
                            ...s,
                            scope: s.scope.includes(v)
                              ? s.scope.filter((x) => x !== v)
                              : [...s.scope, v],
                          }))
                        }
                      />
                    )}
                    {step === 5 && (
                      <StepDocuments
                        selectedTypes={state.documentTypes}
                        onToggleType={(v) =>
                          setState((s) => ({
                            ...s,
                            documentTypes: s.documentTypes.includes(v)
                              ? s.documentTypes.filter((x) => x !== v)
                              : [...s.documentTypes, v],
                          }))
                        }
                        fileNames={state.fileNames}
                        onAddFiles={(names) =>
                          setState((s) => ({ ...s, fileNames: [...s.fileNames, ...names] }))
                        }
                        onRemoveFile={(name) =>
                          setState((s) => ({
                            ...s,
                            fileNames: s.fileNames.filter((f) => f !== name),
                          }))
                        }
                      />
                    )}
                    {step === 6 && (
                      <StepContact
                        contact={state.contact}
                        onContactChange={(key, value) =>
                          setState((s) => ({ ...s, contact: { ...s.contact, [key]: value } }))
                        }
                        consentContact={state.consentContact}
                        consentPrivacy={state.consentPrivacy}
                        consentProcessing={state.consentProcessing}
                        onConsentChange={(key, value) =>
                          setState((s) => ({ ...s, [key]: value }))
                        }
                        honeypot={state.honeypot}
                        onHoneypotChange={(v) => setState((s) => ({ ...s, honeypot: v }))}
                        errors={contactErrors}
                      />
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {stepError && <p className="mt-4 text-sm text-alarm">{stepError}</p>}
              {submitState === "error" && (
                <p className="mt-4 text-sm text-alarm">
                  Nie udało się wysłać zgłoszenia. Spróbuj ponownie lub napisz bezpośrednio na
                  adres kontaktowy w stopce strony.
                </p>
              )}

              <div className="mt-8 flex items-center justify-between border-t border-steel pt-6">
                <button
                  type="button"
                  onClick={goBack}
                  disabled={step === 1}
                  className="text-xs font-semibold uppercase tracking-wide text-mist disabled:opacity-0 hover:text-paper"
                >
                  ← Wstecz
                </button>
                <Button href={undefined} onClick={goNext} variant="primary">
                  {step === TOTAL_STEPS
                    ? submitState === "submitting"
                      ? "Wysyłanie…"
                      : "Wyślij zapytanie"
                    : "Dalej →"}
                </Button>
              </div>
            </>
          )}
        </Reveal>
      </Container>
    </section>
  );
}
