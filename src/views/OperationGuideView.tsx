import React, { useState } from 'react';
import { Machine, OperationStep, QuizQuestion } from '../types';
import { INITIAL_OPERATION_GUIDES } from '../data/mockData';
import { 
  CheckCircle2, 
  ArrowLeft, 
  ArrowRight, 
  AlertTriangle, 
  ShieldCheck, 
  LifeBuoy, 
  HelpCircle, 
  Sparkles, 
  RotateCcw, 
  Award,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

interface OperationGuideViewProps {
  initialMachineId: string;
  allMachines: Machine[];
  onNavigateTechnician: () => void;
}

export const OperationGuideView: React.FC<OperationGuideViewProps> = ({
  initialMachineId,
  allMachines,
  onNavigateTechnician
}) => {
  const [selectedMachineId, setSelectedMachineId] = useState<string>(
    INITIAL_OPERATION_GUIDES[initialMachineId] ? initialMachineId : 'CVY-01'
  );

  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [showExplanationDetail, setShowExplanationDetail] = useState<boolean>(false);

  // Quiz state for Step 7
  const [selectedQuizAnswers, setSelectedQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState<boolean>(false);

  const guide = INITIAL_OPERATION_GUIDES[selectedMachineId] || INITIAL_OPERATION_GUIDES['CVY-01'];
  const steps = guide.steps;
  const currentStep: OperationStep = steps[currentStepIndex] || steps[0];
  const totalSteps = steps.length;
  const progressPercent = Math.round(((currentStepIndex + 1) / totalSteps) * 100);

  const handleNext = () => {
    if (currentStepIndex < totalSteps - 1) {
      setCurrentStepIndex(prev => prev + 1);
      setShowExplanationDetail(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(prev => prev - 1);
      setShowExplanationDetail(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectQuiz = (qIdx: number, optIdx: number) => {
    if (quizSubmitted) return;
    setSelectedQuizAnswers(prev => ({ ...prev, [qIdx]: optIdx }));
  };

  const calculateQuizScore = () => {
    let correct = 0;
    guide.quiz.forEach((q, idx) => {
      if (selectedQuizAnswers[idx] === q.correctIndex) correct++;
    });
    return correct;
  };

  return (
    <div className="space-y-5 max-w-3xl mx-auto">
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded">
            Panduan Bertahap
          </span>
          <h2 className="text-lg md:text-xl font-bold text-slate-900 mt-1">
            Cara Mengoperasikan Mesin
          </h2>
          <p className="text-xs text-slate-500">
            Ikuti 7 langkah praktis ini untuk menjalankan mesin dengan aman.
          </p>
        </div>

        {/* Machine Switcher */}
        <div className="flex items-center gap-1.5 self-start sm:self-auto">
          <span className="text-xs text-slate-500">Mesin:</span>
          <select
            value={selectedMachineId}
            onChange={(e) => {
              setSelectedMachineId(e.target.value);
              setCurrentStepIndex(0);
              setSelectedQuizAnswers({});
              setQuizSubmitted(false);
            }}
            className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 font-bold text-slate-800"
          >
            {allMachines.map((m) => (
              <option key={m.id} value={m.id}>
                {m.id} — {m.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Safety Alert Banner */}
      <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl flex items-center gap-2.5 text-xs text-amber-900">
        <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0" />
        <span><strong>Perhatian Keselamatan:</strong> Jangan menyentuh bagian mesin yang berputar atau kabel listrik terbuka.</span>
      </div>

      {/* Stepper Tabs Strip */}
      <div className="bg-white border border-slate-200 rounded-xl p-3 shadow-xs">
        <div className="flex items-center justify-between text-xs mb-2">
          <span className="font-bold text-slate-900">
            Langkah {currentStepIndex + 1} dari {totalSteps}
          </span>
          <span className="text-orange-600 font-bold font-mono">
            {progressPercent}% Selesai
          </span>
        </div>

        <div className="grid grid-cols-7 gap-1">
          {steps.map((st, idx) => {
            const isCurrent = idx === currentStepIndex;
            const isPassed = idx < currentStepIndex;
            return (
              <button
                key={st.stepNumber}
                onClick={() => {
                  setCurrentStepIndex(idx);
                  setShowExplanationDetail(false);
                }}
                className={`py-1.5 rounded text-xs font-bold transition-all ${
                  isCurrent
                    ? 'bg-orange-600 text-white shadow-xs'
                    : isPassed
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                }`}
              >
                {isPassed ? `✓` : idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* Current Step Content */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 md:p-6 shadow-xs space-y-4">
        <div>
          <span className="text-xs font-mono font-bold text-orange-600 uppercase">
            {currentStep.title}
          </span>
          <h3 className="text-lg md:text-xl font-bold text-slate-900 mt-0.5">
            {currentStep.subtitle}
          </h3>
        </div>

        {/* Step 7 Quiz */}
        {currentStepIndex === 6 ? (
          <div className="space-y-4">
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-2 text-xs font-semibold text-slate-800">
              <Award className="w-4 h-4 text-orange-600" />
              <span>Jawab 3 pertanyaan mudah ini untuk menguji pemahaman Anda:</span>
            </div>

            <div className="space-y-3">
              {guide.quiz.map((q, qIdx) => {
                const userChoice = selectedQuizAnswers[qIdx];
                const isCorrect = userChoice === q.correctIndex;

                return (
                  <div key={qIdx} className="p-3.5 rounded-xl border border-slate-200 space-y-2 text-xs">
                    <p className="font-bold text-slate-900">
                      {qIdx + 1}. {q.question}
                    </p>

                    <div className="space-y-1.5">
                      {q.options.map((opt, oIdx) => {
                        const isSelected = userChoice === oIdx;
                        let btnStyle = 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100';

                        if (quizSubmitted) {
                          if (oIdx === q.correctIndex) {
                            btnStyle = 'bg-emerald-50 border-emerald-400 text-emerald-900 font-bold';
                          } else if (isSelected && !isCorrect) {
                            btnStyle = 'bg-rose-50 border-rose-300 text-rose-800 line-through';
                          }
                        } else if (isSelected) {
                          btnStyle = 'bg-orange-50 border-orange-400 text-orange-900 font-bold';
                        }

                        return (
                          <button
                            key={oIdx}
                            onClick={() => handleSelectQuiz(qIdx, oIdx)}
                            className={`w-full text-left p-2.5 rounded-lg border transition-colors flex items-center gap-2 cursor-pointer ${btnStyle}`}
                          >
                            <span className="font-mono text-[11px] font-bold text-slate-400">
                              {String.fromCharCode(65 + oIdx)}.
                            </span>
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>

                    {quizSubmitted && (
                      <div className={`p-2 rounded text-xs ${isCorrect ? 'bg-emerald-50 text-emerald-900 font-medium' : 'bg-amber-50 text-amber-900'}`}>
                        {isCorrect ? '✓ Benar! ' : '✕ Pembahasan: '} {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Quiz Submit button */}
            <div className="pt-2 flex items-center justify-between">
              {quizSubmitted ? (
                <div className="text-xs font-bold text-slate-900">
                  Skor: <span className="text-orange-600 font-mono text-sm">{calculateQuizScore()} dari {guide.quiz.length} Benar</span>
                </div>
              ) : (
                <span className="text-xs text-slate-400">Pilih jawaban lalu cek hasil</span>
              )}

              {quizSubmitted ? (
                <button
                  onClick={() => {
                    setSelectedQuizAnswers({});
                    setQuizSubmitted(false);
                  }}
                  className="px-3.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-800 rounded-lg flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Coba Lagi</span>
                </button>
              ) : (
                <button
                  onClick={() => setQuizSubmitted(true)}
                  disabled={Object.keys(selectedQuizAnswers).length === 0}
                  className="px-4 py-2 bg-orange-600 hover:bg-orange-500 disabled:opacity-50 text-xs font-bold text-white rounded-lg cursor-pointer"
                >
                  Periksa Jawaban
                </button>
              )}
            </div>
          </div>
        ) : (
          /* Steps 1 to 6 Instructions */
          <div className="space-y-4">
            {/* Short bullet checklist */}
            <div className="space-y-2">
              {currentStep.instructions.map((inst, i) => (
                <div key={i} className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-800">
                  <span className="w-5 h-5 rounded-full bg-orange-600 text-white font-bold flex items-center justify-center shrink-0 text-[11px]">
                    {i + 1}
                  </span>
                  <span>{inst}</span>
                </div>
              ))}
            </div>

            {/* What to look for and what to avoid in 2 small cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-emerald-50/70 border border-emerald-200 rounded-xl">
                <span className="font-bold text-emerald-900 block mb-0.5">✓ Yang Normal:</span>
                <p className="text-emerald-950">{currentStep.whatToLookFor}</p>
              </div>
              <div className="p-3 bg-rose-50/70 border border-rose-200 rounded-xl">
                <span className="font-bold text-rose-900 block mb-0.5">⚠️ Larangan:</span>
                <p className="text-rose-950">{currentStep.avoidThis}</p>
              </div>
            </div>

            {/* "Saya Belum Memahami" Accordion */}
            <div className="pt-2">
              <button
                onClick={() => setShowExplanationDetail(!showExplanationDetail)}
                className="w-full flex items-center justify-between p-2.5 bg-slate-100 hover:bg-slate-200 rounded-xl text-xs font-semibold text-slate-700 transition-colors"
              >
                <div className="flex items-center gap-1.5">
                  <HelpCircle className="w-4 h-4 text-orange-600" />
                  <span>Saya Belum Memahami Tahap Ini</span>
                </div>
                {showExplanationDetail ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>

              {showExplanationDetail && (
                <div className="mt-2 p-3 bg-orange-50 border border-orange-200 rounded-xl text-xs text-orange-950 leading-relaxed">
                  <strong>Penjelasan Sederhana: </strong>
                  {currentStep.beginnerExplanation}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Footer controls */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          <button
            onClick={onNavigateTechnician}
            className="text-xs text-slate-500 hover:text-orange-600 flex items-center gap-1 font-semibold"
          >
            <LifeBuoy className="w-4 h-4 text-orange-500" />
            <span>Panggil Teknisi</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              disabled={currentStepIndex === 0}
              className="px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 disabled:opacity-40"
            >
              Sebelumnya
            </button>

            {currentStepIndex < totalSteps - 1 ? (
              <button
                onClick={handleNext}
                className="px-4 py-1.5 text-xs font-bold text-white bg-orange-600 hover:bg-orange-500 rounded-lg flex items-center gap-1 cursor-pointer"
              >
                <span>Lanjut</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                onClick={() => setCurrentStepIndex(0)}
                className="px-4 py-1.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg cursor-pointer"
              >
                Ulangi
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
