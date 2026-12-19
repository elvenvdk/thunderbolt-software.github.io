'use client';

import './landing.scss';
import Image from 'next/image';
import logo from '../../assets/TBIconBlueText1.png';
import { FormEvent, useState } from 'react';

const page = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('/api/send-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, message }),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setEmail('');
        setMessage('');
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsLoading(false);
    }
  };

  const text1 = "It's one system to run your jobs — crews, costs, equipment, materials, and daily reporting — without juggling tools";

  const text2 = "Built as a platform — designed to evolve with modern construction technologies like AI, automation, and connected devices."

  return (
    <div className="landing">
      <div className="landing-header">
        <h1 className='landing-header-title'>Thunderbolt Construction Management Systems</h1>
      </div>
      <div className="landing-body">
        <div className='landing-body-quotes'>
          <p className='landing-body-quotes-text1'>&#34;{text1}&#34;</p>
          <p className='landing-body-quotes-text2'>&#34;{text2}&#34;</p>
        </div>

        <div className='landing-body-logo'>
          <Image className='landing-body-logo-image' src={logo} alt="Thunderbolt Logo" />
        </div>

        <div className='landing-body-quotes'>
          <p className='landing-body-quotes-text1'>&#34;{text1}&#34;</p>
          <p className='landing-body-quotes-text2'>&#34;{text2}&#34;</p>
        </div>
      </div>
      <form className='landing-form' onSubmit={handleSubmit}>
        <label className='landing-form-label' htmlFor="info-request">Request More Info & Early Testing</label>
        <input
          className='landing-form-email'
          type="email"
          id="info-request"
          name="info-request"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <textarea
          className='landing-form-message'
          name="info-request-message"
          id="info-request-message"
          placeholder="Enter your message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        ></textarea>
        <button
          className='landing-form-submit'
          type="submit"
          disabled={isLoading}
        >
          {isLoading ? 'Sending...' : 'Submit'}
        </button>
        {submitStatus === 'success' && (
          <p className='landing-form-success'>Email sent successfully!</p>
        )}
        {submitStatus === 'error' && (
          <p className='landing-form-error'>Failed to send email. Please try again.</p>
        )}
      </form>
    </div>
  )
}

export default page