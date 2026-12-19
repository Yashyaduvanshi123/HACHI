import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Lock, Mail, User, X } from 'lucide-react';
import { HachiLogo } from './HachiLogo';

interface AuthModalProps {
  isOpen: boolean;
  mode: 'login' | 'signup';
  onModeChange: (mode: 'login' | 'signup') => void;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  mode,
  onModeChange,
  onClose,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/60 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="auth-modal-title"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl bg-cream border border-espresso/15 p-7 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2.5">
                <HachiLogo variant="espresso" size="sm" />
                <span className="font-serif text-sm font-bold tracking-[0.18em] text-espresso">
                  HACHI
                </span>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="rounded-full p-1.5 text-secondary hover:bg-espresso/10 hover:text-espresso transition-colors cursor-pointer"
                aria-label="Close authentication modal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-2 rounded-full bg-beige/70 p-1 border border-espresso/10">
              <button
                type="button"
                onClick={() => {
                  onModeChange('login');
                  setSubmitted(false);
                }}
                className={`rounded-full py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  mode === 'login'
                    ? 'bg-espresso text-cream shadow-xs'
                    : 'text-secondary hover:text-espresso'
                }`}
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => {
                  onModeChange('signup');
                  setSubmitted(false);
                }}
                className={`rounded-full py-2 text-xs font-semibold transition-colors cursor-pointer ${
                  mode === 'signup'
                    ? 'bg-espresso text-cream shadow-xs'
                    : 'text-secondary hover:text-espresso'
                }`}
              >
                Sign Up
              </button>
            </div>

            <h3
              id="auth-modal-title"
              className="mt-5 font-serif text-2xl font-bold text-espresso"
            >
              {mode === 'login' ? 'Welcome back to HACHI' : 'Join HACHI'}
            </h3>

            {submitted ? (
              <div className="mt-4 rounded-xl bg-beige/65 border border-espresso/12 p-4 space-y-2">
                <p className="text-sm font-semibold text-espresso">
                  {mode === 'login' ? 'Login' : 'Sign Up'} preview ready
                </p>
                <p className="text-xs leading-relaxed text-secondary">
                  Backend authentication is not connected yet. Connect your auth provider
                  to enable live {mode === 'login' ? 'sign-in' : 'account registration'}.
                </p>
                <button
                  type="button"
                  onClick={handleClose}
                  className="mt-2 rounded-full bg-espresso px-5 py-2 text-xs font-semibold text-cream hover:bg-terracotta transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
                {mode === 'signup' && (
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-secondary mb-1">
                      Full Name
                    </label>
                    <div className="relative">
                      <User
                        className="w-4 h-4 text-secondary/70 absolute left-3.5 top-1/2 -translate-y-1/2"
                        aria-hidden="true"
                      />
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full rounded-xl bg-beige/40 border border-espresso/15 pl-10 pr-4 py-2.5 text-sm text-espresso placeholder:text-secondary/50 focus:outline-none focus:border-terracotta"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-secondary mb-1">
                    Email
                  </label>
                  <div className="relative">
                    <Mail
                      className="w-4 h-4 text-secondary/70 absolute left-3.5 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl bg-beige/40 border border-espresso/15 pl-10 pr-4 py-2.5 text-sm text-espresso placeholder:text-secondary/50 focus:outline-none focus:border-terracotta"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-secondary mb-1">
                    Password
                  </label>
                  <div className="relative">
                    <Lock
                      className="w-4 h-4 text-secondary/70 absolute left-3.5 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full rounded-xl bg-beige/40 border border-espresso/15 pl-10 pr-4 py-2.5 text-sm text-espresso placeholder:text-secondary/50 focus:outline-none focus:border-terracotta"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full mt-2 rounded-full bg-amber py-3 text-xs font-semibold uppercase tracking-[0.14em] text-cream shadow-sm hover:bg-terracotta transition-colors cursor-pointer"
                >
                  {mode === 'login' ? 'Login' : 'Create Account'}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
