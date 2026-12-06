import Container from 'react-bootstrap/Container';
import { useRef } from 'react';
import { Link, useMatch } from 'react-router-dom';
import { archiveEditions } from '../archiveEditions';
import { nakshatra2026Winners, natyaBerkLogo, ruNatyaLogo, shaktiLogo } from '../competitionHistory';

const gallery2025 = Object.values(import.meta.glob<string>('../assets/Archive2025/*.webp', {
  eager: true,
  import: 'default',
  query: '?url',
}));
const gallery2026 = Object.values(import.meta.glob<string>('../assets/Archive2026/*.webp', {
  eager: true,
  import: 'default',
  query: '?url',
}));

type EditionDetails = {
  date: { iso: string; label: string };
  placings: readonly { place: string; team: string; logo: string }[];
  livestream?: string;
};

const editionDetails: Record<keyof typeof archiveEditions, EditionDetails> = {
  '1.0': {
    date: { iso: '2025-03-01', label: 'March 1st, 2025' },
    placings: [
      { place: '1st', team: 'Natya at Berkeley', logo: natyaBerkLogo },
      { place: '2nd', team: 'JHU Shakti', logo: shaktiLogo },
      { place: '3rd', team: 'RU Natya', logo: ruNatyaLogo },
    ],
    livestream: 'https://www.youtube.com/watch?v=lu0coonRpRg',
  },
  '2.0': {
    date: { iso: '2026-03-07', label: 'March 7th, 2026' },
    placings: nakshatra2026Winners,
    livestream: 'https://youtube.com/live/NSH_6dJcnCY?feature=share',
  },
};

export default function ArchiveEdition() {
  const galleryTrack = useRef<HTMLUListElement>(null);
  const edition = useMatch('/archive/:edition')?.params.edition;
  if (edition !== '1.0' && edition !== '2.0') return null;

  const { name, image } = archiveEditions[edition];
  const { date, placings, livestream } = editionDetails[edition];
  const gallery = edition === '1.0' ? gallery2025 : gallery2026;

  function scrollGallery(direction: -1 | 1) {
    const track = galleryTrack.current;
    const first = track?.children[0] as HTMLElement | undefined;
    const second = track?.children[1] as HTMLElement | undefined;
    if (track && first && second) {
      track.scrollBy({ left: direction * (second.offsetLeft - first.offsetLeft) });
    }
  }

  return (
    <div className="page-wrapper competition-page">
      <Container>
        <Link to="/archive" className="text-decoration-none" aria-label="Back to Archive">Back</Link>
        <div className="archive-edition-layout mt-4">
          <img className="archive-edition-photo" src={image} alt={`${name} event photo`} width={1440} height={960} />

          <div>
            <header className="mb-4">
              <h1 className="archive-edition-title">{name}</h1>
              <p className="mb-2"><time dateTime={date.iso}>{date.label}</time></p>
              {livestream && <a href={livestream} target="_blank" rel="noopener noreferrer">{name} Recording</a>}
            </header>

            <section className="mb-4" aria-labelledby="edition-placings">
              <h2 id="edition-placings">Placings</h2>
              <ol className="archive-placings list-unstyled mb-0">
                {placings.map(({ place, team, logo }) => (
                  <li key={place}>
                    <strong>{place} Place</strong>
                    <span className="archive-placing-team">
                      <img src={logo} alt="" width={44} height={44} />
                      <span>{team}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </section>

          </div>
        </div>

        <section className="mt-5" aria-labelledby="edition-gallery">
          <h2 id="edition-gallery" className="section-title text-center mb-4">Swipe Through the Photo Gallery!</h2>
          <div className="archive-gallery">
            <button type="button" className="archive-gallery-arrow" aria-label="Previous gallery photo" aria-controls="edition-gallery-track" onClick={() => scrollGallery(-1)}>‹</button>
            <ul ref={galleryTrack} id="edition-gallery-track" className="archive-gallery-track list-unstyled mb-0" role="list">
              {gallery.map((photo, index) => (
                <li key={photo}>
                  <a href={photo} className="d-block" target="_blank" rel="noopener noreferrer" aria-label={`Open ${name} photo ${index + 1} in a new tab`}>
                    <img className="archive-gallery-photo" src={photo} alt="" loading="lazy" decoding="async" />
                  </a>
                </li>
              ))}
            </ul>
            <button type="button" className="archive-gallery-arrow" aria-label="Next gallery photo" aria-controls="edition-gallery-track" onClick={() => scrollGallery(1)}>›</button>
          </div>
        </section>
      </Container>
    </div>
  );
}
