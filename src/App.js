import 'bootstrap/dist/css/bootstrap.min.css';
import { Container, Navbar, Nav, Button, Card, Modal} from 'react-bootstrap';
import { useState } from 'react';


function App() {

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  return (
    <>
      <Navbar bg="primary" variant='dark'>
        <Container>
          <Navbar.Brand href='#'>My Website</Navbar.Brand>
          <Nav>
            <Nav.Link href='#home'>Home</Nav.Link>
            <Nav.Link href='#features'>Features</Nav.Link>
          </Nav>
        </Container>
      </Navbar>

      <Container className='mt-4'>
        <Card className='text-center'>
          <Card.Body>
            <Card.Title>Responsive & Accessible Design</Card.Title>
            <Card.Text>This is an example of a responsive layout using React and Bootstrap demonstrated by Dr. Esteban.</Card.Text>
            <Button variant='success' onClick={handleShow}>Click Me!</Button>
          </Card.Body>

          <Card.Footer className='text-muted'>Accessible button & clear text</Card.Footer>
        </Card>
      </Container>

      <br></br>

      


      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Activity 2.1: Responsive Website</Modal.Title>
        </Modal.Header>
        <Modal.Body>This website is made by <strong>JAZZ S. PEÑA</strong> for his activity</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

    </>
  );
}

export default App;
