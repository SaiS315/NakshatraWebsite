import TeamGallery from '../components/TeamGallery';
import Container from 'react-bootstrap/Container';

export default function Teams() {
  return (
    <div className="page-wrapper" style={{ paddingBottom: '100px' }}>
      <Container>
        <TeamGallery />

      </Container>
    </div>
  );
}
