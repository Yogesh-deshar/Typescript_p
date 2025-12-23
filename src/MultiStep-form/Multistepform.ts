import { useState, type ReactElement } from "react";

export const Multistepform = (steps: ReactElement[]) => {
  const [currentStep, setCurrentStep] = useState(0);

  const goToNextStep = () => {
    setCurrentStep((i) => {
      if (i >= steps.length - 1) return i;
      return i + 1;
    });
  };

  const goToPreviousStep = () => {
    setCurrentStep((i) => {
      if (i <= 0) return i;
      return i - 1;
    });
  };

  const goToStep = (stepIndex: number) => {
    setCurrentStep(stepIndex);
  };

  return {
    currentStep,
    step: steps[currentStep],
    steps,
    goToNextStep,
    goToPreviousStep,
    goToStep,
    isFirstStep: currentStep === 0,
    isLastStep: currentStep === steps.length - 1,
  };
};