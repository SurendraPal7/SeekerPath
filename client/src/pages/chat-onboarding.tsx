import { useEffect, useRef, useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mic, Volume2, Check } from "lucide-react";

type Lang = "en" | "hi";

const skillOptions = [
  "Driving", "Customer Service", "Physical Fitness", "Basic Math",
  "Computer Skills", "Communication", "Time Management", "Problem Solving",
  "Team Work", "Attention to Detail", "Manual Labor", "Safety Awareness"
];

const qualificationOptions = [
  "8th pass",
  "10th pass",
  "12th pass",
  "ITI",
  "Diploma",
  "Graduate",
  "Post Graduate",
  "No formal education",
];

function t(lang: Lang, en: string, hi: string) {
  return lang === "hi" ? hi : en;
}

export default function ChatOnboarding() {
  const [, setLocation] = useLocation();
  const [lang, setLang] = useState<Lang | null>(null);
  const [messages, setMessages] = useState<Array<{ from: "bot" | "user"; text: string; textHi?: string }>>([]);
  const [input, setInput] = useState("");
  // steps: 0=language,1=name,2=age,3=qualification,4=skills,5=done
  const [step, setStep] = useState<number>(0);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [qualification, setQualification] = useState("");
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);

  const recognitionRef = useRef<any>(null);
  const [listening, setListening] = useState(false);
  const messagesRef = useRef<HTMLDivElement | null>(null);
  const [isOverflowing, setIsOverflowing] = useState(false);

  function handleWheel(e: any) {
    if (!isOverflowing) {
      e.preventDefault();
      e.stopPropagation();
    }
  }

  function handleTouchMove(e: any) {
    if (!isOverflowing) {
      e.preventDefault();
      e.stopPropagation();
    }
  }

  useEffect(() => {
    // initial bilingual welcome message (show both English and Hindi)
    setMessages([
      {
        from: "bot",
        text: "Welcome! Which language are you comfortable with?",
        textHi: "नमस्ते! आप किस भाषा में सहज हैं?",
      },
    ]);
    // also speak the welcome in both languages once lang is chosen via buttons
  }, []);

  // detect overflow and auto-scroll when overflowing
  useEffect(() => {
    const el = messagesRef.current;
    if (!el) return;
    // determine if content overflows container
    const overflow = el.scrollHeight > el.clientHeight;
    setIsOverflowing(overflow);
    if (overflow) {
      el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
    }
  }, [messages.length]);

  useEffect(() => {
    // initialize speech recognition if available
    const w = window as any;
    const SpeechRecognition = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.lang = lang === "hi" ? "hi-IN" : "en-US";
      rec.interimResults = false;
      rec.onresult = (ev: any) => {
        const text = ev.results[0][0].transcript;
        pushUser(text);
        handleUserText(text);
      };
      rec.onend = () => setListening(false);
      recognitionRef.current = rec;
    }
  }, [lang]);

  function pushBot(text: string, textHi?: string) {
    // Add bot message to the list. Audio will only play when the user
    // explicitly clicks the speaker button for that message.
    setMessages((m) => [...m, { from: "bot", text, textHi }]);
  }

  function pushUser(text: string) {
    setMessages((m) => [...m, { from: "user", text }]);
  }

  function speak(text: string, langOverride?: string) {
    if (!text) return;
    const synth = window.speechSynthesis;
    if (!synth) return;
    const utter = new SpeechSynthesisUtterance(text);
    const l = langOverride ? (langOverride === "hi" ? "hi-IN" : "en-US") : (lang === "hi" ? "hi-IN" : "en-US");
    utter.lang = l;
    synth.cancel();
    synth.speak(utter);
  }

  function startListening() {
    const rec = recognitionRef.current;
    if (!rec) return alert(t("en", "Speech recognition not supported in this browser.", "इस ब्राउज़र में स्पीच रिकॉग्निशन समर्थित नहीं है।"));
    try {
      rec.lang = lang === "hi" ? "hi-IN" : "en-US";
      rec.start();
      setListening(true);
    } catch (e) {
      console.error(e);
      setListening(false);
    }
  }

  function toggleSkill(skill: string) {
    setSelectedSkills((s) => s.includes(skill) ? s.filter(x => x !== skill) : [...s, skill]);
  }

  function handleUserText(text: string) {
    if (step === 0) return; // language handled by buttons

    if (step === 1) {
      // name
      setName(text);
      pushBot(t(lang || "en", `Nice to meet you ${text}. How old are you?`, `आपसे मिलकर खुशी हुई ${text}। आपकी उम्र क्या है?`));
      setStep(2);
      return;
    }

    if (step === 2) {
      // age
      const numeric = text.match(/\d{1,3}/);
      const parsed = numeric ? numeric[0] : text;
      setAge(parsed);
      pushBot(t(lang || "en", "Thanks — what's your highest qualification? (e.g., 10th pass, ITI, Graduate)", "धन्यवाद — आपकी सबसे उच्च योग्यता क्या है? (जैसे: 10वीं, ITI, स्नातक)"));
      setStep(3);
      return;
    }

    if (step === 3) {
      setQualification(text);
      pushBot(t(lang || "en", "Got it. Now tell me about your skills. You can speak or type, and select from the options below.", "ठीक है। अब अपनी स्किल्स बताइए। आप बोल कर या टाइप कर सकते हैं, और नीचे से चुन भी सकते हैं।"));
      setStep(4);
      return;
    }

    if (step === 4) {
      // treat text as comma separated skills
      const parts = text.split(/,|और|\s/).map(p => p.trim()).filter(Boolean);
      parts.forEach(p => {
        const match = skillOptions.find(opt => opt.toLowerCase().includes(p.toLowerCase()));
        if (match && !selectedSkills.includes(match)) toggleSkill(match);
      });
    }
  }

  function chooseQualification(q: string) {
    setQualification(q);
    pushUser(q);
    pushBot(t(lang || "en", "Got it. Now tell me about your skills. You can speak or type, and select from the options below.", "ठीक है। अब अपनी स्किल्स बताइए। आप बोल कर या टाइप कर सकते हैं, और नीचे से चुन भी सकते हैं।"));
    setStep(4);
  }

  function handleSend() {
    if (!input.trim()) return;
    pushUser(input.trim());
    handleUserText(input.trim());
    setInput("");
  }

  function chooseLanguage(ch: Lang) {
    setLang(ch);
    setStep(1);
    pushUser(ch === "hi" ? "हिन्दी" : "English");
    pushBot(t(ch, "Great — what's your name?", "बहुत बढ़िया — आपका नाम क्या है?"));
  }

  async function finish() {
    const profile = {
      name,
      age,
      qualification,
      skills: selectedSkills
    };
    localStorage.setItem("jobSeekerProfile", JSON.stringify(profile));
    pushBot(t(lang || "en", "Thanks! Finding roles for you now...", "धन्यवाद! अब आपके लिए उपयुक्त रोल ढूंढ रहे हैं..."));
    setTimeout(() => setLocation("/roles"), 1000);
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/95">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="text-xl font-semibold">JobSeeker</div>
        </div>
      </header>

      <main className="h-screen w-full flex items-center justify-center p-2 sm:p-4">
        <div className="w-full max-w-md sm:max-w-4xl h-[72vh] flex items-stretch">
          <div className="w-full h-full rounded-lg border bg-card shadow flex flex-col">
            <div
              ref={messagesRef}
              onWheel={handleWheel}
              onTouchMove={handleTouchMove}
              className={`flex-1 ${isOverflowing ? "overflow-auto" : "overflow-hidden"} p-3 sm:p-6 space-y-3`}
              style={{ minHeight: 140 }}
            >
              {messages.map((m, i) => (
                <div key={i} className={`flex items-start ${m.from === "bot" ? "justify-start" : "justify-end"}`}>
                  <div
                    className={`rounded-lg px-3 py-2 ${
                      m.from === "bot" ? "bg-gray-100 text-gray-900" : "bg-primary text-primary-foreground"
                    } flex items-center gap-2 max-w-[90%] sm:max-w-[65%] break-words`}
                  >
                    <div className="flex-1">
                      {m.textHi ? (
                        <div className="space-y-1">
                          <div className="whitespace-pre-wrap">{m.text}</div>
                          <div className="text-sm text-muted-foreground">{m.textHi}</div>
                        </div>
                      ) : (
                        <div className="whitespace-pre-wrap">{m.text}</div>
                      )}
                    </div>
                    {m.from === "bot" && (
                      <button
                        onClick={() => {
                          if (m.textHi) {
                            if (!lang) {
                              speak(m.text, "en");
                              setTimeout(() => speak(m.textHi!, "hi"), 600);
                            } else {
                              speak(lang === "hi" ? m.textHi! : m.text, lang);
                            }
                          } else {
                            speak(m.text, lang || "en");
                          }
                        }}
                        title={t(lang || "en", "Play audio", "ऑडियो चलाएँ")}
                        className="ml-2 p-1"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {step === 0 && (
              <div className="mt-4 flex gap-3">
                <Button onClick={() => chooseLanguage("en")}>English</Button>
                <Button onClick={() => chooseLanguage("hi")}>हिन्दी</Button>
              </div>
            )}

            {step === 3 && (
              <div className="mt-4">
                <div className="mb-3 text-sm text-muted-foreground">{t(lang || "en", "Choose from common qualifications or type your own:", "सामान्य योग्यताओं में से चुनें या खुद टाइप करें:")}</div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {qualificationOptions.map((q) => (
                    <Button key={q} variant={qualification === q ? "default" : "outline"} onClick={() => chooseQualification(q)}>
                      {q}
                    </Button>
                  ))}
                </div>
                <div className="mt-3">
                  <Input value={qualification} onChange={(e) => setQualification(e.target.value)} placeholder={t(lang || "en", "Or type your qualification...", "या अपनी योग्यता टाइप करें...")} />
                  <div className="mt-2 flex gap-2">
                    <Button onClick={() => { if (qualification.trim()) { pushUser(qualification.trim()); setStep(4); pushBot(t(lang || "en", "Got it. Now tell me about your skills. You can speak or type, and select from the options below.", "ठीक है। अब अपनी स्किल्स बताइए। आप बोल कर या टाइप कर सकते हैं, और नीचे से चुन भी सकते हैं।")); } }}>
                      {t(lang || "en", "Submit Qualification", "योग्यता सबमिट करें")}
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Input shown at the bottom only (docked input kept below) */}

            
            

            {/* Input area docked to bottom - only show after language selected */}
            {step >= 1 && (
            <div className="border-t p-3 bg-background/50">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                <Input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={t(lang || "en", "Type your answer or use the mic...", "अपना उत्तर टाइप करें या माइक्रोफोन का उपयोग करें...")}
                  className="flex-1"
                />
                <div className="flex gap-2">
                  <Button variant="outline" onClick={startListening} title={t(lang || "en", "Record voice", "वॉइस रिकॉर्ड करें")}>
                    <Mic className={`h-5 w-5 ${listening ? "animate-pulse" : ""}`} />
                  </Button>
                  <Button onClick={handleSend}>
                    <Check className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" onClick={() => speak(messages[messages.length - 1]?.text || "")} title={t(lang || "en", "Speak last message", "पिछला संदेश बोलें")}>
                    <Volume2 className="h-5 w-5" />
                  </Button>
                </div>
              </div>

              {step >= 4 && (
                <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {skillOptions.map((skill) => (
                    <Button key={skill} variant={selectedSkills.includes(skill) ? "default" : "outline"} onClick={() => toggleSkill(skill)}>
                      {skill}
                    </Button>
                  ))}
                </div>
              )}

              {step >= 4 && (
                <div className="mt-3 flex flex-col sm:flex-row gap-2">
                  <Button onClick={() => { setStep(3); pushBot(t(lang || "en", "Okay, tell me more about your qualification.", "ठीक है, अपनी योग्यता के बारे में और बताइए।")); }}>Edit Qualification</Button>
                  <Button onClick={finish} disabled={selectedSkills.length === 0}>{t(lang || "en", "Finish", "समाप्त करें")}</Button>
                </div>
              )}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
