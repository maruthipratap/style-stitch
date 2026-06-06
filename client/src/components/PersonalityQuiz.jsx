import React, { useState } from 'react';
import { HiArrowRight, HiArrowLeft, HiSparkles, HiCheck } from 'react-icons/hi';
import { QUIZ_QUESTIONS } from '../utils/constants';

const PersonalityQuiz = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});

  const activeQuestion = QUIZ_QUESTIONS[currentStep];
  const progressPercent = Math.round(((currentStep + 1) / QUIZ_QUESTIONS.length) * 100);

  const handleSelectOption = (value) => {
    setAnswers((prev) => ({
      ...prev,
      [activeQuestion.id]: value,
    }));
  };

  const handleNext = () => {
    if (currentStep < QUIZ_QUESTIONS.length - 1) {
      setCurrentStep((prev) => prev + 1);
    } else {
      // Completed the quiz!
      onComplete(answers);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const currentSelection = answers[activeQuestion.id];

  return (
    <div className="w-full max-w-lg mx-auto bg-white dark:bg-brand-surface-dark border border-gray-100 dark:border-gray-800 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden transition-all duration-300">
      {/* Background soft meshes */}
      <div className="absolute -top-12 -right-12 w-36 h-36 bg-brand-primary/10 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -bottom-12 -left-12 w-36 h-36 bg-brand-accent/10 rounded-full blur-2xl pointer-events-none" />

      {/* Progress Bar */}
      <div className="relative z-10 space-y-2 mb-8">
        <div className="flex justify-between items-center text-xs font-bold text-brand-text-secondary uppercase tracking-wider">
          <span>Style Quiz</span>
          <span>
            Step {currentStep + 1} of {QUIZ_QUESTIONS.length}
          </span>
        </div>
        <div className="w-full bg-gray-100 dark:bg-gray-800 h-2 rounded-full overflow-hidden">
          <div
            className="bg-gradient-to-r from-brand-primary to-brand-accent h-full transition-all duration-500 rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="relative z-10 space-y-6">
        <div>
          <h3 className="text-xl md:text-2xl font-black font-heading text-gray-950 dark:text-white leading-tight">
            {activeQuestion.question}
          </h3>
          <p className="text-xs text-brand-text-secondary mt-1">
            Pick the one that aligns closest with your daily styling preferences.
          </p>
        </div>

        {/* Options */}
        <div className="grid grid-cols-1 gap-3">
          {activeQuestion.options.map((option) => {
            const isSelected = currentSelection === option.value;
            return (
              <button
                key={option.value}
                onClick={() => handleSelectOption(option.value)}
                className={`w-full flex items-center justify-between text-left p-4 rounded-2xl border-2 transition-all duration-300 hover:-translate-y-0.5 ${
                  isSelected
                    ? 'border-brand-primary bg-brand-primary/5 text-brand-primary shadow-lg shadow-brand-primary/5 font-bold'
                    : 'border-gray-100 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-800/40 text-gray-800 dark:text-gray-200 hover:border-brand-primary/40'
                }`}
              >
                <div>
                  <span className="text-sm block">{option.label}</span>
                  {option.description && (
                    <span className="text-[10px] text-brand-text-secondary mt-0.5 block font-normal">
                      {option.description}
                    </span>
                  )}
                </div>
                {isSelected && (
                  <div className="w-5 h-5 rounded-full bg-brand-primary text-white flex items-center justify-center animate-scale-in">
                    <HiCheck className="w-3.5 h-3.5" />
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Controls */}
        <div className="flex justify-between items-center pt-4 border-t border-gray-100 dark:border-gray-800">
          <button
            onClick={handleBack}
            disabled={currentStep === 0}
            className={`flex items-center gap-1 text-sm font-semibold transition-colors ${
              currentStep === 0
                ? 'text-gray-300 dark:text-gray-700 cursor-not-allowed'
                : 'text-brand-text-secondary hover:text-brand-text-primary'
            }`}
          >
            <HiArrowLeft className="w-4 h-4" />
            Back
          </button>

          <button
            onClick={handleNext}
            disabled={!currentSelection}
            className={`btn-primary flex items-center gap-1.5 py-2.5 px-6 text-sm font-bold shadow-md shadow-brand-primary/20 ${
              !currentSelection ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {currentStep === QUIZ_QUESTIONS.length - 1 ? (
              <>
                <HiSparkles className="w-4 h-4 animate-spin-slow text-white" />
                <span>Finish & Personalize</span>
              </>
            ) : (
              <>
                <span>Next</span>
                <HiArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PersonalityQuiz;
