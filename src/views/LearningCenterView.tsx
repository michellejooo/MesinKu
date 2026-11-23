import React, { useState } from 'react';
import { LearningModule } from '../types';
import { INITIAL_LEARNING_MODULES } from '../data/mockData';
import { 
  BookOpen, 
  CheckCircle2, 
  Award, 
  Clock, 
  ShieldCheck, 
  ArrowRight, 
  X, 
  RotateCcw,
  Sparkles
} from 'lucide-react';

export const LearningCenterView: React.FC = () => {
  const [modules] = useState<LearningModule[]>(INITIAL_LEARNING_MODULES);
  const [activeMod, setActiveMod] = useState<LearningModule | null>(null);
  const [completedIds, setCompletedIds] = useState<string[]>(['MOD-01', 'MOD-04']);

  // Quiz inside modal
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [quizChecked, setQuizChecked] = useState<boolean>(false);

  const completionPercent = Math.round((completedIds.length / modules.length) * 100);

  const handleOpen = (m: LearningModule) => {
    setActiveMod(m);
    setSelectedAnswers({});
    setQuizChecked(false);
  };

  const handleToggleComplete = (id: string) => {
    if (!completedIds.includes(id)) {
      setCompletedIds([...completedIds, id]);
    }
    setActiveMod(null);
  };

  return (
    <div className="space-y-5">
      {/* Header with simple progress */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold text-orange-600 bg-orange-50 px-2 py-0.5 rounded">
            Pusat Pembelajaran
          </span>
          <h2 className="text-xl font-bold text-slate-900 mt-1">
            Belajar Dasar Mesin Pabrik
          </h2>
          <p className="text-xs text-slate-500">
            Materi ringkas 2–3 menit yang dirancang khusus untuk pemula.
          </p>
        </div>

        {/* Progress Tracker */}
        <div className="bg-slate-50 border border-slate-200 p-3 rounded-xl w-full md:w-56 shrink-0">
          <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1.5">
            <span>Progres Belajar</span>
            <span className="font-mono text-orange-600">{completedIds.length}/{modules.length}</span>
          </div>
          <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
            <div
              className="bg-orange-600 h-full rounded-full transition-all duration-300"
              style={{ width: `${completionPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* 8 Compact Module Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {modules.map((m) => {
          const isDone = completedIds.includes(m.id);

          return (
            <div
              key={m.id}
              className={`bg-white border rounded-xl p-4 shadow-xs hover:border-orange-400 transition-all flex flex-col justify-between ${
                isDone ? 'border-emerald-200' : 'border-slate-200'
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
                  <span className="font-mono font-bold text-orange-600 text-[11px]">{m.id}</span>
                  <span className="flex items-center gap-1 font-mono text-[10px]">
                    <Clock className="w-3 h-3" />
                    {m.readTime}
                  </span>
                </div>

                <h3 className="font-bold text-sm text-slate-900 line-clamp-1">{m.title}</h3>
                <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                  {m.summary}
                </p>
              </div>

              <div className="mt-4 pt-2.5 border-t border-slate-100 flex items-center justify-between">
                {isDone ? (
                  <span className="text-[11px] font-bold text-emerald-700 flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    Selesai
                  </span>
                ) : (
                  <span className="text-[11px] text-slate-400">Belum dibaca</span>
                )}

                <button
                  onClick={() => handleOpen(m)}
                  className={`px-3 py-1 text-xs font-bold rounded-lg cursor-pointer transition-colors ${
                    isDone 
                      ? 'bg-slate-100 hover:bg-slate-200 text-slate-700' 
                      : 'bg-orange-600 hover:bg-orange-500 text-white shadow-xs'
                  }`}
                >
                  {isDone ? 'Baca Ulang' : 'Pelajari'}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Reading Modal */}
      {activeMod && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full max-h-[85vh] overflow-y-auto shadow-2xl flex flex-col justify-between p-5 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <span className="text-[10px] font-bold font-mono text-orange-600 uppercase">
                  {activeMod.id} · {activeMod.category}
                </span>
                <h3 className="text-base font-bold text-slate-900 mt-0.5">
                  {activeMod.title}
                </h3>
              </div>
              <button
                onClick={() => setActiveMod(null)}
                className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="space-y-3.5 text-xs">
              <div className="p-3 bg-orange-50 rounded-xl text-orange-950 font-medium">
                {activeMod.summary}
              </div>

              {activeMod.sections.map((sec, i) => (
                <div key={i} className="space-y-1.5">
                  <h4 className="font-bold text-slate-900 text-sm">{sec.heading}</h4>
                  <p className="text-slate-700 leading-relaxed whitespace-pre-line">{sec.body}</p>
                </div>
              ))}

              <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl text-amber-950">
                <strong>Kaidah K3: </strong>
                {activeMod.safetyHighlight}
              </div>

              {/* Quick 1 question quiz */}
              <div className="pt-3 border-t border-slate-100 space-y-2">
                <span className="font-bold text-slate-900 block">Kuis Pemahaman Cepat:</span>
                {activeMod.quiz.map((q, qIdx) => (
                  <div key={qIdx} className="space-y-1.5">
                    <p className="text-slate-800 font-medium">{q.question}</p>
                    <div className="space-y-1">
                      {q.options.map((opt, oIdx) => {
                        const isChosen = selectedAnswers[qIdx] === oIdx;
                        let st = 'bg-slate-50 border-slate-200 text-slate-700';

                        if (quizChecked) {
                          if (oIdx === q.correctIndex) st = 'bg-emerald-50 border-emerald-400 text-emerald-900 font-bold';
                          else if (isChosen) st = 'bg-rose-50 border-rose-300 text-rose-800 line-through';
                        } else if (isChosen) {
                          st = 'bg-orange-50 border-orange-400 text-orange-900 font-bold';
                        }

                        return (
                          <button
                            key={oIdx}
                            onClick={() => !quizChecked && setSelectedAnswers({ ...selectedAnswers, [qIdx]: oIdx })}
                            className={`w-full text-left p-2 rounded-lg border text-xs cursor-pointer ${st}`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {quizChecked && (
                      <div className="p-2 bg-slate-100 rounded text-slate-700 mt-1">
                        {q.explanation}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
              {!quizChecked ? (
                <button
                  onClick={() => setQuizChecked(true)}
                  disabled={Object.keys(selectedAnswers).length === 0}
                  className="px-3 py-1.5 text-xs bg-slate-100 hover:bg-slate-200 font-semibold rounded-lg disabled:opacity-40"
                >
                  Cek Jawaban Kuis
                </button>
              ) : (
                <span className="text-xs text-emerald-700 font-bold">Kuis selesai</span>
              )}

              <button
                onClick={() => handleToggleComplete(activeMod.id)}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-xs cursor-pointer"
              >
                Tandai Selesai Dipelajari ✓
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
