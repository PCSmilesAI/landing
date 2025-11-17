'use client';

import { useState, FormEvent } from 'react';
import Image from 'next/image';

export default function Home() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage('');
    setSuccessMessage('');

    try {
      const response = await fetch('/api/subscribe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (response.ok) {
        setSuccessMessage("You're in. Watch your inbox when doors open.");
        setEmail('');
      } else {
        setErrorMessage(data.error || 'Something went wrong. Please try again.');
      }
    } catch (error) {
      setErrorMessage('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-primary-bg">
      {/* Hero Section */}
      <section className="max-w-4xl mx-auto px-6 py-12 md:py-20">
        <div className="flex flex-col items-center text-center">
          {/* Logo */}
          <div className="mb-8 md:mb-12">
            <Image
              src="/logo.gif"
              alt="Symbiotic Prompt Engineering Logo"
              width={400}
              height={400}
              className="w-48 h-48 md:w-64 md:h-64 lg:w-80 lg:h-80"
              priority
              unoptimized
            />
          </div>

          {/* Program Name */}
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6 leading-tight">
            Symbiotic Prompt Engineer<br />Mastery Program
          </h1>

          {/* Coming Soon */}
          <h2 className="text-6xl md:text-8xl lg:text-9xl font-extrabold mb-6 md:mb-8 bg-brand-gradient bg-clip-text text-transparent leading-tight pb-2">
            Coming Soon
          </h2>

          {/* Subtext */}
          <p className="text-base md:text-lg lg:text-xl text-gray-300 max-w-3xl mb-10 md:mb-12 leading-relaxed">
            Everyone else is learning AI at the surface. Here, you'll learn it at the level where real money, real systems, and real mastery are built. Join the early list so you don't miss enrollment when doors open.
          </p>

          {/* Email Capture Form */}
          <form onSubmit={handleSubmit} className="w-full max-w-md space-y-4">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your best email, or worst"
              required
              disabled={isSubmitting}
              className="w-full px-6 py-4 bg-primary-secondary text-white border border-brand-secondary/30 rounded-lg focus:outline-none focus:border-brand-cyan focus:ring-2 focus:ring-brand-cyan/20 transition-all disabled:opacity-50"
            />
            
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full px-6 py-4 bg-brand-gradient text-white font-bold text-lg rounded-lg hover:scale-105 hover:brightness-110 hover:shadow-lg hover:shadow-brand-purple/50 transition-all duration-200 disabled:opacity-50 disabled:hover:scale-100"
            >
              {isSubmitting ? 'Submitting...' : 'I want mastery, not useless hacks'}
            </button>

            {successMessage && (
              <p className="text-brand-cyan font-medium text-center mt-4">
                {successMessage}
              </p>
            )}

            {errorMessage && (
              <p className="text-red-400 font-medium text-center mt-4">
                {errorMessage}
              </p>
            )}
          </form>
        </div>
      </section>

      {/* Bullet Section */}
      <section className="bg-primary-secondary py-16 md:py-24 relative bg-cover bg-center bg-no-repeat" style={{ backgroundImage: 'url(/transparent_logo.png)' }}>
        <div className="max-w-5xl mx-auto px-6 relative z-10">
          <h3 className="text-3xl md:text-4xl font-bold text-center mb-12 md:mb-16">
            Five reasons why this program will change your life
          </h3>

          <div className="space-y-10 md:space-y-12 bg-gradient-to-r from-brand-purple to-brand-cyan bg-clip-text text-transparent">
            {/* Bullet One */}
            <div className="space-y-3">
              <h4 className="text-xl md:text-2xl font-extrabold">
                You will go deeper than any other AI course out there.
              </h4>
              <p className="text-base md:text-lg font-semibold leading-relaxed">
                Most courses skim the surface and teach "prompt hacks" and templates. This program takes you into the real mechanics of AI — architecture, system design, agent orchestration, memory, reasoning constraints, and how to actually build AI workflows that function in the real world. You won't just understand AI better… you'll understand it at a level most people never access.
              </p>
            </div>

            {/* Bullet Two */}
            <div className="space-y-3">
              <h4 className="text-xl md:text-2xl font-extrabold">
                You may become a top 0.01% user of AI.
              </h4>
              <p className="text-base md:text-lg font-semibold leading-relaxed">
                When you learn how to think with AI instead of just use it, your capability jumps far ahead of the average person. You're not learning tricks — you're learning the mindset, frameworks, and symbiotic prompting methods that turn an LLM into a partner, a builder, and an amplifier of your intelligence. That puts you in rare territory.
              </p>
            </div>

            {/* Bullet Three */}
            <div className="space-y-3">
              <h4 className="text-xl md:text-2xl font-extrabold">
                These skills will prove to be far more valuable than the program fee.
              </h4>
              <p className="text-base md:text-lg font-semibold leading-relaxed">
                AI mastery compounds. Whether you use it to build your own project, offer services, automate parts of your job, or create new income streams, even a small fraction of what you learn here can repay the program fee many times over. This program is designed to create lifelong leverage — not just give you information.
              </p>
            </div>

            {/* Bullet Four */}
            <div className="space-y-3">
              <h4 className="text-xl md:text-2xl font-extrabold">
                You become someone people look to on how to use AI.
              </h4>
              <p className="text-base md:text-lg font-semibold leading-relaxed">
                In your company, your friend group, your industry — you will become the "AI person." People will look to you for clarity, strategy, and solutions, because this program trains you to think like an architect, not a beginner. You'll hold a level of understanding that commands respect in your own circles.
              </p>
            </div>

            {/* Bullet Five */}
            <div className="space-y-3">
              <h4 className="text-xl md:text-2xl font-extrabold">
                Not only will you obtain high-value skills, you get to watch me apply them live.
              </h4>
              <p className="text-base md:text-lg font-semibold leading-relaxed">
                As you learn each concept, you'll see me actively build a real AI project (that I am very excited about) using the exact techniques we cover. You're not just learning theory — you're watching it executed step-by-step on a real system, so you can mirror the process, understand the thinking, and replicate the results in your own builds.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 text-center">
        <p className="text-gray-500 text-sm md:text-base">
          Enrollment opens December 26, 2025.
        </p>
      </footer>
    </main>
  );
}

