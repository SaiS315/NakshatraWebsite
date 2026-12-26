import { useState } from 'react';
import { competitionTitle, competitionDirections, eventJson } from '../competitionDetails';
import Container from 'react-bootstrap/Container';
import heroFallback from '../assets/hero-fallback.jpg';
import eventVideo from '../assets/STD_D1.mp4';
import heroVideo from '../assets/home-background.mp4';
import CountdownTimer from '../components/CountdownTimer';

export default function Home() {
  const [hasVideoError, setHasVideoError] = useState(false);

  return (
    <>
      <script type="application/ld+json">{eventJson}</script>
      <section className="hero-section">
        <video
          className="hero-background-video"
          src={heroVideo}
          poster={heroFallback}
          autoPlay
          loop
          muted
          playsInline
          disablePictureInPicture
          preload="metadata"
          onError={() => setHasVideoError(true)}
          hidden={hasVideoError}
          aria-hidden="true"
        />
        <div className="hero-content">
          <h1 className="hero-title" aria-label={competitionTitle}>Nakshatra</h1>
          <p className="hero-subtitle">
            UW–Madison&apos;s Premier Indian Classical Dance Competition
          </p>
          <p className="hero-event-label">
            An Official Origins 2027 Bid Competition
          </p>
        </div>
      </section>

      <section className="home-countdown-section">
        <Container>
          <h2 className="section-title text-center mb-4" style={{ fontSize: 'clamp(1.6rem, 6.5vw, 4rem)' }}>
            Save the Date!
          </h2>
          <video
            src={eventVideo}
            aria-label="Nakshatra 3.0 save the date"
            controls
            controlsList="nodownload noremoteplayback noplaybackrate"
            disablePictureInPicture
            disableRemotePlayback
            playsInline
            preload="metadata"
            width={1920}
            height={1080}
            style={{ display: 'block', width: '100%', maxWidth: '900px', height: 'auto', margin: '0 auto', border: '1px solid var(--border-gold)' }}
          />
          <CountdownTimer />
          <div className="text-center mx-auto" style={{ maxWidth: '900px' }}>
            <iframe
              title="Shannon Hall at Memorial Union, Madison, Wisconsin"
              src="https://www.google.com/maps?q=Shannon%20Hall%2C%20Wisconsin%20Union%20Theater&z=18&output=embed"
              loading="lazy"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              style={{ display: 'block', width: '100%', height: 'clamp(360px, 40vw, 400px)', border: '1px solid var(--border-gold)' }}
            />
            <p className="mt-3 mb-0">{competitionDirections} You will be looking for the Wisconsin Union Theater across the parking garage. For more information, <a href="https://union.wisc.edu/visit/wisconsin-union-theater"> click here to find the Wisconsin Union Theater.</a></p>
          </div>
        </Container>
      </section>
    </>
  );
}
