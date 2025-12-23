import React from "react";
import { Multistepform } from "./Multistepform";
import UserForm from "./UserForm";
import Address from "./Address";
import Account from "./Account";

const Firstform = () => {
  const {
    steps,
    currentStep,
    step,
    isFirstStep,
    isLastStep,
    goToNextStep,
    goToPreviousStep,
  } = Multistepform([<UserForm />, <Address />, <Account />]);
  return (
    <>
      <div className="relative  w-90 border m-auto p-5 mt-10 rounded-lg">
        <span className="absolute top-0 right-0 ">
          {currentStep + 1}/{steps.length}
        </span>
        <div> {step}</div>

        <div className="flex justify-end gap-2 mt-5">
          {!isFirstStep && (
            <button
              type="button"
              onClick={goToPreviousStep}
              className="pt-2 pb-2 pl-1 pr-1 border rounded-2xl w-15"
            >
              Back
            </button>
          )}

          <button
            className="pt-2 pb-2 pl-1 pr-1 border rounded-2xl w-15"
            type="submit"
            onClick={goToNextStep}
          >
            {isLastStep ? "Finish" : "Next"}
          </button>
        </div>
      </div>
    </>
  );
};

export default Firstform;
