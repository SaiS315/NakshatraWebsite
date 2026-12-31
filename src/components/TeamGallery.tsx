import { useLayoutEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { teams } from '../teamGallery';
import styles from './TeamGallery.module.css';

const icons = {
  Instagram: <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="17.5" cy="6.5" r="1.1"/></svg>,
  YouTube: <svg viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M6 4.5h12a5 5 0 0 1 5 5v5a5 5 0 0 1-5 5H6a5 5 0 0 1-5-5v-5a5 5 0 0 1 5-5ZM10 8.5v7l6-3.5-6-3.5Z"/></svg>,
  TikTok: <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="4" fill="none" stroke="currentColor" strokeWidth="2"/><path d="M13 5.5h2a3 3 0 0 0 3 3v2a5 5 0 0 1-3-1v5.5a4 4 0 1 1-4-4v2a2 2 0 1 0 2 2V5.5z"/></svg>,
};

export default function TeamGallery() {
  const { hash } = useLocation();
  const index = teams.findIndex(item => hash === '#' + item.id);
  const team = teams[index];

  useLayoutEffect(() => {
    const tile = teams.find(item => hash === '#tile-' + item.id);
    if (!team && !tile) return;
    const target = document.getElementById(hash.slice(1));
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: tile ? 'center' : 'start' });
  }, [hash, team]);

  if (!team) return (
    <section className={styles.gallery} aria-labelledby="team-heading">
      <h1 id="team-heading" className={styles.heading}>Meet Nakshatra 3.0&apos;s Teams!</h1>
      <nav className={styles.grid} aria-label="Team gallery">
        {teams.map(item => (
          <Link key={item.id} id={'tile-' + item.id} className={styles.tile} to={'#' + item.id}>
            <img src={item.logo} alt="" loading="lazy" />
            <span>{item.name}</span>
          </Link>
        ))}
      </nav>
    </section>
  );

  const previous = teams[index - 1];
  const next = teams[index + 1];
  const alignment = team.id === 'unc-ek-taal' ? 'align-items-md-center'
    : team.id === 'ru-natya' ? 'align-items-md-start' : 'align-items-md-end';

  return (
    <article className={styles.gallery} id={team.id} tabIndex={-1} aria-labelledby="team-name">
      <nav className={styles.navigation} aria-label="Team profiles">
        {previous && (
          <Link rel="prev" to={'#' + previous.id} aria-label={'Previous team: ' + previous.name}>
            &larr;
          </Link>
        )}
        <Link className={`btn-ghost btn-ghost-flat ${styles.back}`} to={'#tile-' + team.id} replace>Teams</Link>
        {next && (
          <Link rel="next" to={'#' + next.id} aria-label={'Next team: ' + next.name}>
            &rarr;
          </Link>
        )}
      </nav>
      <div className={`archive-edition-layout mt-4 text-start ${alignment}`}>
        <div className={team.id === 'umd-moksha' ? styles.zoomedPhoto : undefined}>
          <img className={styles.photo} src={team.photo} alt={team.alt}
            srcSet={'largePhoto' in team ? team.photo + ' 600w, ' + team.largePhoto + ' 1200w' : undefined}
            sizes="(max-width: 767px) 100vw, min(52vw, 38rem)" />
        </div>
        <div className={styles.profile}>
          <h1 className="section-title" id="team-name">{team.name}</h1>
          <p>{team.college}</p>
          <h3>Style(s) of Dance</h3>
          <p>{team.style}</p>
          <h3>About the Team</h3>
          <p className="mb-0">{team.about}</p>
        </div>
      </div>
      <video
        className={styles.performance}
        src={team.clip}
        aria-label={team.name + ' performance'}
        controls
        controlsList="nodownload noplaybackrate noremoteplayback"
        disablePictureInPicture
        disableRemotePlayback
        playsInline
        preload="metadata"
      />
      <h3>Socials</h3>
      <div className={styles.socials}>
        {team.links.map(({ platform, url }) => (
          <a key={platform} href={url} aria-label={team.name + ' on ' + platform} target="_blank" rel="noopener noreferrer">
            {icons[platform]}
          </a>
        ))}
      </div>
    </article>
  );
}
