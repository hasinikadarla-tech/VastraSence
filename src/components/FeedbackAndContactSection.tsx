import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, Send, MessageSquare } from 'lucide-react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const VISIT_OPTIONS = [
  'Definitely Yes',
  'Probably Yes',
  'Maybe',
  'Not Sure Yet',
] as const;

const FEATURE_OPTIONS = [
  'AI Recommendation Room',
  'Smart Mirror Styling',
  'Smart Trial Rooms',
  'Budget-Friendly Collections',
  'Personalized Fit Guidance',
] as const;

type VisitOption = (typeof VISIT_OPTIONS)[number];
type FeatureOption = (typeof FEATURE_OPTIONS)[number];

interface FeedbackErrors {
  name?: string;
  email?: string;
  wouldVisit?: string;
  interestedFeature?: string;
  suggestions?: string;
}

interface ContactErrors {
  name?: string;
  email?: string;
  message?: string;
}

function createSafeDocId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `doc_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export const FeedbackAndContactSection: React.FC = () => {
  // Async error forwarding to ErrorBoundary if a Firestore rule/permission error occurs
  const [, setFatalError] = useState<Error | null>(null);

  // Feedback form state
  const [fbName, setFbName] = useState('');
  const [fbEmail, setFbEmail] = useState('');
  const [wouldVisit, setWouldVisit] = useState<VisitOption | ''>('');
  const [interestedFeature, setInterestedFeature] = useState<FeatureOption | ''>('');
  const [suggestions, setSuggestions] = useState('');
  const [fbErrors, setFbErrors] = useState<FeedbackErrors>({});
  const [fbSubmitting, setFbSubmitting] = useState(false);
  const [fbSubmitted, setFbSubmitted] = useState(false);
  const [fbSubmitError, setFbSubmitError] = useState<string | null>(null);

  // Contact form state
  const [ctName, setCtName] = useState('');
  const [ctEmail, setCtEmail] = useState('');
  const [ctMessage, setCtMessage] = useState('');
  const [ctErrors, setCtErrors] = useState<ContactErrors>({});
  const [ctSubmitting, setCtSubmitting] = useState(false);
  const [ctSubmitted, setCtSubmitted] = useState(false);
  const [ctSubmitError, setCtSubmitError] = useState<string | null>(null);

  const validateFeedback = (): boolean => {
    const errors: FeedbackErrors = {};
    const trimmedName = fbName.trim();
    const trimmedEmail = fbEmail.trim();
    const trimmedSuggestions = suggestions.trim();

    if (trimmedName.length < 2 || trimmedName.length > 100) {
      errors.name = 'Please enter your name (2–100 characters).';
    }
    if (
      trimmedEmail.length < 5 ||
      trimmedEmail.length > 160 ||
      !EMAIL_PATTERN.test(trimmedEmail)
    ) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!wouldVisit) {
      errors.wouldVisit = 'Please select whether you would visit this store.';
    }
    if (!interestedFeature) {
      errors.interestedFeature = 'Please choose the feature that interests you most.';
    }
    if (trimmedSuggestions.length < 5 || trimmedSuggestions.length > 1500) {
      errors.suggestions = 'Please share your thoughts (5–1500 characters).';
    }

    setFbErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleFeedbackSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFbSubmitError(null);
    if (!validateFeedback()) return;

    setFbSubmitting(true);
    const docId = createSafeDocId();
    const path = `feedback_submissions/${docId}`;

    try {
      await setDoc(doc(db, 'feedback_submissions', docId), {
        name: fbName.trim().slice(0, 100),
        email: fbEmail.trim().slice(0, 160),
        wouldVisit,
        interestedFeature,
        suggestions: suggestions.trim().slice(0, 1500),
        createdAt: serverTimestamp(),
      });
      setFbSubmitted(true);
      setFbName('');
      setFbEmail('');
      setWouldVisit('');
      setInterestedFeature('');
      setSuggestions('');
      setFbErrors({});
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.CREATE, path);
      } catch (wrappedError) {
        const msg = error instanceof Error ? error.message : String(error);
        if (msg.includes('permission') || msg.includes('PERMISSION_DENIED')) {
          setFatalError(() => {
            throw wrappedError;
          });
        } else {
          setFbSubmitError(
            'Unable to save your feedback right now. Please check your connection and try again.'
          );
        }
      }
    } finally {
      setFbSubmitting(false);
    }
  };

  const validateContact = (): boolean => {
    const errors: ContactErrors = {};
    const trimmedName = ctName.trim();
    const trimmedEmail = ctEmail.trim();
    const trimmedMsg = ctMessage.trim();

    if (trimmedName.length < 2 || trimmedName.length > 100) {
      errors.name = 'Please enter your name (2–100 characters).';
    }
    if (
      trimmedEmail.length < 5 ||
      trimmedEmail.length > 160 ||
      !EMAIL_PATTERN.test(trimmedEmail)
    ) {
      errors.email = 'Please enter a valid email address.';
    }
    if (trimmedMsg.length < 5 || trimmedMsg.length > 2000) {
      errors.message = 'Please enter a message (5–2000 characters).';
    }

    setCtErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCtSubmitError(null);
    if (!validateContact()) return;

    setCtSubmitting(true);
    const docId = createSafeDocId();
    const path = `contact_messages/${docId}`;

    try {
      await setDoc(doc(db, 'contact_messages', docId), {
        name: ctName.trim().slice(0, 100),
        email: ctEmail.trim().slice(0, 160),
        message: ctMessage.trim().slice(0, 2000),
        createdAt: serverTimestamp(),
      });
      setCtSubmitted(true);
      setCtName('');
      setCtEmail('');
      setCtMessage('');
      setCtErrors({});
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.CREATE, path);
      } catch (wrappedError) {
        const msg = error instanceof Error ? error.message : String(error);
        if (msg.includes('permission') || msg.includes('PERMISSION_DENIED')) {
          setFatalError(() => {
            throw wrappedError;
          });
        } else {
          setCtSubmitError(
            'Unable to send your message right now. Please check your connection and try again.'
          );
        }
      }
    } finally {
      setCtSubmitting(false);
    }
  };

  return (
    <section id="feedback" className="bg-[#FAF8F5] border-b border-[#E3DCCF]">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16 md:py-24">
        {/* Customer Validation Feedback Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pb-16 md:pb-24 border-b border-[#E3DCCF]">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8C6D28] mb-3">
              Customer Feedback · Concept Validation
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-semibold text-[#111111] leading-[1.1] text-balance mb-5">
              Help us shape our first physical store
            </h2>
            <p className="text-sm md:text-base text-[#4A463F] leading-relaxed mb-8">
              Because VastraSense is currently in its pre-launch validation phase, genuine shopper
              perspectives directly guide our store layout, price bands, clothing mix, and smart
              mirror capabilities.
            </p>

            <div className="bg-white border border-[#E3DCCF] p-6 space-y-4">
              <div className="flex items-start gap-3">
                <MessageSquare className="w-4 h-4 text-[#8C6D28] mt-1 shrink-0" />
                <div>
                  <h3 className="text-sm font-semibold text-[#111111]">Why we ask</h3>
                  <p className="text-xs text-[#57524A] leading-relaxed mt-1">
                    Your response is saved directly to our validation database so we can understand
                    which features Indian shoppers value most before opening our doors.
                  </p>
                </div>
              </div>
              <div className="pt-3 border-t border-[#E3DCCF] text-xs text-[#57524A]">
                Privacy note: Emails are collected strictly for store-launch updates or concept
                follow-up and are never displayed publicly.
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white border border-[#E3DCCF] p-6 md:p-10">
              {fbSubmitted ? (
                <div className="py-8 text-center" role="status">
                  <CheckCircle2 className="w-10 h-10 text-[#8C6D28] mx-auto mb-4" strokeWidth={1.5} />
                  <h3 className="font-display text-3xl font-semibold text-[#111111] mb-2">
                    Thank you for your feedback
                  </h3>
                  <p className="text-sm text-[#57524A] max-w-md mx-auto leading-relaxed mb-6">
                    Your response has been recorded. Input from prospective shoppers helps us refine
                    the AI Recommendation Room, trial suites, and clothing assortment before launch.
                  </p>
                  <button
                    type="button"
                    onClick={() => setFbSubmitted(false)}
                    className="px-6 py-2.5 bg-[#111111] text-white text-xs font-medium hover:bg-[#8C6D28] transition-colors cursor-pointer"
                  >
                    Submit Another Response
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFeedbackSubmit} noValidate className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="fb-name" className="block text-xs font-medium text-[#111111] mb-2">
                        Customer Name
                      </label>
                      <input
                        id="fb-name"
                        type="text"
                        value={fbName}
                        onChange={(e) => setFbName(e.target.value)}
                        maxLength={100}
                        placeholder="e.g., Ananya Sharma"
                        className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#E3DCCF] text-sm text-[#111111] placeholder:text-[#8A8377] focus:border-[#111111] focus:bg-white transition-colors"
                      />
                      {fbErrors.name && (
                        <p className="mt-1.5 text-xs text-[#9E2A2B] flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{fbErrors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="fb-email" className="block text-xs font-medium text-[#111111] mb-2">
                        Email Address
                      </label>
                      <input
                        id="fb-email"
                        type="email"
                        value={fbEmail}
                        onChange={(e) => setFbEmail(e.target.value)}
                        maxLength={160}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#E3DCCF] text-sm text-[#111111] placeholder:text-[#8A8377] focus:border-[#111111] focus:bg-white transition-colors"
                      />
                      {fbErrors.email && (
                        <p className="mt-1.5 text-xs text-[#9E2A2B] flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{fbErrors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Would you visit this store? */}
                  <div>
                    <span className="block text-xs font-medium text-[#111111] mb-2.5">
                      Would you visit this store?
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {VISIT_OPTIONS.map((option) => {
                        const selected = wouldVisit === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setWouldVisit(option)}
                            aria-pressed={selected}
                            className={`px-3 py-2.5 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                              selected
                                ? 'bg-[#111111] text-white border-[#111111]'
                                : 'bg-[#FAF8F5] text-[#111111] border-[#E3DCCF] hover:border-[#111111]'
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                    {fbErrors.wouldVisit && (
                      <p className="mt-1.5 text-xs text-[#9E2A2B] flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{fbErrors.wouldVisit}</span>
                      </p>
                    )}
                  </div>

                  {/* Which feature interests you most? */}
                  <div>
                    <label
                      htmlFor="fb-feature"
                      className="block text-xs font-medium text-[#111111] mb-2"
                    >
                      Which feature interests you most?
                    </label>
                    <select
                      id="fb-feature"
                      value={interestedFeature}
                      onChange={(e) => setInterestedFeature(e.target.value as FeatureOption)}
                      className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#E3DCCF] text-sm text-[#111111] focus:border-[#111111] focus:bg-white transition-colors"
                    >
                      <option value="">Select a planned store feature</option>
                      {FEATURE_OPTIONS.map((feat) => (
                        <option key={feat} value={feat}>
                          {feat}
                        </option>
                      ))}
                    </select>
                    {fbErrors.interestedFeature && (
                      <p className="mt-1.5 text-xs text-[#9E2A2B] flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{fbErrors.interestedFeature}</span>
                      </p>
                    )}
                  </div>

                  {/* Suggestions and feedback */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label htmlFor="fb-suggestions" className="text-xs font-medium text-[#111111]">
                        Suggestions and Feedback
                      </label>
                      <span className="font-mono tabular-nums text-[11px] text-[#57524A]">
                        {suggestions.length}/1500
                      </span>
                    </div>
                    <textarea
                      id="fb-suggestions"
                      rows={4}
                      value={suggestions}
                      onChange={(e) => setSuggestions(e.target.value)}
                      maxLength={1500}
                      placeholder="What clothing styles, price ranges, or smart mirror capabilities would make you excited to visit?"
                      className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#E3DCCF] text-sm text-[#111111] placeholder:text-[#8A8377] focus:border-[#111111] focus:bg-white transition-colors resize-y"
                    />
                    {fbErrors.suggestions && (
                      <p className="mt-1.5 text-xs text-[#9E2A2B] flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{fbErrors.suggestions}</span>
                      </p>
                    )}
                  </div>

                  {fbSubmitError && (
                    <div
                      role="alert"
                      className="p-3.5 bg-[#9E2A2B]/10 border border-[#9E2A2B]/30 text-xs text-[#9E2A2B] flex items-center gap-2"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{fbSubmitError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={fbSubmitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-[#111111] text-white text-sm font-medium hover:bg-[#8C6D28] disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{fbSubmitting ? 'Submitting Feedback...' : 'Submit Feedback'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Contact Us Section */}
        <div id="contact" className="pt-16 md:pt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#8C6D28] mb-3">
              Contact Us · Investors, Partners &amp; Shoppers
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-semibold text-[#111111] leading-[1.1] text-balance mb-5">
              Connect with our founding team
            </h2>
            <p className="text-sm md:text-base text-[#4A463F] leading-relaxed mb-8">
              Interested in retail partnerships, apparel sourcing, retail technology collaboration,
              or early-stage angel investment? Send us a direct note.
            </p>

            <div className="space-y-4 text-sm text-[#4A463F] border-t border-[#E3DCCF] pt-6">
              <div>
                <span className="block text-xs uppercase tracking-wider text-[#8C6D28]">
                  Stage
                </span>
                <span className="text-[#111111] font-medium">
                  Pre-Launch Concept Validation · India
                </span>
              </div>
              <div>
                <span className="block text-xs uppercase tracking-wider text-[#8C6D28]">
                  Focus Areas
                </span>
                <span className="text-[#111111] font-medium">
                  Pilot Retail Space · Smart Mirror R&amp;D · Apparel Sourcing
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white border border-[#E3DCCF] p-6 md:p-10">
              {ctSubmitted ? (
                <div className="py-8 text-center" role="status">
                  <CheckCircle2 className="w-10 h-10 text-[#8C6D28] mx-auto mb-4" strokeWidth={1.5} />
                  <h3 className="font-display text-3xl font-semibold text-[#111111] mb-2">
                    Message received
                  </h3>
                  <p className="text-sm text-[#57524A] max-w-md mx-auto leading-relaxed mb-6">
                    Thank you for reaching out to VastraSense. Our founding team will review your
                    message and respond via email.
                  </p>
                  <button
                    type="button"
                    onClick={() => setCtSubmitted(false)}
                    className="px-6 py-2.5 bg-[#111111] text-white text-xs font-medium hover:bg-[#8C6D28] transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label htmlFor="ct-name" className="block text-xs font-medium text-[#111111] mb-2">
                        Your Name
                      </label>
                      <input
                        id="ct-name"
                        type="text"
                        value={ctName}
                        onChange={(e) => setCtName(e.target.value)}
                        maxLength={100}
                        placeholder="Full name"
                        className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#E3DCCF] text-sm text-[#111111] placeholder:text-[#8A8377] focus:border-[#111111] focus:bg-white transition-colors"
                      />
                      {ctErrors.name && (
                        <p className="mt-1.5 text-xs text-[#9E2A2B] flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{ctErrors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="ct-email" className="block text-xs font-medium text-[#111111] mb-2">
                        Email Address
                      </label>
                      <input
                        id="ct-email"
                        type="email"
                        value={ctEmail}
                        onChange={(e) => setCtEmail(e.target.value)}
                        maxLength={160}
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#E3DCCF] text-sm text-[#111111] placeholder:text-[#8A8377] focus:border-[#111111] focus:bg-white transition-colors"
                      />
                      {ctErrors.email && (
                        <p className="mt-1.5 text-xs text-[#9E2A2B] flex items-center gap-1.5">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{ctErrors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label htmlFor="ct-message" className="text-xs font-medium text-[#111111]">
                        Message
                      </label>
                      <span className="font-mono tabular-nums text-[11px] text-[#57524A]">
                        {ctMessage.length}/2000
                      </span>
                    </div>
                    <textarea
                      id="ct-message"
                      rows={4}
                      value={ctMessage}
                      onChange={(e) => setCtMessage(e.target.value)}
                      maxLength={2000}
                      placeholder="Share your inquiry, partnership idea, or investment note..."
                      className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#E3DCCF] text-sm text-[#111111] placeholder:text-[#8A8377] focus:border-[#111111] focus:bg-white transition-colors resize-y"
                    />
                    {ctErrors.message && (
                      <p className="mt-1.5 text-xs text-[#9E2A2B] flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{ctErrors.message}</span>
                      </p>
                    )}
                  </div>

                  {ctSubmitError && (
                    <div
                      role="alert"
                      className="p-3.5 bg-[#9E2A2B]/10 border border-[#9E2A2B]/30 text-xs text-[#9E2A2B] flex items-center gap-2"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{ctSubmitError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={ctSubmitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-[#111111] text-white text-sm font-medium hover:bg-[#8C6D28] disabled:opacity-60 transition-colors cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{ctSubmitting ? 'Sending Message...' : 'Send Message'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
