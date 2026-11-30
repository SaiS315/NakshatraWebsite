import Container from 'react-bootstrap/Container';
import originsLogo from '../assets/Origins_Logo.webp';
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
