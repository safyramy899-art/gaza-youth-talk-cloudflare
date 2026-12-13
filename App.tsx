import React, { useEffect, useMemo, useState } from 'react';
import {
  Volume2,
  Mic,
  CheckCircle2,
  Lock,
  Share2,
  Code2,
  Sparkles,
  MessageCircleQuestion,
  Inbox,
  ShieldCheck,
  Wifi,
  WifiOff,
  Target,
  Award,
  ArrowRight,
  RotateCcw,
  BookOpen,
  Layers,
  Trophy,
  Download
} from 'lucide-react';
import { STAGES, StageData } from './stagesData';

interface Ticket {
  id: string;
  studentName: string;
  gradeClass: string;
  stageTitle: string;
  question: string;
  unclearPart: string;
  autoSummary: string;
  reply?: string;
  createdAt: string;
  offlineQueued?: boolean;
}

interface StageProgress {
  wordsDone: Record<string, boolean>;
  spokenDone: boolean;
  storyDone: boolean;
  answers: Record<string, string>;
  scorePercent: number;
  completed: boolean;
}

const TEACHER_PIN = '2026';

export default function App() {
  const [studentName, setStudentName] = useState<string>(() => localStorage.getItem('gyt_student_name') || '');
  const [started, setStarted] = useState<boolean>(() => Boolean(localStorage.getItem('gyt_started')));
  const [activeStageId, setActiveStageId] = useState<number>(1);
  // Reversed order as requested: 1 = Word Cards, 2 = Story & Dialogue, 3 = Challenges
  const [activeStep, setActiveStep] = useState<1 | 2 | 3>(1);
  const [speechRate, setSpeechRate] = useState<number>(1.0);
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);
  const [dataSaver, setDataSaver] = useState<boolean>(true);
  const [toast, setToast] = useState<string>('');

  const [progress, setProgress] = useState<Record<number, StageProgress>>(() => {
    try {
      const saved = localStorage.getItem('gyt_progress_v2');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // Modals
  const [showAIModal, setShowAIModal] = useState(false);
  const [aiInput, setAiInput] = useState('');
  const [aiHistory, setAiHistory] = useState<{ role: 'user' | 'ai'; text: string }[]>([]);
  const [aiLoading, setAiLoading] = useState(false);

  const [showAskTeacher, setShowAskTeacher] = useState(false);
  const [askClass, setAskClass] = useState('السابع / أ');
  const [askQuestion, setAskQuestion] = useState('');
  const [askUnclear, setAskUnclear] = useState('');
  const [lastCreatedTicket, setLastCreatedTicket] = useState<string>('');

  const [showRepliesModal, setShowRepliesModal] = useState(false);
  const [searchTicketId, setSearchTicketId] = useState('');

  const [showTeacherBox, setShowTeacherBox] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinUnlocked, setPinUnlocked] = useState(false);
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  const [showGlobalSummary, setShowGlobalSummary] = useState(false);
  const [showStageSummary, setShowStageSummary] = useState(false);
  const [showInstallHelp, setShowInstallHelp] = useState(false);

  const [micStatus, setMicStatus] = useState<string>('');
  const [hintShown, setHintShown] = useState<Record<string, boolean>>({});

  const [tickets, setTickets] = useState<Ticket[]>(() => {
    try {
      const saved = localStorage.getItem('gyt_tickets_v2');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('gyt_progress_v2', JSON.stringify(progress));
  }, [progress]);

  useEffect(() => {
    localStorage.setItem('gyt_tickets_v2', JSON.stringify(tickets));
  }, [tickets]);

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      notify('عاد الاتصال بالإنترنت! تم مزامنة الأسئلة المحفوظة.');
    };
    const handleOffline = () => {
      setIsOnline(false);
      notify('أنتِ الآن في وضع حصة بلا إنترنت — تقدمك محفوظ على جهازك.');
    };
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const notify = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  const currentStage: StageData = useMemo(
    () => STAGES.find((s) => s.id === activeStageId) || STAGES[0],
    [activeStageId]
  );

  const currentStageProg: StageProgress = progress[currentStage.id] || {
    wordsDone: {},
    spokenDone: false,
    storyDone: false,
    answers: {},
    scorePercent: 0,
    completed: false
  };

  const isStageUnlocked = (stageId: number) => {
    if (stageId === 1) return true;
    const prev = progress[stageId - 1];
    return Boolean(prev && prev.scorePercent >= 60);
  };

  const speakText = (text: string, rateOverride?: number) => {
    if (!('speechSynthesis' in window)) {
      notify('النطق التلقائي غير مدعوم في هذا المتصفح؛ اقرئي الجملة بصوتك الواضح!');
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    utter.rate = rateOverride ?? speechRate;
    window.speechSynthesis.speak(utter);
  };

  const markWordPracticed = (word: string) => {
    setProgress((prev) => {
      const existing = prev[currentStage.id] || {
        wordsDone: {},
        spokenDone: false,
        storyDone: false,
        answers: {},
        scorePercent: 0,
        completed: false
      };
      const updatedWords = { ...existing.wordsDone, [word]: true };
      return {
        ...prev,
        [currentStage.id]: {
          ...existing,
          wordsDone: updatedWords
        }
      };
    });
  };

  const handleMicPractice = (sampleSentence: string) => {
    const SpeechRec = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRec) {
      setMicStatus('الميكروفون غير مدعوم على هذا المتصفح — اضغطي زر "I Said It Clearly!" للمتابعة.');
      return;
    }
    try {
      const recognition = new SpeechRec();
      recognition.lang = 'en-US';
      recognition.interimResults = false;
      setMicStatus('تحدثي الآن بوضوح: "' + sampleSentence + '" ...');
      recognition.onresult = (event: any) => {
        const transcript = event.results?.[0]?.[0]?.transcript || '';
        setMicStatus(`رائع! سمعنا: "${transcript}" 🌟`);
        confirmSpokenDone();
      };
      recognition.onerror = () => {
        setMicStatus('لم يلتقط الميكروفون الصوت بوضوح. يمكنكِ الضغط على "I Said It Clearly!" للمتابعة دون عائق.');
      };
      recognition.start();
    } catch {
      setMicStatus('تعذّر تشغيل الميكروفون — استخدمي زر "I Said It Clearly!" للمتابعة.');
    }
  };

  const confirmSpokenDone = () => {
    setProgress((prev) => {
      const existing = prev[currentStage.id] || {
        wordsDone: {},
        spokenDone: false,
        storyDone: false,
        answers: {},
        scorePercent: 0,
        completed: false
      };
      return {
        ...prev,
        [currentStage.id]: {
          ...existing,
          spokenDone: true
        }
      };
    });
    notify('أحسنتِ! تم تسجيل تدريب النطق بنجاح 🌟');
  };

  const handleChallengeAnswer = (qId: string, option: string) => {
    setProgress((prev) => {
      const existing = prev[currentStage.id] || {
        wordsDone: {},
        spokenDone: false,
        storyDone: false,
        answers: {},
        scorePercent: 0,
        completed: false
      };
      const newAnswers = { ...existing.answers, [qId]: option };
      const correctCount = currentStage.challenges.filter((c) => newAnswers[c.id] === c.answer).length;
      const pct = Math.round((correctCount / currentStage.challenges.length) * 100);
      return {
        ...prev,
        [currentStage.id]: {
          ...existing,
          answers: newAnswers,
          scorePercent: pct,
          completed: pct >= 60
        }
      };
    });
  };

  const askSmartCoach = async (customPrompt?: string) => {
    const query = (customPrompt || aiInput).trim();
    if (!query) return;
    setAiHistory((h) => [...h, { role: 'user', text: query }]);
    setAiInput('');

    if (!isOnline) {
      setAiHistory((h) => [
        ...h,
        {
          role: 'ai',
          text: 'أنتِ الآن في وضع بلا إنترنت 📴. راجعي بطاقات الكلمات في الخطوة ١ واضغطي زر التلميح في التحدي، وسيتصل المساعد الذكي تلقائياً فور عودة الشبكة!'
        }
      ]);
      return;
    }

    setAiLoading(true);
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: query,
          stageTitle: `${currentStage.unit} - ${currentStage.title}`,
          context: `Words: ${currentStage.words.map((w) => w.word).join(', ')}`
        })
      });
      const data = await res.json();
      setAiHistory((h) => [...h, { role: 'ai', text: data.reply }]);
    } catch {
      setAiHistory((h) => [
        ...h,
        {
          role: 'ai',
          text: 'تعذّر الاتصال بالخادم الآن. تأكدي من اتصال الإنترنت أو أرسلي سؤالك إلى صندوق المعلمة عبير تنيرة.'
        }
      ]);
    } finally {
      setAiLoading(false);
    }
  };

  const submitTeacherQuestion = () => {
    if (!askQuestion.trim()) {
      notify('اكتبي سؤالك أولاً قبل الإرسال.');
      return;
    }
    const ticketCode = `#GZT-${Math.floor(1000 + Math.random() * 9000)}`;
    const autoSummary = `المرحلة ${currentStage.id}: ${currentStage.title} (${currentStage.unit}) | نسبة الإنجاز: ${currentStageProg.scorePercent}% | الكلمات المراجعة: ${Object.keys(currentStageProg.wordsDone).length}/${currentStage.words.length}`;
    const newTicket: Ticket = {
      id: ticketCode,
      studentName: studentName || 'طالبة الصف السابع',
      gradeClass: askClass,
      stageTitle: `المرحلة ${currentStage.id}: ${currentStage.title}`,
      question: askQuestion.trim(),
      unclearPart: askUnclear.trim(),
      autoSummary,
      createdAt: new Date().toLocaleString('ar-EG'),
      offlineQueued: !isOnline
    };
    setTickets((prev) => [newTicket, ...prev]);
    setLastCreatedTicket(ticketCode);
    setAskQuestion('');
    setAskUnclear('');
    notify(`تم حفظ سؤالك برقم التذكرة ${ticketCode}`);
  };

  const shareStage = (stage: StageData, mode: 'whatsapp' | 'moodle') => {
    const baseUrl = `${window.location.origin}/?stage=${stage.id}`;
    if (mode === 'whatsapp') {
      const msg = `مرحباً طالباتي العزيزات 🌷
درس اليوم في تطبيق Gaza Youth Talk (إعداد أ. عبير محمود تنيرة):
📌 المرحلة ${stage.id}: ${stage.title} (${stage.titleAr})
🎯 هدف اليوم: ${stage.goalAr}
🔗 رابط المرحلة المباشر:
${baseUrl}`;
      navigator.clipboard?.writeText(msg);
      notify('تم نسخ رسالة المرحلة الجاهزة للمشاركة عبر واتساب!');
    } else {
      const embedCode = `<iframe src="${baseUrl}" width="100%" height="680" style="border:0;border-radius:16px;" title="Stage ${stage.id} - ${stage.title}"></iframe>`;
      navigator.clipboard?.writeText(embedCode);
      notify('تم نسخ كود التضمين (Embed) لإضافته في Moodle!');
    }
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const stg = Number(params.get('stage'));
    if (stg >= 1 && stg <= 8) {
      setActiveStageId(stg);
      setStarted(true);
    }
  }, []);

  const totalCompletedStages = STAGES.filter((s) => (progress[s.id]?.scorePercent || 0) >= 60).length;
  const averageScore = Math.round(
    STAGES.reduce((acc, s) => acc + (progress[s.id]?.scorePercent || 0), 0) / STAGES.length
  );

  if (!started) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-teal-900 via-teal-800 to-emerald-900 text-white flex flex-col justify-between p-4">
        <header className="max-w-2xl mx-auto w-full pt-4 flex items-center justify-between">
          <div className="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-full text-xs">
            <Wifi className="w-4 h-4 text-emerald-300" />
            <span>Mobile Learning · Offline Ready</span>
          </div>
          <button
            onClick={() => setShowInstallHelp(true)}
            className="flex items-center gap-1.5 bg-amber-400 text-slate-900 font-bold px-3 py-1.5 rounded-full text-xs shadow"
          >
            <Download className="w-4 h-4" />
            <span>تثبيت التطبيق</span>
          </button>
        </header>

        <main className="max-w-2xl mx-auto w-full my-6 bg-white text-slate-900 rounded-3xl p-6 sm:p-8 shadow-2xl">
          <div className="inline-block bg-teal-100 text-teal-800 font-bold text-xs px-3 py-1 rounded-full mb-3">
            Grade 7 English · Semester 2 · CEFR A1–A2
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
            Gaza Youth Talk &amp; Smart Coach
          </h1>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed" dir="rtl">
            أهلاً بكِ في رفيقكِ الذكي لتطوير مهارتي <strong>الاستماع والتحدث</strong> للصف السابع الأساسي وفق بطاقات التعلم الذاتي، مصمم خصيصاً ليعمل على هاتفك حتى عند انقطاع الإنترنت.
          </p>

          <div className="mt-5 bg-teal-50 border border-teal-200 rounded-2xl p-4 text-right" dir="rtl">
            <p className="text-xs text-teal-800 font-bold">إعداد وتصميم المعلمة:</p>
            <p className="text-base font-extrabold text-teal-950">أ. عبير محمود تنيرة</p>
            <p className="text-xs text-teal-700 mt-0.5">مدارس وكالة الغوث — غزة | مشروع التعلم النقال</p>
          </div>

          <div className="mt-6" dir="rtl">
            <label className="block text-sm font-bold text-slate-700 mb-2">اكتبي اسمكِ يا بطلة للبدء وحفظ تقدمكِ:</label>
            <input
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="مثال: سارة أحمد"
              className="w-full border-2 border-slate-200 focus:border-teal-600 rounded-2xl px-4 py-3 text-right outline-none"
            />
          </div>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              onClick={() => {
                localStorage.setItem('gyt_student_name', studentName || 'طالبة الصف السابع');
                localStorage.setItem('gyt_started', '1');
                setStarted(true);
              }}
              className="w-full bg-teal-700 hover:bg-teal-800 text-white font-bold py-3.5 px-5 rounded-2xl flex items-center justify-center gap-2 shadow-lg transition"
            >
              <span>Start Learning · ابدئي التعلم</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => {
                setStarted(true);
                setShowGlobalSummary(true);
              }}
              className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold py-3.5 px-5 rounded-2xl flex items-center justify-center gap-2 transition"
            >
              <Trophy className="w-5 h-5 text-amber-500" />
              <span>My Summary · ملخص تقدمي</span>
            </button>
          </div>
        </main>

        <footer className="text-center text-xs text-teal-100 pb-3">
          Prepared &amp; Designed by Teacher Abeer Mahmoud Taneera · Gaza
        </footer>

        {showInstallHelp && (
          <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50" dir="rtl">
            <div className="bg-white text-slate-900 rounded-3xl max-w-md w-full p-6 shadow-xl">
              <h3 className="text-lg font-extrabold text-teal-900 mb-2">تثبيت التطبيق على شاشة الهاتف</h3>
              <ol className="list-decimal list-inside text-sm text-slate-700 space-y-2">
                <li>افتحي الرابط في متصفح <strong>Chrome</strong> على هاتفك.</li>
                <li>اضغطي على النقاط الثلاث (⋮) في أعلى المتصفح.</li>
                <li>اختاري <strong>الإضافة إلى الشاشة الرئيسية (Add to Home screen)</strong>.</li>
                <li>سيظهر التطبيق كأيقونة مستقلة ويعمل حتى عند انقطاع الإنترنت!</li>
              </ol>
              <button
                onClick={() => setShowInstallHelp(false)}
                className="mt-5 w-full bg-teal-700 text-white font-bold py-2.5 rounded-xl"
              >
                فهمت، شكراً
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {toast && (
        <div
          dir="rtl"
          className="fixed top-4 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-full shadow-xl"
        >
          {toast}
        </div>
      )}

      {/* Top Bar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-4xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-teal-800 text-base sm:text-lg">Gaza Youth Talk</span>
              <span
                className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                  isOnline ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                }`}
              >
                {isOnline ? <Wifi className="w-3 h-3" /> : <WifiOff className="w-3 h-3" />}
                {isOnline ? 'حصة متصلة · محفوظة محلياً' : 'حصة بلا إنترنت · وضع الحفظ المحلي'}
              </span>
            </div>
            <p className="text-[11px] text-slate-500">
              الطالبة: <strong>{studentName || 'بطلة الصف السابع'}</strong> · إعداد: <strong>أ. عبير محمود تنيرة</strong>
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setDataSaver(!dataSaver)}
              className={`text-xs font-bold px-2.5 py-1.5 rounded-xl border ${
                dataSaver ? 'bg-teal-50 border-teal-300 text-teal-800' : 'bg-slate-100 border-slate-200 text-slate-600'
              }`}
            >
              {dataSaver ? 'توفير البيانات: مفعّل' : 'الوضع القياسي'}
            </button>
            <button
              onClick={() => setShowGlobalSummary(true)}
              className="bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold text-xs px-3 py-1.5 rounded-xl flex items-center gap-1"
            >
              <Trophy className="w-3.5 h-3.5" />
              <span>ملخصي ({totalCompletedStages}/8)</span>
            </button>
          </div>
        </div>

        {/* Action Toolbar */}
        <div className="max-w-4xl mx-auto px-4 pb-3 flex flex-wrap gap-2" dir="rtl">
          <button
            onClick={() => setShowAIModal(true)}
            className="bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold px-3 py-2 rounded-xl flex items-center gap-1.5 shadow-sm"
          >
            <Sparkles className="w-4 h-4 text-amber-300" />
            <span>ساعدني أفهم</span>
          </button>
          <button
            onClick={() => setShowAskTeacher(true)}
            className="bg-amber-50 hover:bg-amber-100 border border-amber-300 text-amber-950 text-xs font-bold px-3 py-2 rounded-xl flex items-center gap-1.5"
          >
            <MessageCircleQuestion className="w-4 h-4 text-amber-700" />
            <span>اسأل معلمتي عبير تنيرة</span>
          </button>
          <button
            onClick={() => setShowRepliesModal(true)}
            className="bg-white hover:bg-slate-100 border border-slate-300 text-slate-800 text-xs font-bold px-3 py-2 rounded-xl flex items-center gap-1.5"
          >
            <Inbox className="w-4 h-4 text-teal-700" />
            <span>ردود المعلمة ({tickets.length})</span>
          </button>
          <button
            onClick={() => setShowTeacherBox(true)}
            className="bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold px-3 py-2 rounded-xl flex items-center gap-1.5"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>صندوق المعلمة عبير</span>
          </button>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 pt-5 space-y-5">
        {/* 8 Stages Selector */}
        <section className="bg-white rounded-3xl p-4 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-3" dir="rtl">
            <h2 className="text-sm font-extrabold text-slate-800">المراحل الثماني (يتطلب فتح المرحلة التالية إنجاز ٦٠٪ فأكثر):</h2>
            <span className="text-xs text-teal-700 font-bold">المعدل العام: {averageScore}%</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {STAGES.map((stg) => {
              const unlocked = isStageUnlocked(stg.id);
              const pct = progress[stg.id]?.scorePercent || 0;
              const isCurrent = stg.id === currentStage.id;
              return (
                <button
                  key={stg.id}
                  onClick={() => {
                    if (!unlocked) {
                      notify(`أكملي المرحلة ${stg.id - 1} بنسبة ٦٠٪ على الأقل لفتح هذه المرحلة!`);
                      return;
                    }
                    setActiveStageId(stg.id);
                    setActiveStep(1);
                    setShowStageSummary(false);
                  }}
                  className={`p-3 rounded-2xl border text-left transition relative ${
                    isCurrent
                      ? 'bg-teal-700 text-white border-teal-700 shadow-md'
                      : unlocked
                      ? 'bg-slate-50 hover:bg-teal-50 border-slate-200 text-slate-800'
                      : 'bg-slate-100 border-slate-200 text-slate-400 opacity-75'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-extrabold">Stage {stg.id}</span>
                    {!unlocked ? (
                      <Lock className="w-3.5 h-3.5" />
                    ) : pct >= 60 ? (
                      <CheckCircle2 className={`w-4 h-4 ${isCurrent ? 'text-amber-300' : 'text-emerald-600'}`} />
                    ) : (
                      <span className="text-[10px] font-bold">{pct}%</span>
                    )}
                  </div>
                  <p className="text-xs font-bold mt-1 line-clamp-1">{stg.title}</p>
                  <p className={`text-[10px] mt-0.5 ${isCurrent ? 'text-teal-100' : 'text-slate-500'}`} dir="rtl">
                    {stg.titleAr}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Two-Minute Daily Goal Card + Share/Reuse */}
        <section className="bg-gradient-to-r from-teal-800 to-cyan-800 text-white rounded-3xl p-5 shadow-md">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span className="text-xs bg-white/15 px-3 py-1 rounded-full font-bold">
                Stage {currentStage.id} · {currentStage.unit}
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold mt-2">
                {currentStage.title} — <span className="text-amber-300">{currentStage.titleAr}</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2" dir="rtl">
              <button
                onClick={() => shareStage(currentStage, 'whatsapp')}
                className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold text-xs px-3 py-2 rounded-xl flex items-center gap-1.5"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Share واتساب</span>
              </button>
              <button
                onClick={() => shareStage(currentStage, 'moodle')}
                className="bg-white/15 hover:bg-white/25 text-white font-bold text-xs px-3 py-2 rounded-xl flex items-center gap-1.5"
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>Reuse / Embed لمودل</span>
              </button>
            </div>
          </div>

          {/* 2-Minute Goal */}
          <div className="mt-4 bg-white/10 border border-white/20 rounded-2xl p-3.5 flex items-start gap-3">
            <Target className="w-6 h-6 text-amber-300 shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-extrabold text-amber-300" dir="rtl">
                🎯 بطاقة «هدف اليوم في دقيقتين»:
              </p>
              <p className="text-sm font-bold mt-0.5">{currentStage.goalEn}</p>
              <p className="text-xs text-teal-100 mt-0.5" dir="rtl">
                {currentStage.goalAr}
              </p>
            </div>
          </div>

          {/* Audio Speed Controls */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2">
              <span className="font-bold">سرعة الصوت (فروق فردية):</span>
              <button
                onClick={() => setSpeechRate(0.75)}
                className={`px-2.5 py-1 rounded-lg font-bold ${
                  speechRate === 0.75 ? 'bg-amber-400 text-slate-900' : 'bg-white/15 text-white'
                }`}
              >
                بطيء 0.75x
              </button>
              <button
                onClick={() => setSpeechRate(1.0)}
                className={`px-2.5 py-1 rounded-lg font-bold ${
                  speechRate === 1.0 ? 'bg-amber-400 text-slate-900' : 'bg-white/15 text-white'
                }`}
              >
                عادي 1.0x
              </button>
            </div>
            <span className="font-bold text-amber-200" dir="rtl">
              إنجاز المرحلة الحالي: {currentStageProg.scorePercent}% (المطلوب ٦٠٪ للانتقال)
            </span>
          </div>
        </section>

        {/* Reversed 3 Steps Navigation */}
        <section className="grid grid-cols-3 gap-2">
          <button
            onClick={() => setActiveStep(1)}
            className={`p-3 rounded-2xl font-bold text-xs sm:text-sm flex flex-col items-center gap-1 border transition ${
              activeStep === 1
                ? 'bg-teal-700 text-white border-teal-700 shadow'
                : 'bg-white text-slate-700 border-slate-200'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>1. Word Cards</span>
            <span className="text-[10px] opacity-80">البطاقات والنطق أولاً</span>
          </button>

          <button
            onClick={() => setActiveStep(2)}
            className={`p-3 rounded-2xl font-bold text-xs sm:text-sm flex flex-col items-center gap-1 border transition ${
              activeStep === 2
                ? 'bg-teal-700 text-white border-teal-700 shadow'
                : 'bg-white text-slate-700 border-slate-200'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>2. Story &amp; Dialogue</span>
            <span className="text-[10px] opacity-80">القصة والحوار</span>
          </button>

          <button
            onClick={() => setActiveStep(3)}
            className={`p-3 rounded-2xl font-bold text-xs sm:text-sm flex flex-col items-center gap-1 border transition ${
              activeStep === 3
                ? 'bg-teal-700 text-white border-teal-700 shadow'
                : 'bg-white text-slate-700 border-slate-200'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>3. Challenges</span>
            <span className="text-[10px] opacity-80">التحديات أخيراً</span>
          </button>
        </section>

        {/* STEP 1: WORD CARDS + MIC + I SAID IT CLEARLY */}
        {activeStep === 1 && (
          <section className="space-y-4">
            <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm">
              <div className="flex items-center justify-between mb-4" dir="rtl">
                <h3 className="text-base font-extrabold text-slate-900">
                  الخطوة ١: بطاقات المفردات البصرية والسمعية (Word Cards)
                </h3>
                <span className="text-xs font-bold text-teal-700">
                  تم التدرب على {Object.keys(currentStageProg.wordsDone).length} / {currentStage.words.length}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {currentStage.words.map((item) => {
                  const done = Boolean(currentStageProg.wordsDone[item.word]);
                  return (
                    <div
                      key={item.word}
                      className={`rounded-2xl p-4 border transition ${
                        done ? 'bg-emerald-50/60 border-emerald-300' : 'bg-slate-50 border-slate-200'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center text-2xl shadow-sm">
                            {item.visualEmoji}
                          </div>
                          <div>
                            <h4 className="text-lg font-extrabold text-teal-900">{item.word}</h4>
                            <p className="text-xs font-bold text-slate-600" dir="rtl">
                              {item.meaningAr}
                            </p>
                          </div>
                        </div>
                        <button
                          onClick={() => {
                            speakText(item.word);
                            markWordPracticed(item.word);
                          }}
                          className="bg-teal-700 hover:bg-teal-800 text-white p-2.5 rounded-xl shadow-sm"
                          title="Listen"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="mt-3 text-xs text-slate-700 bg-white p-2.5 rounded-xl border border-slate-100">
                        {item.example}
                      </p>

                      <div className="mt-2.5 flex items-center justify-between">
                        <button
                          onClick={() => {
                            speakText(item.speakSentence, 0.75);
                            markWordPracticed(item.word);
                          }}
                          className="text-[11px] font-bold text-teal-700 hover:underline"
                        >
                          🐢 استمعي للجملة ببطء
                        </button>
                        {done && <span className="text-[11px] font-bold text-emerald-700">✓ تمت المراجعة</span>}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Speaking Station at the end of Word Cards */}
              <div className="mt-6 bg-amber-50 border-2 border-amber-200 rounded-2xl p-4" dir="rtl">
                <h4 className="text-sm font-extrabold text-amber-950">
                  🎙️ محطة التحدث والنطق (انطقي الكلمة والجملة البسيطة):
                </h4>
                <p className="text-xs text-amber-900 mt-1">
                  جملة التدريب: <strong dir="ltr">{currentStage.words[0]?.speakSentence}</strong>
                </p>
                <p className="text-[11px] text-slate-600 mt-1">
                  ملاحظة: إذا لم يلتقط الميكروفون صوتكِ أو كنتِ في مكان مزدحم، اضغطي على أيقونة{' '}
                  <strong dir="ltr">I Said It Clearly!</strong> للمتابعة دون أي عائق.
                </p>

                <div className="mt-3 flex flex-wrap gap-2.5">
                  <button
                    onClick={() => handleMicPractice(currentStage.words[0]?.speakSentence || '')}
                    className="bg-teal-700 hover:bg-teal-800 text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5"
                  >
                    <Mic className="w-4 h-4" />
                    <span>جربي الميكروفون</span>
                  </button>

                  <button
                    onClick={confirmSpokenDone}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2.5 rounded-xl flex items-center gap-1.5 shadow"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span dir="ltr">I Said It Clearly!</span>
                  </button>
                </div>

                {micStatus && <p className="mt-2.5 text-xs font-bold text-teal-900">{micStatus}</p>}
              </div>

              <div className="mt-5 flex justify-end">
                <button
                  onClick={() => setActiveStep(2)}
                  className="bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm px-5 py-2.5 rounded-xl flex items-center gap-2"
                >
                  <span>التالي: 2. Story &amp; Dialogue</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </section>
        )}

        {/* STEP 2: STORY & DIALOGUE */}
        {activeStep === 2 && (
          <section className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900">{currentStage.storyTitle}</h3>
              <div className="flex gap-2">
                <button
                  onClick={() => speakText(currentStage.storyLines.map((l) => l.en).join(' '), 0.75)}
                  className="bg-amber-100 text-amber-950 text-xs font-bold px-3 py-1.5 rounded-xl"
                >
                  🐢 استماع بطيء للنص
                </button>
                <button
                  onClick={() => speakText(currentStage.storyLines.map((l) => l.en).join(' '), 1.0)}
                  className="bg-teal-700 text-white text-xs font-bold px-3 py-1.5 rounded-xl flex items-center gap-1"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>استماع كامل</span>
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {currentStage.storyLines.map((line, idx) => (
                <div key={idx} className="bg-slate-50 border border-slate-200 rounded-2xl p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      {line.speaker && (
                        <span className="inline-block bg-teal-100 text-teal-900 text-[11px] font-extrabold px-2.5 py-0.5 rounded-full mb-1">
                          {line.speaker}
                        </span>
                      )}
                      <p className="text-sm sm:text-base font-bold text-slate-900">{line.en}</p>
                      <p className="text-xs text-slate-600 mt-1" dir="rtl">
                        {line.ar}
                      </p>
                    </div>
                    <button
                      onClick={() => speakText(line.en)}
                      className="p-2 bg-white border border-slate-200 rounded-xl text-teal-700 hover:bg-teal-50 shrink-0"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-2 flex items-center justify-between">
              <button
                onClick={() => setActiveStep(1)}
                className="text-xs font-bold text-slate-600 hover:text-slate-900"
              >
                ← العودة إلى Word Cards
              </button>
              <button
                onClick={() => {
                  setProgress((prev) => ({
                    ...prev,
                    [currentStage.id]: { ...currentStageProg, storyDone: true }
                  }));
                  setActiveStep(3);
                }}
                className="bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm px-5 py-2.5 rounded-xl flex items-center gap-2"
              >
                <span>التالي: 3. Challenges (الخطوة الأخيرة)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </section>
        )}

        {/* STEP 3: CHALLENGES (LAST STEP) + 60% GATE */}
        {activeStep === 3 && (
          <section className="bg-white rounded-3xl p-5 border border-slate-200 shadow-sm space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2" dir="rtl">
              <div>
                <h3 className="text-base font-extrabold text-slate-900">
                  الخطوة ٣ (الأخيرة): تحديات الفهم والتطبيق (Challenges)
                </h3>
                <p className="text-xs text-slate-500">
                  حققي <strong>٦٠٪ على الأقل</strong> لفتح المرحلة التالية والحصول على ملخص المرحلة.
                </p>
              </div>
              <div className="bg-teal-50 border border-teal-200 px-3 py-1.5 rounded-xl text-xs font-extrabold text-teal-900">
                نتيجتكِ: {currentStageProg.scorePercent}%
              </div>
            </div>

            <div className="space-y-4">
              {currentStage.challenges.map((q, idx) => {
                const chosen = currentStageProg.answers[q.id];
                const isCorrect = chosen === q.answer;
                return (
                  <div key={q.id} className="bg-slate-50 border border-slate-200 rounded-2xl p-4">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-extrabold text-slate-900">
                        {idx + 1}. {q.question}
                      </p>
                      <button
                        onClick={() => setHintShown((h) => ({ ...h, [q.id]: !h[q.id] }))}
                        className="text-[11px] font-bold text-amber-800 bg-amber-100 px-2.5 py-1 rounded-lg shrink-0"
                      >
                        💡 تلميح
                      </button>
                    </div>

                    {hintShown[q.id] && (
                      <p className="mt-2 text-xs text-amber-900 bg-amber-50 p-2 rounded-xl border border-amber-200" dir="rtl">
                        {q.hintAr}
                      </p>
                    )}

                    <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {q.options.map((opt) => {
                        const selected = chosen === opt;
                        return (
                          <button
                            key={opt}
                            onClick={() => handleChallengeAnswer(q.id, opt)}
                            className={`p-2.5 rounded-xl text-xs font-bold border text-left transition ${
                              selected
                                ? opt === q.answer
                                  ? 'bg-emerald-600 text-white border-emerald-600'
                                  : 'bg-rose-600 text-white border-rose-600'
                                : 'bg-white hover:bg-teal-50 text-slate-800 border-slate-200'
                            }`}
                          >
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {chosen && (
                      <p
                        dir="rtl"
                        className={`mt-2 text-xs font-bold ${isCorrect ? 'text-emerald-700' : 'text-rose-700'}`}
                      >
                        {isCorrect
                          ? '🌟 إجابة رائعة وصحيحة! استمري يا مبدعة.'
                          : 'حاولي مرة أخرى أو اضغطي زر "تلميح" أو "ساعدني أفهم" للمساعدة!'}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-3" dir="rtl">
              <button
                onClick={() => setShowStageSummary(true)}
                className="bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm px-5 py-3 rounded-2xl flex items-center gap-2 shadow"
              >
                <Award className="w-4 h-4 text-amber-300" />
                <span>عرض ملخص المرحلة (Stage Summary)</span>
              </button>

              {currentStageProg.scorePercent >= 60 ? (
                currentStage.id < 8 ? (
                  <button
                    onClick={() => {
                      setActiveStageId(currentStage.id + 1);
                      setActiveStep(1);
                      setShowStageSummary(false);
                      notify(`مبارك! انتقلتِ إلى المرحلة ${currentStage.id + 1}`);
                    }}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm px-5 py-3 rounded-2xl flex items-center gap-2 shadow"
                  >
                    <span>الانتقال للمرحلة التالية ({currentStage.id + 1})</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={() => setShowGlobalSummary(true)}
                    className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-extrabold text-sm px-5 py-3 rounded-2xl"
                  >
                    🎉 أتممتِ جميع المراحل! عرض الملخص النهائي
                  </button>
                )
              ) : (
                <p className="text-xs font-bold text-rose-700">
                  🔒 تحتاجين إلى ٦٠٪ على الأقل لفتح المرحلة التالية (نتيجتكِ الحالية: {currentStageProg.scorePercent}%).
                </p>
              )}
            </div>
          </section>
        )}

        {/* Stage Summary Card */}
        {showStageSummary && (
          <section className="bg-emerald-900 text-white rounded-3xl p-6 shadow-xl space-y-3" dir="rtl">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-extrabold text-amber-300">
                📋 ملخص المرحلة {currentStage.id}: {currentStage.titleAr}
              </h3>
              <span className="bg-white/15 px-3 py-1 rounded-full text-xs font-bold">
                النتيجة: {currentStageProg.scorePercent}%
              </span>
            </div>
            <ul className="list-disc list-inside text-xs sm:text-sm space-y-1.5 text-emerald-50">
              {currentStage.summaryPointsAr.map((pt, i) => (
                <li key={i}>{pt}</li>
              ))}
            </ul>
            <p className="text-xs text-amber-200 pt-1">
              {currentStageProg.scorePercent >= 60
                ? '✅ اجتزتِ هذه المرحلة بنجاح وأصبحت المرحلة التالية مفتوحة لكِ!'
                : '⚠️ أعيدي محاولة التحديات للوصول إلى ٦٠٪ فأكثر.'}
            </p>
          </section>
        )}
      </main>

      {/* AI Smart Coach Modal */}
      {showAIModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50" dir="rtl">
          <div className="bg-white rounded-3xl max-w-lg w-full p-5 shadow-2xl flex flex-col max-h-[85vh]">
            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <h3 className="font-extrabold text-teal-900 text-base">✨ المساعد الذكي — ساعدني أفهم</h3>
                <p className="text-[11px] text-slate-500">مرتبط بـ Gemini عبر Cloudflare · مستوى A1–A2</p>
              </div>
              <button onClick={() => setShowAIModal(false)} className="text-slate-500 font-bold px-2">
                ✕
              </button>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {[
                'اشرح لي معنى المفردة أو الجملة ببساطة',
                'أعطني تلميحاً دون كشف الإجابة',
                'كيف أنطق هذه الجملة بشكل صحيح؟'
              ].map((q) => (
                <button
                  key={q}
                  onClick={() => askSmartCoach(q)}
                  className="bg-teal-50 hover:bg-teal-100 text-teal-900 text-[11px] font-bold px-2.5 py-1.5 rounded-xl border border-teal-200"
                >
                  {q}
                </button>
              ))}
            </div>

            <div className="mt-2 flex flex-wrap gap-1">
              {currentStage.words.map((w) => (
                <button
                  key={w.word}
                  onClick={() => askSmartCoach(`Explain the word "${w.word}" simply for Grade 7.`)}
                  className="bg-slate-100 hover:bg-slate-200 text-slate-800 text-[11px] font-bold px-2 py-1 rounded-lg"
                  dir="ltr"
                >
                  {w.word}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto my-3 space-y-2.5 bg-slate-50 p-3 rounded-2xl border">
              {aiHistory.length === 0 && (
                <p className="text-xs text-slate-500 text-center py-6">
                  اختاري سؤالاً سريعاً أو اكتبي أي كلمة أو جملة من المرحلة لأشرحها لكِ ببساطة!
                </p>
              )}
              {aiHistory.map((m, i) => (
                <div
                  key={i}
                  className={`p-3 rounded-2xl text-xs sm:text-sm whitespace-pre-line ${
                    m.role === 'user' ? 'bg-teal-700 text-white mr-6' : 'bg-white border text-slate-800 ml-6'
                  }`}
                >
                  {m.text}
                </div>
              ))}
              {aiLoading && <p className="text-xs text-teal-700 font-bold">جاري التفكير...</p>}
            </div>

            <div className="flex gap-2">
              <input
                type="text"
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && askSmartCoach()}
                placeholder="اكتبي الكلمة أو السؤال هنا..."
                className="flex-1 border rounded-xl px-3 py-2 text-xs sm:text-sm outline-none focus:border-teal-600"
              />
              <button
                onClick={() => askSmartCoach()}
                className="bg-teal-700 text-white font-bold text-xs px-4 py-2 rounded-xl"
              >
                إرسال
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Ask Teacher Modal */}
      {showAskTeacher && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50" dir="rtl">
          <div className="bg-white rounded-3xl max-w-lg w-full p-5 shadow-2xl space-y-3 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b pb-2">
              <h3 className="font-extrabold text-amber-950 text-base">📩 اسأل معلمتي عبير تنيرة</h3>
              <button onClick={() => setShowAskTeacher(false)} className="text-slate-500 font-bold px-2">
                ✕
              </button>
            </div>

            <div className="bg-teal-50 border border-teal-200 rounded-2xl p-3 text-xs text-teal-950">
              <p className="font-extrabold">ملخص التعلم المرفق تلقائياً:</p>
              <p className="mt-1">
                المرحلة {currentStage.id}: {currentStage.title} ({currentStage.unit}) · التقدم: {currentStageProg.scorePercent}%
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-bold mb-1">اسم الطالبة:</label>
                <input
                  type="text"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  className="w-full border rounded-xl px-3 py-2 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1">الصف / الشعبة:</label>
                <input
                  type="text"
                  value={askClass}
                  onChange={(e) => setAskClass(e.target.value)}
                  className="w-full border rounded-xl px-3 py-2 text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">سؤالك للمعلمة عبير:</label>
              <textarea
                rows={3}
                value={askQuestion}
                onChange={(e) => setAskQuestion(e.target.value)}
                placeholder="اكتبي سؤالك بوضوح هنا..."
                className="w-full border rounded-xl p-2.5 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1">ما الجزء الذي ما زال غير واضح؟ (اختياري)</label>
              <input
                type="text"
                value={askUnclear}
                onChange={(e) => setAskUnclear(e.target.value)}
                placeholder="مثال: الفرق بين but و however"
                className="w-full border rounded-xl px-3 py-2 text-xs"
              />
            </div>

            {lastCreatedTicket && (
              <div className="bg-emerald-50 border border-emerald-300 rounded-xl p-3 text-xs text-emerald-900 font-bold">
                تم إرسال سؤالك بنجاح! احتفظي برقم التذكرة لمتابعة الرد: <span dir="ltr">{lastCreatedTicket}</span>
              </div>
            )}

            <button
              onClick={submitTeacherQuestion}
              className="w-full bg-teal-700 hover:bg-teal-800 text-white font-bold py-2.5 rounded-xl text-sm"
            >
              إرسال السؤال للمعلمة
            </button>
          </div>
        </div>
      )}

      {/* Teacher Replies Modal */}
      {showRepliesModal && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50" dir="rtl">
          <div className="bg-white rounded-3xl max-w-lg w-full p-5 shadow-2xl space-y-3 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b pb-2">
              <h3 className="font-extrabold text-teal-900 text-base">📬 ردود المعلمة عبير تنيرة</h3>
              <button onClick={() => setShowRepliesModal(false)} className="text-slate-500 font-bold px-2">
                ✕
              </button>
            </div>

            <input
              type="text"
              value={searchTicketId}
              onChange={(e) => setSearchTicketId(e.target.value)}
              placeholder="ابحثي برقم التذكرة مثل #GZT-1234 أو باسم الطالبة..."
              className="w-full border rounded-xl px-3 py-2 text-xs"
            />

            <div className="space-y-2.5">
              {tickets
                .filter(
                  (t) =>
                    !searchTicketId.trim() ||
                    t.id.toLowerCase().includes(searchTicketId.toLowerCase()) ||
                    t.studentName.includes(searchTicketId)
                )
                .map((t) => (
                  <div key={t.id} className="border rounded-2xl p-3 bg-slate-50 text-xs space-y-1">
                    <div className="flex justify-between font-extrabold text-teal-900">
                      <span>{t.studentName} ({t.gradeClass})</span>
                      <span dir="ltr">{t.id}</span>
                    </div>
                    <p className="text-slate-700"><strong>السؤال:</strong> {t.question}</p>
                    {t.reply ? (
                      <div className="bg-emerald-50 border border-emerald-200 p-2 rounded-xl text-emerald-950 font-bold">
                        رد المعلمة عبير: {t.reply}
                      </div>
                    ) : (
                      <p className="text-amber-700 font-bold">⏳ بانتظار رد المعلمة عبير تنيرة...</p>
                    )}
                  </div>
                ))}
              {tickets.length === 0 && <p className="text-xs text-slate-500 text-center py-4">لا توجد أسئلة مسجلة بعد.</p>}
            </div>
          </div>
        </div>
      )}

      {/* Teacher PIN Inbox Modal */}
      {showTeacherBox && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50" dir="rtl">
          <div className="bg-white rounded-3xl max-w-xl w-full p-5 shadow-2xl space-y-3 max-h-[88vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b pb-2">
              <h3 className="font-extrabold text-slate-900 text-base">🔐 صندوق المعلمة عبير تنيرة</h3>
              <button onClick={() => setShowTeacherBox(false)} className="text-slate-500 font-bold px-2">
                ✕
              </button>
            </div>

            {!pinUnlocked ? (
              <div className="space-y-3 py-3">
                <p className="text-xs text-slate-600">
                  أدخلي رمز PIN الخاص بالمعلمة للوصول إلى أسئلة الطالبات والرد عليها (الرمز الافتراضي: <strong>2026</strong>):
                </p>
                <input
                  type="password"
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="أدخلي رمز PIN"
                  className="w-full border rounded-xl px-3 py-2 text-sm text-center tracking-widest"
                />
                <button
                  onClick={() => {
                    if (pinInput === TEACHER_PIN) {
                      setPinUnlocked(true);
                    } else {
                      notify('رمز PIN غير صحيح!');
                    }
                  }}
                  className="w-full bg-slate-900 text-white font-bold py-2.5 rounded-xl text-sm"
                >
                  فتح الصندوق
                </button>
              </div>
            ) : (
              <div className="space-y-3">
                {tickets.length === 0 && (
                  <p className="text-xs text-slate-500 text-center py-6">لا توجد رسائل واردة من الطالبات حالياً.</p>
                )}
                {tickets.map((t) => (
                  <div key={t.id} className="border rounded-2xl p-3.5 bg-slate-50 space-y-2 text-xs">
                    <div className="flex justify-between font-extrabold">
                      <span>{t.studentName} — {t.gradeClass}</span>
                      <span dir="ltr">{t.id}</span>
                    </div>
                    <p className="text-[11px] text-teal-800 bg-teal-50 p-2 rounded-lg">{t.autoSummary}</p>
                    <p><strong>السؤال:</strong> {t.question}</p>
                    {t.unclearPart && <p><strong>الجزء غير الواضح:</strong> {t.unclearPart}</p>}
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={replyDrafts[t.id] ?? t.reply ?? ''}
                        onChange={(e) => setReplyDrafts((d) => ({ ...d, [t.id]: e.target.value }))}
                        placeholder="اكتبي ردكِ للطالبة هنا..."
                        className="flex-1 border rounded-xl px-2.5 py-1.5"
                      />
                      <button
                        onClick={() => {
                          const text = replyDrafts[t.id] ?? t.reply ?? '';
                          setTickets((prev) => prev.map((item) => (item.id === t.id ? { ...item, reply: text } : item)));
                          notify(`تم حفظ ردك على التذكرة ${t.id}`);
                        }}
                        className="bg-emerald-600 text-white font-bold px-3 py-1.5 rounded-xl"
                      >
                        حفظ الرد
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Global Summary Modal */}
      {showGlobalSummary && (
        <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50" dir="rtl">
          <div className="bg-white rounded-3xl max-w-lg w-full p-5 shadow-2xl space-y-4 max-h-[88vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b pb-2">
              <h3 className="font-extrabold text-teal-900 text-base">🏆 ملخص إنجاز الطالبة عبر المراحل الثماني</h3>
              <button onClick={() => setShowGlobalSummary(false)} className="text-slate-500 font-bold px-2">
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="bg-teal-50 p-3 rounded-2xl border border-teal-200">
                <p className="text-xs text-teal-800 font-bold">المراحل المجتازة (≥60%)</p>
                <p className="text-2xl font-extrabold text-teal-950 mt-1">{totalCompletedStages} / 8</p>
              </div>
              <div className="bg-amber-50 p-3 rounded-2xl border border-amber-200">
                <p className="text-xs text-amber-800 font-bold">المعدل العام</p>
                <p className="text-2xl font-extrabold text-amber-950 mt-1">{averageScore}%</p>
              </div>
            </div>

            <div className="space-y-2">
              {STAGES.map((s) => {
                const pct = progress[s.id]?.scorePercent || 0;
                return (
                  <div key={s.id} className="flex items-center justify-between bg-slate-50 p-2.5 rounded-xl border text-xs">
                    <span className="font-bold">
                      المرحلة {s.id}: {s.titleAr}
                    </span>
                    <span className={`font-extrabold ${pct >= 60 ? 'text-emerald-700' : 'text-slate-500'}`}>
                      {pct}% {pct >= 60 ? '✅' : ''}
                    </span>
                  </div>
                );
              })}
            </div>

            <button
              onClick={() => {
                if (confirm('هل تريدين تصفير التقدم والبدء من جديد؟')) {
                  setProgress({});
                  notify('تم إعادة ضبط التقدم بنجاح.');
                }
              }}
              className="w-full border border-rose-200 text-rose-700 font-bold py-2 rounded-xl text-xs flex items-center justify-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>إعادة ضبط التقدم</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
