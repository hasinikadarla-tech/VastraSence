import React, { useEffect, useState } from 'react';
import { X, LogIn, LogOut, Trash2, AlertCircle, Inbox } from 'lucide-react';
import { onAuthStateChanged, signInWithPopup, signOut, type User } from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  type Timestamp,
} from 'firebase/firestore';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../firebase';

interface FeedbackRecord {
  id: string;
  name: string;
  email: string;
  wouldVisit: string;
  interestedFeature: string;
  suggestions: string;
  createdAt?: Timestamp | null;
}

interface ContactRecord {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt?: Timestamp | null;
}

interface FounderInsightsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FounderInsightsModal: React.FC<FounderInsightsModalProps> = ({ isOpen, onClose }) => {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [loadingData, setLoadingData] = useState(false);
  const [activeTab, setActiveTab] = useState<'feedback' | 'contact'>('feedback');
  const [feedbackList, setFeedbackList] = useState<FeedbackRecord[]>([]);
  const [contactList, setContactList] = useState<ContactRecord[]>([]);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  const loadValidationData = async () => {
    if (!auth.currentUser) return;
    setLoadingData(true);
    setErrorMsg(null);
    try {
      const fbQuery = query(
        collection(db, 'feedback_submissions'),
        orderBy('createdAt', 'desc'),
        limit(50)
      );
      const ctQuery = query(
        collection(db, 'contact_messages'),
        orderBy('createdAt', 'desc'),
        limit(50)
      );
      const [fbSnap, ctSnap] = await Promise.all([getDocs(fbQuery), getDocs(ctQuery)]);
      setFeedbackList(
        fbSnap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<FeedbackRecord, 'id'>),
        }))
      );
      setContactList(
        ctSnap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<ContactRecord, 'id'>),
        }))
      );
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      if (message.includes('permission') || message.includes('PERMISSION_DENIED')) {
        setErrorMsg(
          'Access restricted: Only the authorized founder account can view submitted validation records.'
        );
      } else {
        setErrorMsg('Failed to load records. Please try again.');
      }
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    if (isOpen && authReady && user) {
      void loadValidationData();
    }
  }, [isOpen, authReady, user]);

  if (!isOpen) return null;

  const handleSignIn = async () => {
    setErrorMsg(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      setErrorMsg(
        error instanceof Error ? error.message : 'Unable to complete sign-in.'
      );
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
    setFeedbackList([]);
    setContactList([]);
    setErrorMsg(null);
  };

  const handleDelete = async (collectionName: 'feedback_submissions' | 'contact_messages', id: string) => {
    try {
      await deleteDoc(doc(db, collectionName, id));
      if (collectionName === 'feedback_submissions') {
        setFeedbackList((prev) => prev.filter((item) => item.id !== id));
      } else {
        setContactList((prev) => prev.filter((item) => item.id !== id));
      }
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.DELETE, `${collectionName}/${id}`);
      } catch {
        setErrorMsg('Unable to delete this record.');
      }
    }
  };

  const formatDate = (ts?: Timestamp | null) => {
    if (!ts || typeof ts.toDate !== 'function') return 'Just now';
    return ts.toDate().toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="founder-portal-title"
    >
      <div className="bg-[#FAF8F5] border border-[#E3DCCF] max-w-4xl w-full max-h-[88vh] flex flex-col">
        <div className="px-6 py-5 bg-white border-b border-[#E3DCCF] flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-[#8C6D28]">
              Internal Validation Records
            </p>
            <h2 id="founder-portal-title" className="font-display text-2xl font-semibold text-[#111111]">
              Founder Insights Portal
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Founder Insights Portal"
            className="w-10 h-10 inline-flex items-center justify-center border border-[#E3DCCF] text-[#111111] hover:bg-[#F2EDE4] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto flex-1">
          {!authReady ? (
            <p className="text-sm text-[#57524A]">Checking authentication state...</p>
          ) : !user ? (
            <div className="py-10 text-center max-w-md mx-auto">
              <p className="text-sm text-[#4A463F] leading-relaxed mb-6">
                Sign in with the verified founder Google account to review real customer feedback
                and contact messages stored in Firestore.
              </p>
              <button
                type="button"
                onClick={handleSignIn}
                className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#111111] text-white text-sm font-medium hover:bg-[#8C6D28] transition-colors cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                <span>Sign in with Google</span>
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E3DCCF]">
                <div className="text-xs text-[#57524A]">
                  Signed in as <span className="text-[#111111] font-medium">{user.email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => void loadValidationData()}
                    className="px-3.5 py-2 text-xs font-medium border border-[#E3DCCF] bg-white text-[#111111] hover:border-[#111111] cursor-pointer"
                  >
                    Refresh
                  </button>
                  <button
                    type="button"
                    onClick={() => void handleSignOut()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-[#E3DCCF] bg-white text-[#111111] hover:border-[#111111] cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>

              {errorMsg && (
                <div className="p-4 bg-[#9E2A2B]/10 border border-[#9E2A2B]/30 text-xs text-[#9E2A2B] flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {!errorMsg && (
                <>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white border border-[#E3DCCF] p-4">
                      <span className="text-xs text-[#57524A]">Feedback Responses</span>
                      <p className="font-mono tabular-nums text-2xl font-semibold text-[#111111] mt-1">
                        {feedbackList.length}
                      </p>
                    </div>
                    <div className="bg-white border border-[#E3DCCF] p-4">
                      <span className="text-xs text-[#57524A]">Contact Inquiries</span>
                      <p className="font-mono tabular-nums text-2xl font-semibold text-[#111111] mt-1">
                        {contactList.length}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 border-b border-[#E3DCCF]">
                    <button
                      type="button"
                      onClick={() => setActiveTab('feedback')}
                      className={`px-4 py-2.5 text-xs font-medium border-b-2 transition-colors cursor-pointer ${
                        activeTab === 'feedback'
                          ? 'border-[#111111] text-[#111111]'
                          : 'border-transparent text-[#57524A] hover:text-[#111111]'
                      }`}
                    >
                      Customer Feedback ({feedbackList.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('contact')}
                      className={`px-4 py-2.5 text-xs font-medium border-b-2 transition-colors cursor-pointer ${
                        activeTab === 'contact'
                          ? 'border-[#111111] text-[#111111]'
                          : 'border-transparent text-[#57524A] hover:text-[#111111]'
                      }`}
                    >
                      Contact Messages ({contactList.length})
                    </button>
                  </div>

                  {loadingData ? (
                    <p className="text-sm text-[#57524A] py-6">Loading validation submissions...</p>
                  ) : activeTab === 'feedback' ? (
                    feedbackList.length === 0 ? (
                      <div className="py-10 text-center bg-white border border-[#E3DCCF]">
                        <Inbox className="w-7 h-7 text-[#8C6D28] mx-auto mb-2" strokeWidth={1.5} />
                        <p className="text-sm text-[#57524A]">No feedback submissions recorded yet.</p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {feedbackList.map((item) => (
                          <div
                            key={item.id}
                            className="bg-white border border-[#E3DCCF] p-5 flex flex-col gap-2"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="text-sm font-semibold text-[#111111]">
                                {item.name}{' '}
                                <span className="font-normal text-xs text-[#57524A]">
                                  · {item.email}
                                </span>
                              </div>
                              <div className="flex items-center gap-3">
                                <span className="text-xs text-[#57524A]">
                                  {formatDate(item.createdAt)}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => void handleDelete('feedback_submissions', item.id)}
                                  aria-label={`Delete feedback from ${item.name}`}
                                  className="text-[#57524A] hover:text-[#9E2A2B] cursor-pointer"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                            <div className="text-xs text-[#8C6D28]">
                              Visit intent: {item.wouldVisit} · Most interested in:{' '}
                              {item.interestedFeature}
                            </div>
                            <p className="text-sm text-[#3D3A34] leading-relaxed">
                              {item.suggestions}
                            </p>
                          </div>
                        ))}
                      </div>
                    )
                  ) : contactList.length === 0 ? (
                    <div className="py-10 text-center bg-white border border-[#E3DCCF]">
                      <Inbox className="w-7 h-7 text-[#8C6D28] mx-auto mb-2" strokeWidth={1.5} />
                      <p className="text-sm text-[#57524A]">No contact inquiries recorded yet.</p>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {contactList.map((item) => (
                        <div
                          key={item.id}
                          className="bg-white border border-[#E3DCCF] p-5 flex flex-col gap-2"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="text-sm font-semibold text-[#111111]">
                              {item.name}{' '}
                              <span className="font-normal text-xs text-[#57524A]">
                                · {item.email}
                              </span>
                            </div>
                            <div className="flex items-center gap-3">
                              <span className="text-xs text-[#57524A]">
                                {formatDate(item.createdAt)}
                              </span>
                              <button
                                type="button"
                                onClick={() => void handleDelete('contact_messages', item.id)}
                                aria-label={`Delete message from ${item.name}`}
                                className="text-[#57524A] hover:text-[#9E2A2B] cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                          <p className="text-sm text-[#3D3A34] leading-relaxed">{item.message}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
