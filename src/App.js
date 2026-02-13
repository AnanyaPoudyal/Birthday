import { useEffect, useRef, useState } from "react";
import "./App.css";
import Snowfall from "./components/Snowfall";


export default function App() {
  const [letterOpen, setLetterOpen] = useState(false);
  const [musicOn, setMusicOn] = useState(false);
  const [bouquetVisible, setBouquetVisible] = useState(false);
  const audioRef = useRef(null);

  // Fade-in on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            if (entry.target.id === "bouquet") setBouquetVisible(true);
          }
        });
      },
      { threshold: 0.15 }
    );
    document.querySelectorAll(".fade").forEach((el) => observer.observe(el));
  }, []);

  // Music toggle
  useEffect(() => {
    const handleFirstClick = () => {
      if (audioRef.current) {
        audioRef.current.play().catch(() => { });
      }
      // Remove listener after first click
      window.removeEventListener("click", handleFirstClick);
    };

    window.addEventListener("click", handleFirstClick);

    return () => window.removeEventListener("click", handleFirstClick);
  }, []);

  return (
    <div className="page">
      <Snowfall count={70} />
      <audio ref={audioRef} src="/music.mp3" loop />

      <button
        className="music-toggle"
        onClick={() => {
          if (!audioRef.current) return;
          if (musicOn) audioRef.current.pause();
          else audioRef.current.play();
          setMusicOn(!musicOn);
        }}
      >
        {musicOn ? "Music Off" : "Music On"}
      </button>



      {/* HERO */}
      <section className="hero fade">
        <h1>Happy Birthday Bebu ❤️ </h1>
      </section>

      {/* ENVELOPE + LETTER */}
      <section className="letter-section fade">
        {!letterOpen ? (
          <div className="envelope" onClick={() => setLetterOpen(true)}>
            <div className="flap" />
            <div className="body">Open Letter</div>
          </div>
        ) : (
          <div className="letter">
            <div className="letter-inner">
              <img src="/photo1.jpg" alt="memory" className="inline-photo" />
              <p>My love,</p>
              <p>
                Happy Birthday Bebu ❤️. I wish I could be there to see your smile, hold you close, and steal a few kisses but for now, just know I’m thinking about you nonstop 🥰.
              </p>
              <p>
                You’re handsome, humble, and the most romantic man I know… and even from miles away, you make my heart race. I can’t wait for the next time I get to wrap my arms around you and make you feel how much I love you🫶🏻
              </p>
              <p className="signature">And Happy Valentines Day 💘</p>
            </div>
          </div>
        )}
      </section>

      {/* NAV */}
      <nav className="quiet-nav fade">
        <a href="#memories">YOU</a>
        <span>·</span>
        <a href="#bouquet">BOUQUET</a>
      </nav>

      {/* MEMORIES */}
      <section id="memories" className="memories fade">
        {["/photo1.jpg", "/photo2.jpg", "/photo3.jpg", "/photo4.jpg", "/photo5.jpg", "/photo6.jpg"].map((src, i) => (
          <div
            key={i}
            className="polaroid fade"
            style={{ transform: `rotate(${Math.random() * 6 - 3}deg)` }}
          >
            <img src={src} alt={`memory ${i + 1}`} />
            <p className="caption"> 🫶🏻 </p>
          </div>
        ))}
      </section>

      {/* BOUQUET */}
      <section id="bouquet" className="bouquet fade">
        <h2>A Special Bouquet</h2>
        <img
          src="/flower.png"
          alt="Birthday Bouquet"
          className={`bouquet-photo ${bouquetVisible ? "visible" : ""}`}
        />
      </section>
    </div>
  );
}
