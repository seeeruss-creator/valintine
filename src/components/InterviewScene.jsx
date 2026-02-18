import { useState, useEffect, useRef } from 'react';
import './InterviewScene.css';

// Phase 1 Questions - Funny & Flirty
const PHASE1_QUESTIONS = [
  {
    id: 'q1',
    question: "Why should I hire mhieema as my forever person?",
    options: [
      { text: "Because I'm cute", response: "Confirmed. Very hireable 😘", achievement: "Cutest Applicant" },
      { text: "Because I love you duh", response: "Smooth… I see you, baby 💛", achievement: "Smooth Talker" },
      { text: "Because I know all your secrets 😏", response: "Ohoho… someone's spicy today 😏", achievement: "Secret Keeper" }
    ]
  },
  {
    id: 'q2',
    question: "When I'm being kulit… what do you secretly want me to do?",
    options: [
      { text: "Hug me tight", response: "Aww soft baby… I like it 💛", achievement: "Softest Girl Alive" },
      { text: "Kiss me 🙃", response: "Mmm… bold choice 😘", achievement: "Bold Move" },
      { text: "Something naughty 😏", response: "HAHAHA ok… you're dangerous. I approve 😏🔥", achievement: "Danger Zone 🔥" }
    ]
  },
  {
    id: 'q3',
    question: "Remember when we played Roblox for hours? Who got more addicted?",
    type: 'freetext',
    response: "LOL I swear Roblox got nothing on you… can't stop thinking about you either 😭💛",
    achievement: "Roblox Partner in Crime"
  },
  {
    id: 'q4',
    question: "If I act a little naughty… what do you do?",
    options: [
      { text: "Laugh", response: "HAHA you're impossible 😭", achievement: "Laugh Master" },
      { text: "Pretend to scold", response: "Ohoho… you like that huh 😏", achievement: "Fake Strict" },
      { text: "Join me", response: "Exactly what I hoped 💛", achievement: "Tease Master 😏" }
    ]
  }
];

// Phase 2 - Emotional messages (typewriter)
const PHASE2_MESSAGES = [
  "You act nonchalant, mhieema.",
  "But I see the soft girl beneath 🌸",
  "You laugh everything off, but your heart is golden 💛",
  "You're funny, playful, and sometimes dangerous 😏",
  "And somehow… all of this makes me fall harder every day."
];

// Phase 3 - Romantic confessions
const PHASE3_MESSAGES = [
  "mhieema, I didn't make this interview to test you…",
  "I made it because I love you.",
  "Because you're my Roblox partner in crime 😭💛",
  "Because you're soft, funny, shy, nonchalant, spicy… and mine 😏",
  "You're my sunflower in a field of gray 🌻",
  "",
  "I love how you tease me.",
  "I love how you make me laugh.",
  "I love how you make my heart melt… even when you pretend not to care 😘"
];

function InterviewScene({ onComplete }) {
  const [phase, setPhase] = useState('landing'); // landing, questions, response, phase2, phase3, final
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [showResponse, setShowResponse] = useState(false);
  const [currentResponse, setCurrentResponse] = useState('');
  const [achievements, setAchievements] = useState([]);
  const [showAchievement, setShowAchievement] = useState(false);
  const [currentAchievement, setCurrentAchievement] = useState('');
  const [freeTextValue, setFreeTextValue] = useState('');
  const [typewriterText, setTypewriterText] = useState('');
  const [typewriterIndex, setTypewriterIndex] = useState(0);
  const [messageIndex, setMessageIndex] = useState(0);
  const [showHearts, setShowHearts] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const audioRef = useRef(null);

  // Lo-fi music
  const musicUrl = 'https://cdn.pixabay.com/download/audio/2022/10/25/audio_946ae71672.mp3';

  // Typewriter effect for phase 2 & 3
  useEffect(() => {
    if (phase === 'phase2' || phase === 'phase3') {
      const messages = phase === 'phase2' ? PHASE2_MESSAGES : PHASE3_MESSAGES;
      if (messageIndex < messages.length) {
        const currentMsg = messages[messageIndex];
        if (typewriterIndex < currentMsg.length) {
          const timer = setTimeout(() => {
            setTypewriterText(prev => prev + currentMsg[typewriterIndex]);
            setTypewriterIndex(prev => prev + 1);
          }, 50);
          return () => clearTimeout(timer);
        }
      }
    }
  }, [phase, typewriterIndex, messageIndex]);

  const startInterview = () => {
    if (audioRef.current) {
      audioRef.current.volume = 0.3;
      audioRef.current.play().catch(() => {});
    }
    setPhase('questions');
  };

  const handleOptionClick = (option) => {
    setCurrentResponse(option.response);
    setShowResponse(true);
    
    // Show achievement
    if (option.achievement) {
      setCurrentAchievement(option.achievement);
      setAchievements(prev => [...prev, option.achievement]);
      setTimeout(() => setShowAchievement(true), 500);
      setTimeout(() => setShowAchievement(false), 2500);
    }
  };

  const handleFreeTextSubmit = () => {
    const q = PHASE1_QUESTIONS[currentQuestion];
    setCurrentResponse(q.response);
    setShowResponse(true);
    
    if (q.achievement) {
      setCurrentAchievement(q.achievement);
      setAchievements(prev => [...prev, q.achievement]);
      setTimeout(() => setShowAchievement(true), 500);
      setTimeout(() => setShowAchievement(false), 2500);
    }
  };

  const nextQuestion = () => {
    setShowResponse(false);
    setCurrentResponse('');
    setFreeTextValue('');
    
    if (currentQuestion < PHASE1_QUESTIONS.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      // Move to phase 2
      setPhase('phase2');
      setTypewriterText('');
      setTypewriterIndex(0);
      setMessageIndex(0);
    }
  };

  const advanceTypewriter = () => {
    const messages = phase === 'phase2' ? PHASE2_MESSAGES : PHASE3_MESSAGES;
    
    if (messageIndex < messages.length - 1) {
      setMessageIndex(prev => prev + 1);
      setTypewriterText('');
      setTypewriterIndex(0);
    } else if (phase === 'phase2') {
      // Move to phase 3
      setPhase('phase3');
      setTypewriterText('');
      setTypewriterIndex(0);
      setMessageIndex(0);
      setShowHearts(true);
    } else {
      // Move to final question
      setPhase('final');
    }
  };

  const handleFinalAnswer = () => {
    setShowConfetti(true);
    setTimeout(() => {
      onComplete('yes');
    }, 4000);
  };

  // Render based on phase
  const renderContent = () => {
    switch (phase) {
      case 'landing':
        return (
          <div className="interview-landing">
            <div className="interview-card">
              <h1 className="interview-title">Important Interview for mhieema 💛</h1>
              <p className="interview-subtitle">Only one applicant allowed. Must be cute and funny.</p>
              <button className="start-interview-btn" onClick={startInterview}>
                Start the Interview 😌
              </button>
            </div>
          </div>
        );

      case 'questions':
        const q = PHASE1_QUESTIONS[currentQuestion];
        return (
          <div className="interview-questions">
            <div className="question-progress">
              Question {currentQuestion + 1} of {PHASE1_QUESTIONS.length}
            </div>
            
            <div className="question-card">
              <p className="question-text">{q.question}</p>
              
              {!showResponse ? (
                <div className="options-container">
                  {q.type === 'freetext' ? (
                    <div className="freetext-container">
                      <input 
                        type="text"
                        value={freeTextValue}
                        onChange={(e) => setFreeTextValue(e.target.value)}
                        placeholder="Type your answer..."
                        className="freetext-input"
                      />
                      <button 
                        className="submit-btn"
                        onClick={handleFreeTextSubmit}
                        disabled={!freeTextValue.trim()}
                      >
                        Submit 💛
                      </button>
                    </div>
                  ) : (
                    q.options.map((opt, idx) => (
                      <button 
                        key={idx}
                        className="option-btn"
                        onClick={() => handleOptionClick(opt)}
                      >
                        {opt.text}
                      </button>
                    ))
                  )}
                </div>
              ) : (
                <div className="response-container">
                  <p className="response-text">{currentResponse}</p>
                  <button className="next-btn" onClick={nextQuestion}>
                    {currentQuestion < PHASE1_QUESTIONS.length - 1 ? 'Next Question' : 'Continue 💛'}
                  </button>
                </div>
              )}
            </div>

            {/* Roblox avatars for Q3 */}
            {q.id === 'q3' && (
              <div className="roblox-avatars">
                <div className="pixel-avatar boy"></div>
                <div className="pixel-avatar girl"></div>
                <span className="roblox-text">Playing Roblox together 🎮</span>
              </div>
            )}
          </div>
        );

      case 'phase2':
        return (
          <div className="phase2-container" onClick={advanceTypewriter}>
            <div className="emotional-text">
              <p className="typewriter-text">{typewriterText}</p>
              {typewriterIndex >= (PHASE2_MESSAGES[messageIndex]?.length || 0) && (
                <span className="click-continue">Click to continue...</span>
              )}
            </div>
          </div>
        );

      case 'phase3':
        return (
          <div className="phase3-container" onClick={advanceTypewriter}>
            {showHearts && (
              <div className="floating-hearts">
                {[...Array(20)].map((_, i) => (
                  <span key={i} className="float-heart" style={{
                    left: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 3}s`,
                    animationDuration: `${3 + Math.random() * 2}s`
                  }}>💛</span>
                ))}
              </div>
            )}
            <div className="sunflower-glow"></div>
            <div className="confession-text">
              <p className="typewriter-text">{typewriterText}</p>
              {typewriterIndex >= (PHASE3_MESSAGES[messageIndex]?.length || 0) && (
                <span className="click-continue">Click to continue...</span>
              )}
            </div>
          </div>
        );

      case 'final':
        return (
          <div className="final-question-container">
            {showConfetti && (
              <div className="confetti-container">
                {[...Array(50)].map((_, i) => (
                  <span key={i} className="confetti-heart" style={{
                    left: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 2}s`
                  }}>💛</span>
                ))}
              </div>
            )}
            
            {!showConfetti ? (
              <div className="final-card">
                <h2 className="final-question">Will you stay my sunflower forever? 🌻</h2>
                <div className="final-buttons">
                  <button className="final-btn" onClick={handleFinalAnswer}>💛 Always</button>
                  <button className="final-btn" onClick={handleFinalAnswer}>💛 Of course</button>
                </div>
              </div>
            ) : (
              <div className="final-message">
                <h1 className="love-message">I love you so much babyyyy mhieema 💛</h1>
                <p className="milestone">5 months down… forever to go 🌻</p>
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="interview-scene">
      <audio ref={audioRef} loop>
        <source src={musicUrl} type="audio/mpeg" />
      </audio>

      {renderContent()}

      {/* Achievement popup */}
      {showAchievement && (
        <div className="achievement-popup">
          <span className="achievement-icon">🏆</span>
          <div className="achievement-content">
            <span className="achievement-label">Achievement Unlocked!</span>
            <span className="achievement-name">{currentAchievement}</span>
          </div>
        </div>
      )}

      {/* Achievements display */}
      {achievements.length > 0 && phase === 'questions' && (
        <div className="achievements-bar">
          {achievements.map((ach, idx) => (
            <span key={idx} className="mini-achievement">🏆 {ach}</span>
          ))}
        </div>
      )}

      {/* Random flirty comments */}
      {phase === 'questions' && Math.random() > 0.7 && (
        <div className="random-flirt">
          {[
            "If you keep being this cute, I'm in trouble 😏",
            "Are you trying to distract me on purpose? Because it's working 😘",
            "I knew you'd do that, mhieema 💛",
            "You're impossible today, mhieema 😏",
            "This reminds me of our Roblox obsession 😂"
          ][Math.floor(Math.random() * 5)]}
        </div>
      )}
    </div>
  );
}

export default InterviewScene;
