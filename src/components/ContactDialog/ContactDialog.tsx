import { type FormEvent, useEffect, useRef, useState } from 'react';
import { Close } from '../Icons/Icons';
import styles from './ContactDialog.module.scss';

// Web3Forms (https://web3forms.com) sends the message to me by e-mail. The key is public: it can
// only send messages to my own inbox. The same form is on my other project pages.
const CONTACT_KEY = '8674bf2a-c248-426a-aed4-379fa983cb34';
const CONTACT_URL = 'https://api.web3forms.com/submit';

type Status = 'idle' | 'sending' | 'sent' | 'failed';

const STATUS_TEXT: Record<Status, string> = {
  idle: '',
  sending: '',
  sent: "Thank you! Your message is on its way, I'll write back soon.",
  failed: "Sorry, the message couldn't be sent. Please try again a bit later.",
};

/** The "Contact me" link of the footer and its window with a short message form. */
const ContactDialog = () => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState<Status>('idle');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  const send = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const message = Object.fromEntries(new FormData(form));
    setStatus('sending');
    try {
      const res = await fetch(CONTACT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          ...message,
          access_key: CONTACT_KEY,
          subject: `Next.js Blog: a message from ${String(message.name)}`,
          from_name: 'Next.js Blog contact form',
        }),
      });
      const data: { success?: boolean } = await res.json();
      if (!data.success) throw new Error('Not sent');
      form.reset();
      setStatus('sent');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setStatus('idle');
          setIsOpen(true);
        }}
        className={styles.open}
      >
        Contact me
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="contact-title"
        onClose={() => setIsOpen(false)}
        // A click on the backdrop lands on the dialog itself, not on its content.
        onClick={(event) => event.target === event.currentTarget && setIsOpen(false)}
        className={styles.contact}
      >
        <div className={styles.top}>
          <div>
            <h2 id="contact-title" className={styles.title}>
              Drop me a line
            </h2>
            <p className={styles.intro}>A question, an idea or just a hello – my inbox isn&apos;t picky.</p>
          </div>
          <button type="button" aria-label="Close" onClick={() => setIsOpen(false)} className={styles.close}>
            <Close aria-hidden="true" />
          </button>
        </div>
        <form onSubmit={send} className={styles.form}>
          <label className={styles.field}>
            Name
            <input name="name" required maxLength={100} autoComplete="name" className={styles.input} />
          </label>
          <label className={styles.field}>
            E-mail
            <input name="email" type="email" required maxLength={200} autoComplete="email" className={styles.input} />
          </label>
          {/* On a short screen this field gets shorter, so the window itself never scrolls. */}
          <label className={`${styles.field} ${styles['message-field']}`}>
            Message
            <textarea name="message" required maxLength={5000} rows={5} className={styles.input} />
          </label>
          {/* People don't see it, spam bots tick it. */}
          <input type="checkbox" name="botcheck" tabIndex={-1} autoComplete="off" aria-hidden="true" hidden />
          {/* The status message on the left, the Send button on the right. */}
          <div className={styles.actions}>
            <p role="status" className={styles.status}>
              {STATUS_TEXT[status]}
            </p>
            <button type="submit" disabled={status === 'sending'} className={styles.send}>
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
          </div>
          <p className={styles.note}>Your message reaches me through Web3Forms. I only use your name and e-mail address to reply.</p>
        </form>
      </dialog>
    </>
  );
};

export default ContactDialog;
