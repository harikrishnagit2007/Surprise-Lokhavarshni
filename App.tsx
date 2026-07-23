import { useState, useEffect, useRef } from 'react';
import confetti from 'canvas-confetti';

const SECRET_CODE = "1234";

const memoryData = [
    { img: "https://cdn.phototourl.com/member/2026-07-23-7de4c795-61b3-4e82-b6e7-db99112f132c.jpg", text: "Every smile of yours is a memory I'll always treasure." },
    { img: "https://cdn.phototourl.com/member/2026-07-23-686df0af-6a0d-41db-8d86-8efe273ec904.jpg", text: "Some moments stay in the heart forever." },
    { img: "https://cdn.phototourl.com/member/2026-07-23-bd1d16f0-f30f-48c3-8be3-c289bd55db1d.jpg", text: "You make every ordinary day feel special." },
    { img: "https://cdn.phototourl.com/member/2026-07-23-133360a6-36b1-4d99-8959-9e07a6613c2c.jpg", text: "Your happiness means more than words can say." },
    { img: "https://cdn.phototourl.com/member/2026-07-23-fb9bed3d-359b-4f72-b468-52c7586d4b4a.jpg", text: "The best memories are the ones we create together." },
    { img: "https://cdn.phototourl.com/member/2026-07-23-cfdd9971-857b-4d83-a23e-47d023b3660c.jpg", text: "No matter where life takes us, you'll always be precious." },
    { img: "https://cdn.phototourl.com/member/2026-07-23-d84a163a-f857-4b0c-b5fb-021c6d60583d.jpg", text: "Every picture tells a beautiful story of you." },
    { img: "https://cdn.phototourl.com/member/2026-07-23-fe56f396-37d6-497d-ae1f-20fc3d8da6bf.jpg", text: "Happy Birthday! May your smile shine forever." }
];

const balloonEmojis = ['🎈', '💎', '🎨', '🧩', '🔮', '🧿', '✨', '🎈'];

export default function App() {
  const [screen, setScreen] = useState<string>('screen-pin');
  const [currentInput, setCurrentInput] = useState<string>('');

  // Verification checkboxes
  const [chk1, setChk1] = useState<boolean>(false);
  const [chk2, setChk2] = useState<boolean>(false);
  const [chk3, setChk3] = useState<boolean>(false);
  const [chk4, setChk4] = useState<boolean>(false);

  // Meter progress
  const [progress, setProgress] = useState<number>(0);
  const [meterStatus, setMeterStatus] = useState<string>('Scanning... 🔎');
  const [meterCompleted, setMeterCompleted] = useState<boolean>(false);

  // Balloons state
  const [poppedBalloons, setPoppedBalloons] = useState<boolean[]>(new Array(8).fill(false));
  const [selectedMemory, setSelectedMemory] = useState<{ img: string; text: string } | null>(null);

  // Letter state
  const [isLetterOpen, setIsLetterOpen] = useState<boolean>(false);

  // Video State & Ref
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState<boolean>(false);
  const [showPlayOverlay, setShowPlayOverlay] = useState<boolean>(false);
  const [videoError, setVideoError] = useState<boolean>(false);

  // Background Audio State & Ref
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isMusicPlaying, setIsMusicPlaying] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);

  const handlePlayVideo = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play()
        .then(() => {
          setIsVideoPlaying(true);
          setShowPlayOverlay(false);
          setVideoError(false);
        })
        .catch((err) => {
          console.log("Play failed:", err);
          setVideoError(true);
        });
    }
  };

  // Background Music Setup & Browser Autoplay Unlock
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = 0.35;

    const tryPlayAudio = () => {
      if (audio.paused) {
        audio.play()
          .then(() => {
            setIsMusicPlaying(true);
            removeGestureListeners();
          })
          .catch((err) => {
            console.log("Audio waiting for first interaction:", err);
            setIsMusicPlaying(false);
          });
      }
    };

    const handleGesture = () => {
      if (audio && audio.paused) {
        audio.play()
          .then(() => {
            setIsMusicPlaying(true);
            removeGestureListeners();
          })
          .catch((err) => console.log("Gesture play attempt:", err));
      }
    };

    const gestureEvents = ['click', 'touchstart', 'touchend', 'pointerdown', 'pointerup', 'keydown'];

    const addGestureListeners = () => {
      gestureEvents.forEach((evt) => {
        window.addEventListener(evt, handleGesture, { passive: true });
      });
    };

    const removeGestureListeners = () => {
      gestureEvents.forEach((evt) => {
        window.removeEventListener(evt, handleGesture);
      });
    };

    tryPlayAudio();
    addGestureListeners();

    return () => {
      removeGestureListeners();
    };
  }, []);

  // Duck audio volume when drama video is playing
  useEffect(() => {
    if (audioRef.current) {
      if (screen === 'screen-surprise1' && isVideoPlaying) {
        audioRef.current.volume = 0.08;
      } else {
        audioRef.current.volume = 0.35;
      }
    }
  }, [screen, isVideoPlaying]);

  const toggleMusicPlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isMusicPlaying) {
      audio.pause();
      setIsMusicPlaying(false);
    } else {
      audio.play()
        .then(() => setIsMusicPlaying(true))
        .catch((e) => console.log("Music play blocked:", e));
    }
  };

  const toggleMusicMute = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  useEffect(() => {
    if (screen === 'screen-surprise1' && videoRef.current) {
      setVideoError(false);
      videoRef.current.currentTime = 0;
      const promise = videoRef.current.play();
      if (promise !== undefined) {
        promise
          .then(() => {
            setIsVideoPlaying(true);
            setShowPlayOverlay(false);
          })
          .catch((err) => {
            console.log("Autoplay prevented:", err);
            setShowPlayOverlay(true);
            setIsVideoPlaying(false);
          });
      }
    } else if (videoRef.current) {
      videoRef.current.pause();
    }

    if (screen === 'screen-loop') {
      // Primary confetti explosion
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });

      // Secondary Fireworks Effect Loop
      const duration = 4.5 * 1000;
      const animationEnd = Date.now() + duration;
      const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 999 };

      const interval: any = setInterval(() => {
        const timeLeft = animationEnd - Date.now();
        if (timeLeft <= 0) {
          return clearInterval(interval);
        }
        const particleCount = 40 * (timeLeft / duration);
        // Fireworks bursts from left & right sides
        confetti({
          ...defaults,
          particleCount,
          origin: { x: Math.random() * 0.3 + 0.1, y: Math.random() * 0.3 + 0.2 }
        });
        confetti({
          ...defaults,
          particleCount,
          origin: { x: Math.random() * 0.3 + 0.6, y: Math.random() * 0.3 + 0.2 }
        });
      }, 350);

      return () => clearInterval(interval);
    }
  }, [screen]);

  // Bond Meter interval effect when screen-meter becomes active
  useEffect(() => {
    if (screen === 'screen-meter') {
      setProgress(0);
      setMeterStatus('Scanning... 🔎');
      setMeterCompleted(false);

      const interval = setInterval(() => {
        setProgress((prev) => {
          const next = prev + 2;
          if (next === 20) setMeterStatus('Scanning dramatic data... 📊');
          if (next === 50) setMeterStatus('Calculating overthinking records... 🧠💤');
          if (next === 80) setMeterStatus('Alert: High levels of craziness found! 🚨🤣');
          if (next >= 100) {
            clearInterval(interval);
            setMeterStatus('Match Found: Absolute Perfect Best Friend 💜🧿');
            setMeterCompleted(true);
            return 100;
          }
          return next;
        });
      }, 60);

      return () => clearInterval(interval);
    }
  }, [screen]);

  // Screen transition helper
  const showScreen = (screenId: string) => {
    setScreen(screenId);
  };

  // Pin logic
  const pressKey = (num: string) => {
    if (currentInput.length < SECRET_CODE.length) {
      setCurrentInput((prev) => prev + num);
    }
  };

  const clearPin = () => {
    setCurrentInput('');
  };

  const checkPin = () => {
    if (currentInput === SECRET_CODE) {
      showScreen('screen-verification');
    } else {
      alert("Oops! Incorrect Brain Code 🧠 Lokhavarshni, rethink!");
      clearPin();
    }
  };

  // Display string for PIN
  const pinDisplayStr = currentInput.split('').map(() => '• ').join('');

  // Verification logic
  const verifyDumbness = () => {
    if (chk1 && chk2 && chk3 && chk4) {
      showScreen('screen-meter');
    } else {
      alert("Hey! You must check ALL boxes. Don't lie, we know the truth! 😂");
    }
  };

  // Balloon popping logic
  const popBalloon = (index: number) => {
    const updated = [...poppedBalloons];
    updated[index] = true;
    setPoppedBalloons(updated);
    setSelectedMemory(memoryData[index]);
  };

  const closeModal = () => {
    setSelectedMemory(null);
  };

  // Letter controls
  const openLetter = () => {
    setIsLetterOpen(true);
  };

  const resetLetter = () => {
    setIsLetterOpen(false);
    showScreen('screen-gifts');
  };

  const showLoopScreen = () => {
    showScreen('screen-loop');
  };

  const restartApp = () => {
    setCurrentInput('');
    setChk1(false);
    setChk2(false);
    setChk3(false);
    setChk4(false);
    setIsLetterOpen(false);
    setPoppedBalloons(new Array(8).fill(false));
    setSelectedMemory(null);
    showScreen('screen-pin');
  };

  return (
    <>
      {/* SCREEN 1: PIN LOCK */}
      <div id="screen-pin" className={`screen ${screen === 'screen-pin' ? 'active' : ''}`}>
        <div className="pin-container">
          <h2>Proof You Have A Brain, Lokhavarshni? 🧠</h2>
          <p>Enter the Secret Code!</p>
          <div className="pin-display" id="pin-display">
            {pinDisplayStr || ' '}
          </div>

          <div className="pin-grid">
            <button onClick={() => pressKey('1')}><span>🐷</span>1</button>
            <button onClick={() => pressKey('2')}><span>🦊</span>2</button>
            <button onClick={() => pressKey('3')}><span>🐼</span>3</button>
            <button onClick={() => pressKey('4')}><span>🐨</span>4</button>
            <button onClick={() => pressKey('5')}><span>👽</span>5</button>
            <button onClick={() => pressKey('6')}><span>🐯</span>6</button>
            <button onClick={() => pressKey('7')}><span>🦁</span>7</button>
            <button onClick={() => pressKey('8')}><span>🐶</span>8</button>
            <button onClick={() => pressKey('9')}><span>🐱</span>9</button>
            <button style={{ gridColumn: 2 }} onClick={() => pressKey('0')}><span>🐵</span>0</button>
          </div>

          <button className="btn-clear" onClick={clearPin}>❌ CLEAR</button>
          <button className="btn-action" onClick={checkPin}>OPEN SURPRISE! 🎁</button>
        </div>
      </div>

      {/* SCREEN 2: VERIFICATION */}
      <div id="screen-verification" className={`screen ${screen === 'screen-verification' ? 'active' : ''}`}>
        <div className="pin-container">
          <h2>Welcome Verification ✨</h2>
          <p>Please check all statements to unlock your birthday magic:</p>
          <div className="verification-grid">
            <div
              className={`check-card ${chk1 ? 'checked' : ''}`}
              onClick={() => setChk1(!chk1)}
            >
              <span className="check-card-text">Yay! You're in! 🎉</span>
              <div className="checkbox-custom">
                <span className="checkmark-icon">✓</span>
              </div>
            </div>
            <div
              className={`check-card ${chk2 ? 'checked' : ''}`}
              onClick={() => setChk2(!chk2)}
            >
              <span className="check-card-text">Birthday magic is loading... ✨</span>
              <div className="checkbox-custom">
                <span className="checkmark-icon">✓</span>
              </div>
            </div>
            <div
              className={`check-card ${chk3 ? 'checked' : ''}`}
              onClick={() => setChk3(!chk3)}
            >
              <span className="check-card-text">Almost there... 😊</span>
              <div className="checkbox-custom">
                <span className="checkmark-icon">✓</span>
              </div>
            </div>
            <div
              className={`check-card ${chk4 ? 'checked' : ''}`}
              onClick={() => setChk4(!chk4)}
            >
              <span className="check-card-text">Get ready for a beautiful surprise! ❤️</span>
              <div className="checkbox-custom">
                <span className="checkmark-icon">✓</span>
              </div>
            </div>
          </div>
          <button className="btn-action" onClick={verifyDumbness}>Next Step ➡️</button>
        </div>
      </div>

      {/* SCREEN 3: BOND METER */}
      <div id="screen-meter" className={`screen ${screen === 'screen-meter' ? 'active' : ''}`}>
        <div className="pin-container">
          <h2>Calculating Lokhavarshni's Bond Meter 🧪</h2>
          <p>Testing your tolerance level...</p>
          <div className="progress-bar-container">
            <div id="progress-fill" className="progress-fill" style={{ width: `${progress}%` }}>
              {progress}%
            </div>
          </div>
          <h3 id="meter-status" style={{ marginTop: '15px', color: 'var(--accent-color)' }}>{meterStatus}</h3>
          <button
            id="btn-continue-meter"
            className={`btn-action ${!meterCompleted ? 'hidden' : ''}`}
            onClick={() => showScreen('screen-gifts')}
          >
            Proceed to Gifts safely 🏃‍♀️
          </button>
        </div>
      </div>

      {/* SCREEN 4: GIFTS SELECTION */}
      <div id="screen-gifts" className={`screen ${screen === 'screen-gifts' ? 'active' : ''}`}>
        <h2>Pick your box wisely, Lokhavarshni! 🤔</h2>
        <p style={{ marginBottom: '20px' }}>Every box has a different vibe.</p>
        <div className="gifts-container">
          <div className="gift-box" onClick={() => showScreen('screen-surprise1')}>
            <div className="gift-icon">🎁</div>
            <p>The Drama</p>
          </div>
          <div className="gift-box" onClick={() => showScreen('screen-surprise2')}>
            <div className="gift-icon">🎈</div>
            <p>The Memories</p>
          </div>
          <div className="gift-box" onClick={() => showScreen('screen-surprise3')}>
            <div className="gift-icon">💌</div>
            <p>The Truth</p>
          </div>
        </div>
      </div>

      {/* SCREEN 5: SURPRISE 1 (DRAMA) */}
      <div id="screen-surprise1" className={`screen ${screen === 'screen-surprise1' ? 'active' : ''}`}>
        <div className="surprise-card" style={{ width: '100%', maxWidth: '440px', margin: '0 auto' }}>
          <div className="video-wrapper">
            <video
              ref={videoRef}
              src="https://www.image2url.com/r2/default/videos/1784742580326-2ca1625a-0273-4e54-ae79-762ca9266f80.mp4"
              controls
              autoPlay
              playsInline
              preload="auto"
              className="video-element"
              onPlay={() => {
                setIsVideoPlaying(true);
                setShowPlayOverlay(false);
                setVideoError(false);
              }}
              onPause={() => setIsVideoPlaying(false)}
              onError={() => {
                console.log("Video failed to load or play");
                setVideoError(true);
                setShowPlayOverlay(true);
              }}
            />
            {showPlayOverlay && !isVideoPlaying && (
              <div className="video-overlay-play" onClick={handlePlayVideo}>
                <div className="play-circle-btn">▶</div>
                <p style={{ color: 'white', marginTop: '10px', fontSize: '13px', fontWeight: '600' }}>
                  Tap to Play Video 🎬
                </p>
              </div>
            )}
          </div>
          {videoError && (
            <div style={{ marginBottom: '15px' }}>
              <p style={{ color: '#e11d48', fontSize: '13px', marginBottom: '8px' }}>
                Video paused or blocked by browser settings.
              </p>
              <button
                className="btn-action"
                style={{ width: 'auto', padding: '8px 16px', fontSize: '13px', margin: 0 }}
                onClick={handlePlayVideo}
              >
                ▶ Play Video
              </button>
            </div>
          )}
          <div className="cake-animation">🎂✨🎈🎉</div>
          <h1>HAPPY BIRTHDAY, LOKHAVARSHNI!!!</h1>
          <p className="wishes-text">May your drama levels stay high, but your stress levels stay low this year! 😂💜</p>
          <button className="btn-back" onClick={() => showScreen('screen-gifts')}>← Back to Boxes</button>
        </div>
      </div>

      {/* SCREEN 6: SURPRISE 2 (MEMORIES / BALLOONS) */}
      <div id="screen-surprise2" className={`screen ${screen === 'screen-surprise2' ? 'active' : ''}`}>
        <h2>Pop the Balloons to fix your mood! 🎈</h2>
        <p>Warning: Popping may trigger emotional damage.</p>
        <div className="balloon-grid" id="balloon-grid">
          {memoryData.map((_, index) => {
            const isPopped = poppedBalloons[index];
            const emoji = balloonEmojis[index % balloonEmojis.length];
            return (
              <div
                key={index}
                className={`balloon ${isPopped ? 'popped' : ''}`}
                onClick={() => !isPopped && popBalloon(index)}
              >
                {emoji}
              </div>
            );
          })}
        </div>
        <button className="btn-back" onClick={() => showScreen('screen-gifts')}>← Back to Boxes</button>

        {/* IMAGE MODAL */}
        <div id="image-modal" className={`modal ${selectedMemory ? 'active' : ''}`}>
          {selectedMemory && (
            <div className="modal-content">
              <span className="close-modal" onClick={closeModal}>&times;</span>
              <img id="modal-img" src={selectedMemory.img} alt="Memory" />
              <p id="modal-caption">{selectedMemory.text}</p>
            </div>
          )}
        </div>
      </div>

      {/* SCREEN 7: SURPRISE 3 (THE TRUTH / LETTER) */}
      <div id="screen-surprise3" className={`screen ${screen === 'screen-surprise3' ? 'active' : ''}`}>
        {!isLetterOpen ? (
          <div id="envelope-wrapper" className="envelope-container">
            <div className="polaroid-preview">
              <img src="https://cdn.phototourl.com/member/2026-07-23-7de4c795-61b3-4e82-b6e7-db99112f132c.jpg" alt="Preview" />
            </div>
            <div className="envelope" onClick={openLetter}>
              <div className="heart-seal">❤️</div>
              <p>Touch to open your heartfelt birthday letter, Lokhavarshni!</p>
            </div>
            <button className="btn-back" onClick={() => showScreen('screen-gifts')}>← Back to Boxes</button>
          </div>
        ) : (
          <div id="letter-content" className="letter-container">
            <div className="notepad">
              <div className="notepad-header">
                <img className="letter-img" src="https://cdn.phototourl.com/member/2026-07-23-7de4c795-61b3-4e82-b6e7-db99112f132c.jpg" alt="Lokhavarshni" />
              </div>
              <div className="notepad-body">
                <h3>Happiest Born Day, Lokhavarshni! 💜</h3>
                <p>Happy Birthday to one of the most wonderfully pure-hearted, genuinely caring, and beautifully special souls in my life! 🌸✨</p>
                <p>You bring so much light, comfort, and happiness into the world around you. No matter how much time passes, how busy life gets, or how far apart we might be, your place in my heart will always remain sacred and irreplaceable. ❤️</p>
                <p>Thank you for being your true, caring, and authentic self always. May this new year bring you abundant peace, pure joy, endless laughter, and all the love you so deeply deserve. Keep shining brightly, stay happy, and never lose your gentle spark 👑💜✨</p>
                <p><strong>To my precious friend 🌙</strong><br />You are a constant blessing and a treasure forever. <i>Kanamma</i> 💜... A beautiful soul and a true friend for life 🧿</p>
                <p style={{ textAlign: 'right', fontStyle: 'italic' }}>With all my heart & warm wishes! 💜✨!!</p>
              </div>
            </div>
            <div className="letter-buttons">
              <button className="btn-action" onClick={showLoopScreen}>SKIP</button>
              <button className="btn-back" onClick={resetLetter}>← Back</button>
            </div>
          </div>
        )}
      </div>

      {/* SCREEN 8: LOOP SCREEN */}
      <div id="screen-loop" className={`screen ${screen === 'screen-loop' ? 'active' : ''}`}>
        <div className="loop-container">
          <div className="box-animation">🎁✨🎈🎉</div>
          <h2>You cannot escape my wishes, Lokhavarshni! 💜</h2>
          <button className="btn-action" onClick={restartApp}>Enter Love Loop again 🔁</button>
        </div>
      </div>

      {/* BACKGROUND AUDIO PLAYER */}
      <audio
        ref={audioRef}
        src="/happy_birthday_revolver_rita.mp3"
        loop
        preload="auto"
        onPlay={() => setIsMusicPlaying(true)}
        onPause={() => setIsMusicPlaying(false)}
        onEnded={() => {
          if (audioRef.current) {
            audioRef.current.currentTime = 0;
            audioRef.current.play().catch(() => {});
          }
        }}
      >
        <source src="/happy_birthday_revolver_rita.mp3" type="audio/mpeg" />
      </audio>

      {/* FLOATING MUSIC CONTROLLER */}
      <div className="music-control-widget">
        {isMusicPlaying && !isMuted && (
          <div className="music-wave-bars">
            <div className="music-wave-bar"></div>
            <div className="music-wave-bar"></div>
            <div className="music-wave-bar"></div>
          </div>
        )}
        <button
          className="music-btn"
          onClick={toggleMusicPlay}
          title={isMusicPlaying ? "Pause Happy Birthday (Revolver Rita)" : "Play Happy Birthday (Revolver Rita)"}
        >
          {isMusicPlaying ? '⏸️ Happy Birthday' : '▶️ Happy Birthday'}
        </button>
        <button
          className="music-btn"
          onClick={toggleMusicMute}
          title={isMuted ? "Unmute Music" : "Mute Music"}
          style={{ fontSize: '14px', padding: '4px 6px' }}
        >
          {isMuted ? '🔇' : '🔊'}
        </button>
      </div>

      {/* FLOATING HEARTS BACKGROUND */}
      <div className="floating-hearts-bg">
        {[
          { id: 1, emoji: '💜', left: '5%', size: '18px', duration: '9s', delay: '0s' },
          { id: 2, emoji: '💖', left: '15%', size: '22px', duration: '11s', delay: '2s' },
          { id: 3, emoji: '✨', left: '25%', size: '16px', duration: '8s', delay: '4s' },
          { id: 4, emoji: '❤️', left: '38%', size: '20px', duration: '12s', delay: '1s' },
          { id: 5, emoji: '💕', left: '48%', size: '24px', duration: '10s', delay: '5s' },
          { id: 6, emoji: '🌸', left: '58%', size: '18px', duration: '9s', delay: '3s' },
          { id: 7, emoji: '💜', left: '68%', size: '22px', duration: '13s', delay: '0s' },
          { id: 8, emoji: '✨', left: '78%', size: '16px', duration: '8.5s', delay: '2.5s' },
          { id: 9, emoji: '💖', left: '88%', size: '20px', duration: '10.5s', delay: '4.5s' },
          { id: 10, emoji: '❤️', left: '95%', size: '18px', duration: '11.5s', delay: '1.5s' },
          { id: 11, emoji: '💕', left: '10%', size: '20px', duration: '12.5s', delay: '6s' },
          { id: 12, emoji: '🌸', left: '82%', size: '18px', duration: '9.5s', delay: '5.5s' },
        ].map((h) => (
          <span
            key={h.id}
            className="bg-heart"
            style={{
              left: h.left,
              fontSize: h.size,
              animationDuration: h.duration,
              animationDelay: h.delay,
            }}
          >
            {h.emoji}
          </span>
        ))}
      </div>
    </>
  );
}

