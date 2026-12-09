import { forwardRef, useEffect, useRef, useState } from 'react';
import styles from './ContactForm.module.css';

// forwardRef lets the form focus these inputs. ...rest spreads every other attribute onto the element.
const TextField = forwardRef(({ id, label, ...rest }, ref) => (
  <div className={styles.field}>
    <label htmlFor={id}>{label}</label>
    <input id={id} ref={ref} {...rest} />
  </div>
));
TextField.displayName = 'TextField';

const TextAreaField = forwardRef(({ id, label, ...rest }, ref) => (
  <div className={styles.field}>
    <label htmlFor={id}>{label}</label>
    <textarea id={id} ref={ref} {...rest} />
  </div>
));
TextAreaField.displayName = 'TextAreaField';

const emptyForm = { name: '', comment: '', topic: 'Compliment', rating: 'great', wantsReply: false, email: '' };

const ContactForm = () => {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');
  const nameRef = useRef(null);
  const commentRef = useRef(null);

  // put the cursor in the Name box when the page opens
  useEffect(() => {
    nameRef.current.focus();
  }, []);

  // Destructuring the event, spread to keep the other fields
  const handleChange = ({ target: { name, value, type, checked } }) => {
    setForm((previous) => ({ ...previous, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const { name, comment, topic, rating, wantsReply, email } = form;

    if (name.trim() === '') {
      setError('Please enter your name.');
      nameRef.current.focus();
      return;
    }
    if (comment.trim() === '') {
      setError('Please write a comment.');
      commentRef.current.focus();
      return;
    }

    setError('');
    const replyText = wantsReply ? ` I will reply to ${email}.` : '';
    window.alert(`Thank you, ${name.trim()}! Your ${topic.toLowerCase()} (site rating: ${rating}) was received.${replyText}`);
    setForm(emptyForm);
    nameRef.current.focus();
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <TextField
        id="guest-name"
        label="Name"
        name="name"
        type="text"
        autoComplete="name"
        value={form.name}
        onChange={handleChange}
        ref={nameRef}
        required
      />

      <div className={styles.field}>
        <label htmlFor="guest-topic">What kind of message is this?</label>
        <select id="guest-topic" name="topic" value={form.topic} onChange={handleChange}>
          <option value="Compliment">Compliment</option>
          <option value="Suggestion">Suggestion</option>
          <option value="Question">Question</option>
        </select>
      </div>

      <TextAreaField
        id="guest-comment"
        label="Comment"
        name="comment"
        rows="5"
        value={form.comment}
        onChange={handleChange}
        ref={commentRef}
        required
      />

      <fieldset className={styles.radios}>
        <legend>How do you find my site?</legend>
        {['great', 'okay', 'needs work'].map((option) => (
          <label key={option} className={styles.inline}>
            <input type="radio" name="rating" value={option} checked={form.rating === option} onChange={handleChange} />
            {option}
          </label>
        ))}
      </fieldset>

      <label className={styles.inline}>
        <input type="checkbox" name="wantsReply" checked={form.wantsReply} onChange={handleChange} />
        I would like a reply
      </label>

      {form.wantsReply ? (
        <TextField
          id="guest-email"
          label="Your email"
          name="email"
          type="email"
          autoComplete="email"
          value={form.email}
          onChange={handleChange}
          required
        />
      ) : null}

      {error ? (
        <p className={styles.error} role="alert">
          {error}
        </p>
      ) : null}

      <div className={styles.actions}>
        <button type="submit" className="btn">
          Submit
        </button>
      </div>
    </form>
  );
};

export default ContactForm;
