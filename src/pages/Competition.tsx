import { competitionDirections } from '../competitionDetails';
import Container from 'react-bootstrap/Container';
import { Link } from 'react-router-dom';
import originsLogo from '../assets/Origins_Logo.webp';
import lineupVideo from '../assets/lineup_video.mp4';
import { previousTeams, nakshatra2026Winners } from '../competitionHistory';

export default function Competition() {
  return (
    <div className="page-wrapper competition-page">
      <Container>
        <header className="competition-header">
          <h1 className="competition-title">The Competitors</h1>
          <p className="competition-intro">
            We select eight of the best collegiate Indian classical dance teams
            to come to Madison and compete. 
          </p>
        </header>

        <div className="competition-section text-center">
          <h2 className="competition-section-title">
            Lineup Reveal!
          </h2>
          <video
            src={lineupVideo}
            aria-label="Nakshatra 3.0 team lineup"
            controls
            controlsList="nodownload noremoteplayback noplaybackrate"
            disablePictureInPicture
            disableRemotePlayback
            playsInline
            preload="metadata"
            width={1920}
            height={1080}
            style={{ display: 'block', width: '100%', height: 'auto', border: '1px solid var(--border-gold)' }}
          />
          <Link to="/teams" className="btn-ghost btn-ghost-flat d-inline-block text-decoration-none text-capitalize mt-4">
            Learn More About Our Teams
          </Link>
        </div>

        <div className="competition-section text-center">
          <h2 className="competition-section-title">Location: Shannon Hall</h2>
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

        <section className="competition-section" aria-labelledby="previous-teams-heading">
          <h2 id="previous-teams-heading" className="competition-section-title">
            Previous Teams
          </h2>
          <div className="competition-logo-marquee">
            <div className="competition-logo-track">
              {[0, 1].map(group => (
                <div
                  key={group}
                  className="competition-logo-group"
                  aria-hidden={group === 1}
                >
                  {previousTeams.map(({ name, image }) => (
                    <div className="competition-logo-slot" key={name}>
                      <img
                        className="competition-logo-image"
                        src={image}
                        alt={`${name} logo`}
                      />
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="competition-section competition-details" aria-labelledby="origins-heading">
          <h2 id="origins-heading" className="competition-section-title">
            The Road to Origins
          </h2>
          <p>
            As an official bid competition for the Origins Dance Championship,
            Nakshatra awards points that count toward teams&apos; placement in the Origins
            National Championship. Points earned here help teams qualify for Origins. Teams are scored using an ELO system.
            {' '}To learn more about Origins, click on their logo below.
          </p>
          <div className="d-flex justify-content-center mt-4">
            <a className="competition-origins-link" href="https://originschampionship.com/" target="_blank" rel="noopener noreferrer">
              <img src={originsLogo} alt="Origins Dance Championship website" loading="lazy" />
            </a>
          </div>
        </section>

        <section className="competition-section" aria-labelledby="winners-heading">
          <h2 id="winners-heading" className="competition-section-title">
            Nakshatra 2.0's Winners
          </h2>
          <p id="winners-description" className="competition-section-description text-center">
            Click on their photo to watch their performance on YouTube!
          </p>
          <div className="competition-winners">
            {nakshatra2026Winners.map(({ place, team, originsNote, image, performanceUrl }) => (
              <article className="competition-winner-card" key={team}>
                <a
                  className="competition-winner-video-link"
                  href={performanceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Watch ${team}'s performance on YouTube`}
                >
                  <img
                    className="competition-winner-photo"
                    src={image}
                    alt={`${team}, ${place} place`}
                    loading="lazy"
                  />
                  <span className="competition-winner-video-overlay" aria-hidden="true">
                    Watch performance
                  </span>
                </a>
                <p className="competition-winner-place">{place} Place</p>
                <h3 className="competition-winner-name">{team}</h3>
                {originsNote && (
                  <p className="competition-winner-origins">{originsNote}</p>
                )}
              </article>
            ))}
          </div>
        </section>

      </Container>
    </div>
  );
}
