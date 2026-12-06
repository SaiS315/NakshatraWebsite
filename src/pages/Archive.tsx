import Container from 'react-bootstrap/Container';
import { Link } from 'react-router-dom';
import { archiveEditions } from '../archiveEditions';

export default function Archive() {
  return (
    <div className="page-wrapper competition-page">
      <Container>
        <header className="competition-header">
          <h1 className="competition-title">Archive</h1>
        </header>

        <div className="competition-section archive-editions">
          {Object.entries(archiveEditions).map(([edition, { name, image }]) => (
            <Link key={edition} to={`/archive/${edition}`} className="archive-tile">
              <img className="archive-tile-image" src={image} alt="" />
              <h2 className="archive-tile-label">{name}</h2>
            </Link>
          ))}
        </div>
      </Container>
    </div>
  );
}
