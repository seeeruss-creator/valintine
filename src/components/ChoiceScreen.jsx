import { useState } from 'react';
import './ChoiceScreen.css';

function ChoiceScreen({ onChooseInterview, onChooseConcert }) {
  const [hoveredChoice, setHoveredChoice] = useState(null);

  return (
    <div className="choice-screen">
      <div className="choice-content">
        <h1 className="choice-title">Hey mhieema!</h1>
        <p className="choice-subtitle">What would you like to do today?</p>
        
        <div className="choices-container">
          <button 
            className={`choice-card ${hoveredChoice === 'interview' ? 'hovered' : ''}`}
            onClick={onChooseInterview}
            onMouseEnter={() => setHoveredChoice('interview')}
            onMouseLeave={() => setHoveredChoice(null)}
          >
            <div className="choice-icon interview-icon">
              <div className="pixel-clipboard"></div>
            </div>
            <span className="choice-label">Love Interview 💛</span>
            <span className="choice-desc">Important questions for you 😏</span>
          </button>
          
          <button 
            className={`choice-card ${hoveredChoice === 'concert' ? 'hovered' : ''}`}
            onClick={onChooseConcert}
            onMouseEnter={() => setHoveredChoice('concert')}
            onMouseLeave={() => setHoveredChoice(null)}
          >
            <div className="choice-icon concert-icon">
              <div className="pixel-music-note"></div>
            </div>
            <span className="choice-label">Watch a Band</span>
            <span className="choice-desc">Let's enjoy some music together</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default ChoiceScreen;
