'use client';
import { useState } from 'react';

export default function SignupForm() {
  const [message, setMessage] = useState('');
  return <section className="footer-signup" aria-labelledby="signup-title">
    <h2 id="signup-title">What&apos;s Up With Greg?</h2>
    <p>Get updates, show times, and stay in touch. I need some friends.</p>
    <form onSubmit={(event) => { event.preventDefault(); setMessage('Signups aren’t connected yet. Please check back soon.'); }}>
      <label htmlFor="signup-first-name">First name</label>
      <input id="signup-first-name" name="firstName" autoComplete="given-name" required maxLength={100}/>
      <label htmlFor="signup-email">Email</label>
      <input id="signup-email" name="email" type="email" autoComplete="email" required maxLength={254}/>
      <button className="button" type="submit">Sign Up</button>
      <p className="signup-status" role="status">{message}</p>
    </form>
  </section>;
}
