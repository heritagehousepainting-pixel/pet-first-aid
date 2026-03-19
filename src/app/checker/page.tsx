'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  PET_TYPES, 
  SYMPTOM_CATEGORIES, 
  SEVERITY_LABELS,
  getAvailableSymptoms,
  type PetType, 
  type SymptomCategory,
  type Severity,
  type FirstAidInstruction 
} from '@/lib/data';
import { getInstructions } from '@/lib/data';

export default function SymptomChecker() {
  const router = useRouter();
  const [petType, setPetType] = useState<PetType | null>(null);
  const [symptom, setSymptom] = useState<SymptomCategory | null>(null);
  const [severity, setSeverity] = useState<Severity>(2);
  const [availableSymptoms, setAvailableSymptoms] = useState<SymptomCategory[]>([]);
  const [instruction, setInstruction] = useState<FirstAidInstruction | null>(null);
  const [currentStep, setCurrentStep] = useState(0);

  useEffect(() => {
    if (petType) {
      const symptoms = getAvailableSymptoms(petType).map(s => s.id);
      setAvailableSymptoms(symptoms);
      setSymptom(null);
      setInstruction(null);
    }
  }, [petType]);

  useEffect(() => {
    if (petType && symptom) {
      const inst = getInstructions(petType, symptom);
      setInstruction(inst || null);
      setCurrentStep(0);
    } else {
      setInstruction(null);
    }
  }, [petType, symptom]);

  const handleGetInstructions = () => {
    // Instructions are already shown when symptom is selected
  };

  const reset = () => {
    setPetType(null);
    setSymptom(null);
    setSeverity(2);
    setInstruction(null);
    setCurrentStep(0);
  };

  // Show instruction steps
  if (instruction && symptom) {
    const step = instruction.steps[currentStep];
    const isLastStep = currentStep === instruction.steps.length - 1;
    const isFirstStep = currentStep === 0;

    return (
      <div className="p-4">
        <div className="flex items-center justify-between mb-6">
          <h1 className="font-heading text-2xl font-bold">{instruction.title}</h1>
          <button onClick={reset} className="text-text-secondary hover:text-text-primary">
            ← Back
          </button>
        </div>

        {/* Progress */}
        <div className="mb-6">
          <div className="flex justify-between text-sm text-text-secondary mb-2">
            <span>Step {currentStep + 1} of {instruction.steps.length}</span>
            <span>{Math.round(((currentStep + 1) / instruction.steps.length) * 100)}%</span>
          </div>
          <div className="h-2 bg-surface rounded-full overflow-hidden">
            <div 
              className="h-full bg-emergency transition-all duration-300"
              style={{ width: `${((currentStep + 1) / instruction.steps.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Warning Callout */}
        {instruction.emergencyCall && (
          <div className="card bg-emergency/20 border border-emergency/50 mb-4">
            <div className="flex items-center gap-2 text-emergency">
              <span className="text-xl">🚨</span>
              <span className="font-semibold">Seek Emergency Care</span>
            </div>
            <p className="text-sm text-text-secondary mt-2">
              This appears to be a serious emergency. While following these steps, 
              contact your emergency vet immediately.
            </p>
          </div>
        )}

        {/* Step Card */}
        <div className="card mb-6">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-10 h-10 bg-emergency rounded-full flex items-center justify-center font-bold text-white">
              {step.step}
            </div>
            <div className="flex-1">
              <p className="text-text-primary text-lg leading-relaxed">
                {step.instruction}
              </p>
            </div>
          </div>

          {step.warning && (
            <div className="mt-4 p-3 bg-warning/20 border border-warning/50 rounded-xl">
              <div className="flex items-center gap-2 text-warning font-semibold text-sm">
                <span>⚠️</span>
                <span>Warning</span>
              </div>
              <p className="text-sm mt-1">{step.warning}</p>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex gap-3">
          <button
            onClick={() => setCurrentStep(c => c - 1)}
            disabled={isFirstStep}
            className={`flex-1 py-3 rounded-xl font-semibold transition-all ${
              isFirstStep 
                ? 'bg-surface/50 text-text-secondary/50 cursor-not-allowed' 
                : 'bg-surface text-text-primary active:scale-95'
            }`}
          >
            ← Previous
          </button>
          <button
            onClick={() => {
              if (isLastStep) {
                router.push('/contacts');
              } else {
                setCurrentStep(c => c + 1);
              }
            }}
            className="flex-1 btn-primary"
          >
            {isLastStep ? 'Find Vet Contact →' : 'Next Step →'}
          </button>
        </div>
      </div>
    );
  }

  // Show checker form
  return (
    <div className="p-4">
      <h1 className="font-heading text-2xl font-bold mb-6">Symptom Checker</h1>

      {/* Step 1: Pet Type */}
      <div className="mb-6">
        <h2 className="font-semibold text-lg mb-3">1. What type of pet?</h2>
        <div className="grid grid-cols-2 gap-3">
          {PET_TYPES.map((pet) => (
            <button
              key={pet.id}
              onClick={() => setPetType(pet.id)}
              className={`card flex items-center gap-3 transition-all ${
                petType === pet.id 
                  ? 'border-2 border-emergency bg-emergency/10' 
                  : 'border-2 border-transparent'
              }`}
            >
              <span className="text-2xl">{pet.icon}</span>
              <span className="font-medium">{pet.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Step 2: Symptom */}
      {petType && (
        <div className="mb-6">
          <h2 className="font-semibold text-lg mb-3">2. What&apos;s the symptom?</h2>
          <div className="grid grid-cols-2 gap-3">
            {availableSymptoms.map((symId) => {
              const symData = SYMPTOM_CATEGORIES.find(s => s.id === symId);
              if (!symData) return null;
              return (
                <button
                  key={symId}
                  onClick={() => setSymptom(symId)}
                  className={`card flex items-center gap-2 transition-all ${
                    symptom === symId 
                      ? 'border-2 border-emergency bg-emergency/10' 
                      : 'border-2 border-transparent'
                  }`}
                >
                  <span className="text-xl">{symData.icon}</span>
                  <span className="font-medium text-sm">{symData.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Step 3: Severity */}
      {petType && symptom && (
        <div className="mb-6">
          <h2 className="font-semibold text-lg mb-3">3. How severe is it?</h2>
          <div className="grid grid-cols-2 gap-3">
            {([1, 2, 3, 4] as Severity[]).map((sev) => (
              <button
                key={sev}
                onClick={() => setSeverity(sev)}
                className={`card transition-all ${
                  severity === sev 
                    ? 'border-2 border-emergency bg-emergency/10' 
                    : 'border-2 border-transparent'
                }`}
              >
                <span className={`font-semibold ${SEVERITY_LABELS[sev].color}`}>
                  {SEVERITY_LABELS[sev].label}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Show Instructions Button */}
      {petType && symptom && (
        <div className="space-y-3">
          {severity >= 3 && (
            <div className="card bg-emergency/20 border border-emergency/50">
              <div className="flex items-center gap-2 text-emergency">
                <span className="text-xl">🚨</span>
                <span className="font-semibold">High Severity Selected</span>
              </div>
              <p className="text-sm text-text-secondary mt-1">
                Consider calling your emergency vet NOW while using this guide.
              </p>
            </div>
          )}
          
          <button
            onClick={handleGetInstructions}
            className="w-full btn-primary text-lg"
          >
            Get First-Aid Instructions →
          </button>
        </div>
      )}
    </div>
  );
}
