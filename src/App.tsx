import { useState, useEffect, useRef } from "react";

const TENS = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

function getRoundedTen(n: number) {
  return Math.round(n / 10) * 10;
}

function getLowerTen(n: number) {
  return Math.floor(n / 10) * 10;
}

function getUpperTen(n: number) {
  return Math.ceil(n / 10) * 10;
}

function getOnesDigit(n: number) {
  return n % 10;
}

const COLORS = {
  bg: "#FFF8E7",
  track: "#FFE0A3",
  ten: "#FF6B35",
  tenText: "#fff",
  number: "#5B4FCF",
  frog: "#4CAF50",
  bubble: "#fff",
  correct: "#43A047",
  wrong: "#E53935",
  sky: "#E3F0FF",
};

const EMOJIS = ["🐸", "🐰", "🐼", "🦊", "🐨"];
const PRAISES = [
  "Amazing! 🎉", "You got it! ⭐", "Brilliant! 🌟", "Super smart! 🏆", "Woohoo! 🎊"
];

function NumberLine({ number, rounded, animating }: { number: number, rounded: number | null, animating: boolean }) {
  const min = 0;
  const max = 100;
  const lineNumbers = [];
  for (let i = 0; i <= 100; i += 10) lineNumbers.push(i);

  const toPercent = (n: number) => ((n - min) / (max - min)) * 100;

  const lower = getLowerTen(number);
  const upper = getUpperTen(number);
  const distDown = number - lower;
  const distUp = upper - number;

  return (
    <div style={{ position: "relative", width: "100%", padding: "10px 0 30px" }}>
      {/* Track */}
      <div style={{
        position: "relative", height: 18, background: COLORS.track,
        borderRadius: 9, margin: "60px 20px 0", boxShadow: "0 2px 8px #FFE0A388"
      }}>
        {/* Highlight the "closer" zone */}
        {number > 0 && number < 100 && (
          <div style={{
            position: "absolute",
            left: `${toPercent(lower)}%`,
            width: `${toPercent(rounded !== null ? rounded : lower) - toPercent(lower)}%`,
            top: 0, height: "100%",
            background: rounded === lower ? "#FF6B3522" : "#5B4FCF22",
            borderRadius: 9, transition: "all 0.5s"
          }} />
        )}

        {/* Tick marks */}
        {lineNumbers.map(n => (
          <div key={n} style={{
            position: "absolute",
            left: `${toPercent(n)}%`,
            top: -6,
            transform: "translateX(-50%)",
            display: "flex", flexDirection: "column", alignItems: "center"
          }}>
            <div style={{
              width: 4, height: 30, background: COLORS.ten,
              borderRadius: 2, opacity: (n === lower || n === upper) ? 1 : 0.4
            }} />
          </div>
        ))}

        {/* Tens labels */}
        {lineNumbers.map(n => (
          <div key={`label-${n}`} style={{
            position: "absolute",
            left: `${toPercent(n)}%`,
            top: 28,
            transform: "translateX(-50%)",
            fontFamily: "'Fredoka One', cursive",
            fontSize: (n === lower || n === upper) ? 18 : 13,
            color: (n === lower || n === upper) ? COLORS.ten : "#b0a0c0",
            fontWeight: "bold",
            transition: "all 0.3s"
          }}>{n}</div>
        ))}

        {/* Distance arrows */}
        {number > 0 && number < 100 && lower !== upper && (
          <>
            <div style={{
              position: "absolute",
              left: `${toPercent(lower)}%`,
              width: `${toPercent(number) - toPercent(lower)}%`,
              top: -28,
              height: 20,
              borderTop: `2.5px dashed #FF6B35`,
              borderLeft: `2.5px dashed #FF6B35`,
              borderRight: `2.5px dashed #FF6B35`,
              display: "flex", alignItems: "flex-start", justifyContent: "center",
              transition: "all 0.4s"
            }}>
              <span style={{ fontSize: 13, color: "#FF6B35", fontFamily: "'Fredoka One', cursive", marginTop: -18 }}>
                {distDown} step{distDown !== 1 ? "s" : ""}
              </span>
            </div>
            <div style={{
              position: "absolute",
              left: `${toPercent(number)}%`,
              width: `${toPercent(upper) - toPercent(number)}%`,
              top: -28,
              height: 20,
              borderTop: `2.5px dashed #5B4FCF`,
              borderLeft: `2.5px dashed #5B4FCF`,
              borderRight: `2.5px dashed #5B4FCF`,
              display: "flex", alignItems: "flex-start", justifyContent: "center",
              transition: "all 0.4s"
            }}>
              <span style={{ fontSize: 13, color: "#5B4FCF", fontFamily: "'Fredoka One', cursive", marginTop: -18 }}>
                {distUp} step{distUp !== 1 ? "s" : ""}
              </span>
            </div>
          </>
        )}

        {/* The number marker */}
        {number >= 0 && (
          <div style={{
            position: "absolute",
            left: `${toPercent(number)}%`,
            top: -44,
            transform: "translateX(-50%)",
            display: "flex", flexDirection: "column", alignItems: "center",
            transition: animating ? "left 0.7s cubic-bezier(.34,1.56,.64,1)" : "none",
            zIndex: 10
          }}>
            <div style={{
              background: COLORS.number, color: "#fff",
              borderRadius: 12, padding: "4px 10px",
              fontFamily: "'Fredoka One', cursive", fontSize: 20,
              boxShadow: "0 4px 12px #5B4FCF44"
            }}>{number}</div>
            <div style={{ width: 3, height: 50, background: COLORS.number, opacity: 0.5 }} />
          </div>
        )}

        {/* Frog marker showing answer */}
        {rounded !== null && rounded >= 0 && (
          <div style={{
            position: "absolute",
            left: `${toPercent(rounded)}%`,
            top: -56,
            transform: "translateX(-50%)",
            display: "flex", flexDirection: "column", alignItems: "center",
            animation: animating ? "frogBounce 0.6s ease" : "none",
            zIndex: 20
          }}>
            <div style={{ fontSize: 32, filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.2))" }}>🐸</div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes frogBounce {
          0%   { transform: translateX(-50%) translateY(0); }
          30%  { transform: translateX(-50%) translateY(-18px); }
          60%  { transform: translateX(-50%) translateY(-4px); }
          80%  { transform: translateX(-50%) translateY(-10px); }
          100% { transform: translateX(-50%) translateY(0); }
        }
      `}</style>
    </div>
  );
}

export default function RoundingGame() {
  const [mode, setMode] = useState("learn"); // learn | quiz
  const [number, setNumber] = useState(37);
  const [inputVal, setInputVal] = useState("37");
  const [rounded, setRounded] = useState<number | null>(null);
  const [animating, setAnimating] = useState(false);
  const [quizNum, setQuizNum] = useState<number | null>(null);
  const [quizAnswer, setQuizAnswer] = useState<number | null>(null);
  const [quizOptions, setQuizOptions] = useState<number[]>([]);
  const [quizResult, setQuizResult] = useState<string | null>(null); // null | "correct" | "wrong"
  const [score, setScore] = useState(0);
  const [total, setTotal] = useState(0);
  const [praiseMsg, setPraiseMsg] = useState("");
  const [streak, setStreak] = useState(0);

  const generateQuiz = () => {
    const n = Math.floor(Math.random() * 89) + 1; // 1–89, avoid neat tens
    const r = getRoundedTen(n);
    const lower = getLowerTen(n);
    const upper = getUpperTen(n);
    let opts = new Set([r]);
    // Add distractors
    if (lower !== r) opts.add(lower);
    if (upper !== r) opts.add(upper);
    // one more random ten
    while (opts.size < 4) {
      const d = Math.floor(Math.random() * 10) * 10;
      if (d !== r) opts.add(d);
    }
    setQuizNum(n);
    setQuizAnswer(r);
    setQuizOptions([...opts].sort((a, b) => a - b));
    setQuizResult(null);
  };

  useEffect(() => {
    if (mode === "quiz") generateQuiz();
  }, [mode]);

  const handleLearnInput = (val: string) => {
    setInputVal(val);
    const n = parseInt(val);
    if (!isNaN(n) && n >= 0 && n <= 100) {
      setNumber(n);
      setRounded(null);
      setAnimating(false);
    }
  };

  const handleRound = () => {
    const r = getRoundedTen(number);
    setAnimating(true);
    setRounded(r);
    setTimeout(() => setAnimating(false), 800);
  };

  const handleQuizOption = (opt: number) => {
    if (quizResult) return;
    const correct = opt === quizAnswer;
    setQuizResult(correct ? "correct" : "wrong");
    setTotal(t => t + 1);
    if (correct) {
      setScore(s => s + 1);
      setStreak(s => s + 1);
      setPraiseMsg(PRAISES[Math.floor(Math.random() * PRAISES.length)]);
    } else {
      setStreak(0);
      setPraiseMsg("");
    }
    setTimeout(() => generateQuiz(), correct ? 1500 : 2200);
  };

  const ones = getOnesDigit(number);
  const lower = getLowerTen(number);
  const upper = getUpperTen(number);
  const roundedVal = getRoundedTen(number);

  return (
    <div style={{
      minHeight: "100vh",
      background: `linear-gradient(135deg, #E3F0FF 0%, #FFF8E7 60%, #FFE0F0 100%)`,
      fontFamily: "'Nunito', sans-serif",
      display: "flex", flexDirection: "column", alignItems: "center",
      padding: "20px 16px 40px"
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Fredoka+One&family=Nunito:wght@400;700;800&display=swap" rel="stylesheet" />

      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: 20 }}>
        <div style={{ fontSize: 40, marginBottom: 4 }}>🐸</div>
        <h1 style={{
          fontFamily: "'Fredoka One', cursive",
          fontSize: "clamp(28px, 6vw, 42px)",
          color: "#FF6B35", margin: 0,
          textShadow: "2px 3px 0 #FFE0A3"
        }}>Froggy Rounding!</h1>
        <p style={{ color: "#5B4FCF", fontWeight: 700, fontSize: 15, margin: "4px 0 0" }}>
          Help Froggy jump to the nearest 10 🎯
        </p>
      </div>

      {/* Mode Toggle */}
      <div style={{
        display: "flex", gap: 8, marginBottom: 24,
        background: "#fff", borderRadius: 50, padding: 6,
        boxShadow: "0 2px 12px rgba(0,0,0,0.1)"
      }}>
        {["learn", "quiz"].map(m => (
          <button key={m} onClick={() => setMode(m)} style={{
            padding: "8px 24px", borderRadius: 50, border: "none", cursor: "pointer",
            fontFamily: "'Fredoka One', cursive", fontSize: 16,
            background: mode === m ? "#FF6B35" : "transparent",
            color: mode === m ? "#fff" : "#aaa",
            transition: "all 0.2s",
            boxShadow: mode === m ? "0 2px 8px #FF6B3544" : "none"
          }}>{m === "learn" ? "🌱 Learn" : "🎮 Quiz"}</button>
        ))}
      </div>

      {/* LEARN MODE */}
      {mode === "learn" && (
        <div style={{
          background: "#fff", borderRadius: 28, padding: "28px 24px",
          boxShadow: "0 8px 32px rgba(91,79,207,0.12)",
          width: "100%", maxWidth: 600
        }}>
          <div style={{ textAlign: "center", marginBottom: 20 }}>
            <label style={{
              fontFamily: "'Fredoka One', cursive", fontSize: 18, color: "#5B4FCF", display: "block", marginBottom: 10
            }}>Pick a number (1–99):</label>
            <input
              type="range" min={1} max={99} value={number}
              onChange={e => handleLearnInput(e.target.value)}
              style={{ width: "100%", accentColor: "#FF6B35", height: 8, cursor: "pointer" }}
            />
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: "#bbb", marginTop: 2 }}>
              <span>1</span><span>99</span>
            </div>
            <div style={{
              display: "inline-block",
              fontFamily: "'Fredoka One', cursive", fontSize: 56,
              color: "#5B4FCF", lineHeight: 1,
              background: "#F3F0FF", borderRadius: 20, padding: "8px 32px",
              marginTop: 12, boxShadow: "0 4px 16px #5B4FCF22"
            }}>{number}</div>
          </div>

          {/* Hint cards */}
          <div style={{
            display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20
          }}>
            <div style={{
              background: "#FFF0E8", borderRadius: 16, padding: "14px 16px", textAlign: "center",
              border: `2px solid ${roundedVal === lower ? "#FF6B35" : "#FFE0A3"}`
            }}>
              <div style={{ fontFamily: "'Fredoka One', cursive", fontSize: 13, color: "#FF6B35" }}>⬇️ Round DOWN to</div>
              <div style={{ fontFamily: "'Fredoka One', cursive", fontSize: 32, color: "#FF6B35" }}>{lower}</div>
              <div style={{ fontSize: 12, color: "#c0a080" }}>{number - lower} step{number - lower !== 1 ? "s" : ""} away</div>
            </div>
            <div style={{
              background: "#F3F0FF", borderRadius: 16, padding: "14px 16px", textAlign: "center",
              border: `2px solid ${roundedVal === upper ? "#5B4FCF" : "#D4CCFF"}`
            }}>
              <div style={{ fontFamily: "'Fredoka One', cursive", fontSize: 13, color: "#5B4FCF" }}>⬆️ Round UP to</div>
              <div style={{ fontFamily: "'Fredoka One', cursive", fontSize: 32, color: "#5B4FCF" }}>{upper}</div>
              <div style={{ fontSize: 12, color: "#9080c0" }}>{upper - number} step{upper - number !== 1 ? "s" : ""} away</div>
            </div>
          </div>

          {/* The KEY rule */}
          <div style={{
            background: ones < 5
              ? "linear-gradient(90deg, #FFF0E8, #FFE0A3)"
              : "linear-gradient(90deg, #F3F0FF, #D4CCFF)",
            borderRadius: 16, padding: "14px 18px", marginBottom: 20,
            border: `2px solid ${ones < 5 ? "#FF6B35" : "#5B4FCF"}`,
            display: "flex", alignItems: "center", gap: 12
          }}>
            <div style={{ fontSize: 28 }}>{ones < 5 ? "⬇️" : ones >= 5 ? "⬆️" : "⬇️"}</div>
            <div>
              <div style={{ fontFamily: "'Fredoka One', cursive", fontSize: 15, color: ones < 5 ? "#FF6B35" : "#5B4FCF" }}>
                The ones digit is <strong>{ones}</strong>
              </div>
              <div style={{ fontSize: 13, color: "#666", marginTop: 2 }}>
                {ones < 5
                  ? `${ones} is less than 5 → Round DOWN to ${lower}`
                  : ones === 5
                  ? `5 is exactly 5 → Round UP to ${upper}`
                  : `${ones} is more than 5 → Round UP to ${upper}`}
              </div>
            </div>
          </div>

          <button onClick={handleRound} style={{
            width: "100%", padding: "14px",
            background: "linear-gradient(90deg, #FF6B35, #FF8C60)",
            border: "none", borderRadius: 18, cursor: "pointer",
            fontFamily: "'Fredoka One', cursive", fontSize: 20, color: "#fff",
            boxShadow: "0 4px 16px #FF6B3555",
            transition: "transform 0.1s",
          }}
            onMouseDown={e => (e.target as HTMLButtonElement).style.transform = "scale(0.97)"}
            onMouseUp={e => (e.target as HTMLButtonElement).style.transform = "scale(1)"}
          >
            🐸 Watch Froggy Jump!
          </button>

          {/* Number line */}
          <NumberLine number={number} rounded={rounded} animating={animating} />

          {rounded !== null && (
            <div style={{
              textAlign: "center", marginTop: 12,
              fontFamily: "'Fredoka One', cursive",
              fontSize: 22, color: "#43A047",
              animation: "popIn 0.4s ease"
            }}>
              {number} rounded to the nearest 10 is <span style={{ color: "#FF6B35", fontSize: 28 }}>{rounded}</span>! 🎉
            </div>
          )}
          <style>{`@keyframes popIn { 0%{transform:scale(0.7);opacity:0} 100%{transform:scale(1);opacity:1} }`}</style>
        </div>
      )}

      {/* QUIZ MODE */}
      {mode === "quiz" && quizNum !== null && (
        <div style={{
          background: "#fff", borderRadius: 28, padding: "28px 24px",
          boxShadow: "0 8px 32px rgba(91,79,207,0.12)",
          width: "100%", maxWidth: 500, textAlign: "center"
        }}>
          {/* Score */}
          <div style={{
            display: "flex", justifyContent: "space-between", marginBottom: 20,
            background: "#F8F6FF", borderRadius: 14, padding: "10px 18px"
          }}>
            <span style={{ fontFamily: "'Fredoka One', cursive", color: "#43A047", fontSize: 16 }}>
              ✅ {score} / {total}
            </span>
            {streak >= 2 && (
              <span style={{ fontFamily: "'Fredoka One', cursive", color: "#FF6B35", fontSize: 16 }}>
                🔥 {streak} streak!
              </span>
            )}
          </div>

          <p style={{ fontFamily: "'Fredoka One', cursive", fontSize: 18, color: "#5B4FCF", margin: "0 0 8px" }}>
            Round to the nearest 10:
          </p>
          <div style={{
            fontFamily: "'Fredoka One', cursive", fontSize: 72,
            color: "#FF6B35", lineHeight: 1,
            background: "#FFF0E8", borderRadius: 24, display: "inline-block",
            padding: "12px 40px", marginBottom: 28,
            boxShadow: "0 4px 20px #FF6B3522"
          }}>{quizNum}</div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
            {quizOptions.map(opt => {
              let bg = "#F3F0FF", border = "2px solid #D4CCFF", color = "#5B4FCF";
              if (quizResult) {
                if (opt === quizAnswer) { bg = "#E8F5E9"; border = "2px solid #43A047"; color = "#43A047"; }
                else if (opt !== quizAnswer && quizResult === "wrong") { bg = "#FFEBEE"; border = "2px solid #E53935"; color = "#E53935"; }
              }
              return (
                <button key={opt} onClick={() => handleQuizOption(opt)} style={{
                  padding: "18px 8px", borderRadius: 18, border, background: bg,
                  fontFamily: "'Fredoka One', cursive", fontSize: 32, color, cursor: "pointer",
                  transition: "all 0.2s",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.06)"
                }}>
                  {opt}
                </button>
              );
            })}
          </div>

          {quizResult === "correct" && (
            <div style={{
              fontFamily: "'Fredoka One', cursive", fontSize: 24, color: "#43A047",
              animation: "popIn 0.3s ease"
            }}>{praiseMsg}</div>
          )}
          {quizResult === "wrong" && (
            <div style={{
              fontFamily: "'Fredoka One', cursive", fontSize: 18, color: "#E53935",
              animation: "popIn 0.3s ease"
            }}>
              Not quite! {quizNum} rounds to <span style={{ color: "#FF6B35" }}>{quizAnswer}</span> 💪
            </div>
          )}
        </div>
      )}
    </div>
  );
}
