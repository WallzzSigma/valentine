import React, { useEffect, useMemo, useRef, useState } from "react";

/*
  FIX APPLIED
  -----------
  The previous version broke because ParticleBackground.useMemo returned
  a JSX <img /> instead of an array of particle objects. Later, the code
  tried to call .map on it, causing a syntax/runtime failure.

  Now useMemo correctly returns an array of particle configs, which are
  mapped into <img> elements in render.

  Also fixed:
  - Broken CSS keyframes duplication
  - Random rotation per particle
  - Safer particle initialization
*/

const PARTICLE_IMAGES = ["/love.png", "/cake.png"];

function randomImage() {
  return PARTICLE_IMAGES[
    Math.floor(Math.random() * PARTICLE_IMAGES.length)
  ];
}

/* ================= BASIC RUNTIME TESTS =================
   Simple assertions so obvious config mistakes fail early.
   These act as lightweight test cases for development.
*/
function runRuntimeTests() {
  console.assert(Array.isArray(PARTICLE_IMAGES), "Particles must be array");
  console.assert(PARTICLE_IMAGES.length > 0, "Particles cannot be empty");
}
runRuntimeTests();

/* ================= PARTICLE BACKGROUND ================= */
function ParticleBackground() {
  const particles = useMemo(
    () =>
      Array.from({ length: 25 }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        size: 28 + Math.random() * 24,
        duration: 8 + Math.random() * 10,
        delay: Math.random() * 10,
        rotationStart: Math.random() * 360,
        rotationSpin: 360 + Math.random() * 720,
        image: randomImage(),
      })),
    []
  );

  const containerRef = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      if (!containerRef.current) return;

      for (let i = 0; i < 12; i++) {
        const img = document.createElement("img");
        img.src = randomImage();
        img.className = "burst";

        const angle = (i / 12) * Math.PI * 2;
        const dist = 80 + Math.random() * 40;

        img.style.left = e.clientX + "px";
        img.style.top = e.clientY + "px";

        img.animate(
          [
            { transform: "translate(0,0) scale(.6)", opacity: 1 },
            {
              transform: `translate(${Math.cos(angle) * dist}px, ${
                Math.sin(angle) * dist
              }px) scale(1.2)`,
              opacity: 0,
            },
          ],
          { duration: 1000, easing: "ease-out" }
        );

        containerRef.current.appendChild(img);
        setTimeout(() => img.remove(), 1000);
      }
    };

    window.addEventListener("click", handleClick);
    return () => window.removeEventListener("click", handleClick);
  }, []);

  return (
    <>
      <div id="particles">
        {particles.map((p) => (
          <img
            key={p.id}
            src={p.image}
            className="particle"
            style={{
              left: `${p.left}%`,
              width: p.size,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
              ['--rotStart']: `${p.rotationStart}deg`,
              ['--rotEnd']: `${p.rotationStart + p.rotationSpin}deg`,
            }}
            alt="particle"
            draggable={false}
          />
        ))}
      </div>
      <div id="bursts" ref={containerRef} />
    </>
  );
}

/* ================= MAIN APP ================= */
export default function ValentineGiftWebsite() {
  const [showPopup, setShowPopup] = useState(true);
  const [letterOpen, setLetterOpen] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);
  const audioRef = useRef(null);

  const photos = ["/photo1.png", "/photo2.png", "/photo3.png", "/photo4.png", "/photo5.png", "/photo6.png", "/photo7.png", "/photo8.png"];

  useEffect(() => {
    const id = setInterval(() => {
      setSlideIndex((i) => (i + 1) % photos.length);
    }, 4000);

    return () => clearInterval(id);
  }, [photos.length]);

  const startGift = () => {
    setShowPopup(false);
    audioRef.current?.play().catch(() => {});
  };

  return (
    <div className="app-root">
      <style>{`
        * { box-sizing: border-box; margin:0; padding:0; }
        body { margin:0; }
        html, body, #root { width:100%; max-width:100%; }
        #root { max-width:none !important; margin:0 !important; padding:0 !important; }

        .app-root {
          min-height:100vh;
          font-family:'Poppins', sans-serif;
          background: linear-gradient(135deg,#fecdd3,#f9a8d4,#fb7185);
          overflow-x:hidden;
          color:#222;
        }

        h1,h2 { font-family:'Pacifico', cursive; }

        h1 { font-size: clamp(32px, 6vw, 64px); margin-bottom:10px; }
        h2 { font-size: clamp(24px, 4.5vw, 38px); }

        p { font-size:18px; line-height:1.6; }

        footer { margin-top:60px; opacity:.8; font-size:14px; }

        .container {
          position:relative;
          z-index:2;
          text-align:center;
          padding:30px 16px 80px;
          max-width:none;
          margin:auto;
        }

        .container > p { font-size:16px; }
        .container > p { margin-top: 35px; }



        .popup-wrapper {
          position:fixed;
          inset:0;
          background:rgba(0,0,0,0.3);
          backdrop-filter:blur(8px);
          display:flex;
          align-items:center;
          justify-content:center;
          z-index:10;
        }

        .popup {
          background:white;
          padding:30px;
          border-radius:20px;
          max-width:320px;
          text-align:center;
          box-shadow:0 20px 40px rgba(0,0,0,.2);
          animation:popIn .4s ease;
        }

        .popup p { font-size:16px; }

        @keyframes popIn {
          from { transform:scale(.8); opacity:0 }
          to { transform:scale(1); opacity:1 }
        }

        button {
          border:none;
          padding:12px 20px;
          border-radius:14px;
          cursor:pointer;
          font-size:16px;
          background:#fb7185;
          color:white;
          margin-top:12px;
        }

        .slideshow {
          margin:30px auto 0;
          position:relative;
          border-radius:20px;
          overflow:hidden;
          box-shadow:0 10px 30px rgba(0,0,0,.15);
          max-width:1000px; /* prevents images from becoming too large on big screens */
        }

         .slideshow img {
          width:100%;
          height: clamp(260px, 50vh, 520px);
          object-fit:cover;
          display:block;
        }


        .dots {
          position:absolute;
          bottom:10px;
          left:50%;
          transform:translateX(-50%);
          display:flex;
          gap:6px;
        }

        .dot {
          width:10px;
          height:10px;
          border-radius:50%;
          background:rgba(255,255,255,.6);
          cursor:pointer;
        }

        .dot.active { background:white; }

        .letter {
          margin-top:20px;
          background:white;
          padding:20px;
          border-radius:20px;
          box-shadow:0 10px 25px rgba(0,0,0,.15);
          text-align:left;
          line-height:1.6;
        }

        .reasons {
          margin-top:40px;
          display:grid;
          gap:16px;
        }

        @media(min-width:700px){
          .reasons { grid-template-columns: repeat(3,1fr); }
        }

        .reason {
          background:white;
          padding:20px;
          border-radius:20px;
          box-shadow:0 10px 25px rgba(0,0,0,.15);
          transition:.2s;
          font-size:16px;
        }

        .reason:hover { transform:scale(1.05); }

        #particles, #bursts {
          position:fixed;
          inset:0;
          pointer-events:none;
          z-index:1;
          overflow:hidden;
        }

        .particle {
          position:absolute;
          transform:translateY(110vh);
          animation:floatUp linear infinite;
          opacity:.9;
        }

        @keyframes floatUp {
          from {
            transform: translateY(110vh) rotate(var(--rotStart, 0deg));
            opacity: 0;
          }
          10% { opacity: 1 }
          to {
            transform: translateY(-10vh) rotate(var(--rotEnd, 360deg));
            opacity: 0;
          }
        }

        .burst {
          position:fixed;
          width:28px;
        }
      `}</style>

      <link
        href="https://fonts.googleapis.com/css2?family=Pacifico&family=Poppins:wght@300;400;600&display=swap"
        rel="stylesheet"
      />

      <ParticleBackground />

      <audio ref={audioRef} loop src="/love.mp3" />

      {showPopup && (
        <div className="popup-wrapper">
          <div className="popup">
            <h2>Surprise :D</h2>
            <p>
              Even though i already told that im making something for you so it's not a surprise anymore hehe :3
             
            </p>
            <button onClick={startGift}>Open Gift 💝</button>
          </div>
        </div>
      )}

      <div className="container">
        <h1>Happy Valentine's Day ❤️</h1>
        <p>A small website gift, made just for you. I know it's not that good and perfect. But... I hope you like it anyway! :p </p>

        <div className="slideshow">
          <img src={photos[slideIndex]} alt="memory" />

          <div className="dots">
            {photos.map((_, i) => (
              <div
                key={i}
                className={`dot ${i === slideIndex ? "active" : ""}`}
                onClick={() => setSlideIndex(i)}
              />
            ))}
          </div>
        </div>

        <button onClick={() => setLetterOpen((v) => !v)}>
          {letterOpen ? "Hide Letter" : "Click me! :3"}
        </button>

        {letterOpen && (
          <div className="letter">
            <p>Hey Honey,</p>
            <p>
              I made this not so good little website as a reminder that you’re really
              special to me. I know that this relationship is still new, but I just
              wanted to let you know how much I appreciate having you in my life. Even 
              though we haven’t known each other for very long, I feel like we have a
              strong connection and I’m excited to see where this journey takes us.
            </p>
            <p>
              I hope this Valentine’s Day brings you as much joy and happiness as you bring
              to me. You deserve all the love and affection in the world, and I’m grateful
              to be the one to give it to you.              
            </p>
            <p>Happy Valentine’s Day Sweetie💞</p>
            <p>
              <strong>— Your loving partner, Syawal.</strong>
            </p>
          </div>
        )}

        <h2 style={{ marginTop: 40 }}>Reasons Why i luv u so much :D</h2>

        <div className="reasons">
          <div className="reason">You always make my day better.</div>
          <div className="reason">
            You support me even in random things.
          </div>
          <div className="reason">
            You laugh at my jokes (even bad ones).
          </div>
          <div className="reason">
            You were there when i needed you the most.
          </div>
          <div className="reason">
            You’re just an amazing person inside and out.
          </div>
          <div className="reason">
            You make me want to be a better person.
          </div>
          <div className="reason">
            You’re cute and I love you so much :3
          </div>
          <div className="reason">
            You have a heart of gold.
          </div>
          <div className="reason">
            You make my life complete.
          </div>
        </div>

        <footer>Made with love • Just for you</footer>
      </div>
    </div>
  );
}
