import { useState, useEffect, useRef } from 'react'
import EmojiRain from './EmojiRain'
import PhotoCarousel from './PhotoCarousel'
import kamera from './assets/icon/kamera.png'
import calender from './assets/img/birthday!.png'
import SimpleParallax from 'simple-parallax-js'
import frame from "./assets/img/frame.png"
import { Spotify } from 'react-spotify-embed'
import kertas2 from './assets/icon/kertas2.png'
import kertas from './assets/icon/kertas.png'
import music from './assets/music/music2.mp3'
import MarqueeRow from "./MarqueeRow";
import pic1 from "./assets/img/pic1.jpeg";
import pic2 from "./assets/img/pic2.jpeg";
import pic3 from "./assets/img/pic3.jpeg";
import pic4 from "./assets/img/pic4.jpeg";
import pic5 from "./assets/img/pic5.jpeg";
function App() {
  const [candleModal, setCandleModal] = useState(true)
  const [flameOn, setFlameOn] = useState(true)
  const [open, setOpen] = useState(false);

  const audioRef = useRef(new Audio(music));
  const [playing, setPlaying] = useState(false);
  const images = [pic1, pic2, pic3, pic4];



  const blowCandle = () => {
    setFlameOn(false)
    setPlaying(true)
    setTimeout(() => setCandleModal(false), 600)
  }
  useEffect(() => {
    if (!playing) return;

    const audio = audioRef.current;
    audio.loop = true;
    audio.volume = 0.6;
    audio.play();

    return () => {
      audio.pause();
    };
  }, [playing]);

  // Parallax manual
  useEffect(() => {
    const handleScroll = () => {
      document.documentElement.style.setProperty(
        '--scrollY',
        `${window.scrollY * 2}px`
      )
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className='overflow-hidden'>
      {/* Emoji muncul setelah lilin padam */}
      {!candleModal && (
        <>
          <EmojiRain emoji="🎉" count={5} />
          <EmojiRain emoji="🌸" count={5} />
          <EmojiRain emoji="🎀" count={5} />
        </>
      )}

      {/* Section 1 - Parallax */}
      <section className="section-1">

      </section>

      {/* Section 2 */}
      <section className='section-4'>
        <div className="bg-white m-3 max-w-md rounded-lg">

          <img src={calender} alt="" />

        </div>
      </section>
      <section className="section-2">
        <PhotoCarousel />

      </section>
      <section className="section-3">
        <div className="birthday-box">
          <div className="line"></div>

          <div className="text">
            <h2>Happy Birthday </h2>

            {!open && (
              <button
                className="open-btn"
                onClick={() => setOpen(true)}
              >
                💌 Buka Pesan
              </button>
            )}

            <div className={`message ${open ? "show" : ""}`}>
              <p>
                it'you special dayy, wish u all the bestt friend, panjang umur, a wish from u on ur birth day, whatever u ask may u receive, what u seek may u find, whatever u wish may it be fullfilled on ur birthday. makasih kin udah kasih saran atau nasehat nasehat selama ini yang bantu aku juga. the best pokoknya lu. 
              </p>

              <p className="signature">
                ~Rajiv alias dilan poltek
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className='section-5'>
        <div className="bg-white m-3 max-w-md rounded-lg">
          <img src={kertas} className='kertas2' alt="" />
          <SimpleParallax>

            <img src={frame} className='w-[220px] h-[400px]' alt="" />
          </SimpleParallax>
          <img src={kertas2} className='kertas' alt="" />
        </div>
      </section>
      <section className="section-7">
        

        <MarqueeRow images={images} speed={25} />
      </section>
      <section className='section-6'>
        <h2 className="section-title">I made you playlists </h2>
        <Spotify link="https://open.spotify.com/playlist/5wj3sEE2DR4sWHclK3WNAs?si=3cdb440861b24c3d" />
      </section>
     

      {/* Candle Modal */}
      {candleModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 animate-fade">
          <div
            className="relative text-center cursor-pointer animate-scale"
            onClick={flameOn ? blowCandle : undefined}
          >
            {flameOn && (
              <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-6xl animate-flame">
                🔥
              </div>
            )}

            <div className="text-8xl">🕯️</div>

            <p className="mt-4 text-white text-lg animate-pulse">
              make a wish ✨
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
