import Card from '../components/Card.jsx';
import ContactForm from '../components/ContactForm.jsx';
import withLogger from '../components/withLogger.jsx';

const Feedback = () => (
  <Card size="md" title="Guestbook">
    <h1>Leave a message!</h1>
    <ContactForm />
  </Card>
);

export default withLogger(Feedback, 'Feedback');
