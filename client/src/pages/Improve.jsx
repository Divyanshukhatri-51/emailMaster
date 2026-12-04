import { useState } from 'react';
import { Sparkles, Copy, Loader2, Check, Wand2, ArrowRight } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import SEO from '../components/SEO';
import { publicPageSeo } from '../../route-seo.js';

export default function Improve() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    originalEmail: '',
    instructions: ''
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState('');
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');

  const userString = localStorage.getItem('user');
  const user = userString ? JSON.parse(userString) : null;
  const isLimitReached = user?.aiCredits <= 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isLimitReached) return;

    setLoading(true);
    setResult('');
    setError('');
    try {
      const res = await api.post('/email/improve', formData);
      setResult(res.data.draft);

      // Update local storage with new credit count
      if (res.data.aiCredits !== undefined) {
        const updatedUser = { ...user, aiCredits: res.data.aiCredits };
        localStorage.setItem('user', JSON.stringify(updatedUser));
      }
    } catch (err) {
      console.error(err);
      if (err.response?.status === 403) {
        setError(err.response.data.message || 'Usage limit reached.');
      } else if (err.response?.status === 401) {
        navigate('/login');
      } else {
        setResult('Error improving email. Please try again later.');
      }
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 pt-10 pb-16">
      <SEO
        title={publicPageSeo['/improve'].title}
        description={publicPageSeo['/improve'].description}
        canonical="/improve"
        keywords="improve email tone, polish email draft, rewrite email ai, email tone changer, business email editor"
      />

      <header className="mb-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-100 mb-2">
          Improve the tone and clarity of an email draft
        </h1>
        <p className="text-slate-400 text-sm sm:text-base">
          Paste an email you have already written and describe the changes you want. Refine phrasing while preserving your message and intent.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Input Form */}
        <section aria-label="Email Draft Input" className="glass-panel p-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="original-email" className="block text-sm font-medium text-slate-300 mb-2">
                Original Draft
              </label>
              <textarea
                id="original-email"
                required
                className="w-full bg-slate-800/50 border border-slate-700 rounded-xl p-4 text-slate-200 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all resize-none min-h-[220px]"
                placeholder="Hey guys, sorry but I can't come to the meeting today. Catch you later..."
                value={formData.originalEmail}
                onChange={(e) => setFormData({ ...formData, originalEmail: e.target.value })}
              />
            </div>

            <div>
              <label htmlFor="instructions" className="block text-sm font-medium text-slate-300 mb-2">
                Improvement Instructions (Optional)
              </label>
              <input
                id="instructions"
                type="text"
                className="w-full bg-slate-800/50 border border-slate-700 rounded-xl p-3 text-slate-200 focus:outline-none focus:border-indigo-500 transition-all"
                placeholder="e.g., Make it sound more polite and executive, expand on the reason..."
                value={formData.instructions}
                onChange={(e) => setFormData({ ...formData, instructions: e.target.value })}
              />
            </div>

            <button
              type="submit"
              disabled={loading || !formData.originalEmail || isLimitReached}
              className={`w-full py-4 rounded-xl text-white font-bold text-lg flex items-center justify-center gap-2 transition-all ${
                isLimitReached
                  ? 'bg-slate-800 cursor-not-allowed opacity-50'
                  : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 hover:shadow-lg hover:shadow-indigo-500/25'
              }`}
            >
              {loading ? (
                <> <Loader2 className="w-5 h-5 animate-spin" /> Polishing Draft... </>
              ) : isLimitReached ? (
                <> Daily Limit Reached </>
              ) : (
                <> <Sparkles className="w-5 h-5" /> Improve Email </>
              )}
            </button>

            {error && <p className="text-red-400 text-sm text-center mt-4">{error}</p>}
            {isLimitReached && !error && (
              <p className="text-orange-400 text-sm text-center mt-4">
                You've used all your daily credits. Come back tomorrow!
              </p>
            )}
          </form>
        </section>

        {/* Result Area */}
        <section aria-label="Polished Draft Output" className="glass-panel p-6 flex flex-col">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-slate-200">Polished Draft</h2>
            {result && (
              <button
                onClick={copyToClipboard}
                className="text-sm flex items-center gap-1.5 text-slate-400 hover:text-white transition-colors py-1 px-2.5 rounded-lg hover:bg-slate-800"
                aria-label="Copy polished draft to clipboard"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copied!' : 'Copy Draft'}</span>
              </button>
            )}
          </div>

          <div className="flex-grow min-h-[280px] bg-slate-950/50 rounded-xl p-4 border border-slate-800/50 text-slate-300 whitespace-pre-wrap overflow-y-auto leading-relaxed">
            {result ? (
              result
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-slate-500 py-16">
                <Sparkles className="w-12 h-12 mb-4 opacity-20" />
                <p>Your polished email will appear here.</p>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Internal Navigation / Cross-linking */}
      <aside aria-label="Related Tools" className="mt-8 p-4 rounded-xl border border-slate-800/80 bg-slate-900/40 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
        <div className="flex items-center gap-2 text-slate-400">
          <Wand2 className="w-4 h-4 text-blue-400 shrink-0" />
          <span>Starting from scratch without a rough draft?</span>
        </div>
        <Link
          to="/generate"
          className="inline-flex items-center gap-1.5 text-indigo-400 hover:text-indigo-300 font-medium whitespace-nowrap transition-colors"
        >
          Use AI Email Generator
          <ArrowRight className="w-4 h-4" />
        </Link>
      </aside>

      <section aria-labelledby="email-improver-guide" className="mt-12 max-w-3xl space-y-4 text-sm leading-relaxed text-slate-400">
        <h2 id="email-improver-guide" className="text-xl font-semibold text-slate-100">
          Make an email clearer and more professional
        </h2>
        <p>
          Paste an email you have already written and describe the change you want. A warmer greeting, a shorter explanation, a more formal close, or a request that sounds less abrupt are all useful instructions. AuraMail rewrites the wording so the message is easier to read, while keeping the purpose and the facts you included. The result is a draft, not a finished send. Read it once more and confirm names, dates, attachments, and any promise you are making before it leaves your inbox.
        </p>
        <p>
          This page is the right place when the substance is already there and the wording is the problem. A follow-up that sounds impatient, an apology that feels too casual, or a client update that hides the next step can all be tightened without starting over. If you do not have a draft yet, write one with the generator first, then return here to adjust the tone.
        </p>
        <h2 className="text-xl font-semibold text-slate-100 pt-2">
          How to get a better revision
        </h2>
        <p>
          Include the original message in full, including the greeting and sign-off, so the revision matches the relationship. Then name the reader and the outcome. “Make this polite” is a start. “Make this a polite follow-up to a client who has not replied in a week, and ask for a decision by Friday” gives the model a target. Keep confidential details out of the box unless you are comfortable sharing them with the writing service. After the draft appears, replace anything that does not sound like you and delete claims the original email never made.
        </p>
        <p>
          Short emails often need structure more than decoration. Lead with why you are writing, give only the context the reader needs, and end with one clear action. The guides on the blog walk through that structure, how to choose formality for a manager or a client, and how to review an AI draft before you rely on it.
        </p>
        <h2 className="text-xl font-semibold text-slate-100 pt-2">
          Related pages
        </h2>
        <nav aria-label="Related AuraMail pages">
          <ul className="space-y-2">
            <li>
              <Link to="/generate" className="text-indigo-400 hover:text-indigo-300 underline underline-offset-4">
                AI email generator
              </Link>
              <span> — write a first draft from a topic, tone, and audience.</span>
            </li>
            <li>
              <Link to="/blog" className="text-indigo-400 hover:text-indigo-300 underline underline-offset-4">
                Email writing blog
              </Link>
              <span> — practical guides for clearer professional messages.</span>
            </li>
            <li>
              <Link to="/blog#write-clear-professional-emails" className="text-indigo-400 hover:text-indigo-300 underline underline-offset-4">
                How to write a clear, professional email
              </Link>
            </li>
            <li>
              <Link to="/blog#choose-the-right-email-tone" className="text-indigo-400 hover:text-indigo-300 underline underline-offset-4">
                How to choose the right tone for a work email
              </Link>
            </li>
            <li>
              <Link to="/blog#use-ai-to-draft-better-emails" className="text-indigo-400 hover:text-indigo-300 underline underline-offset-4">
                How to use AI to draft better emails
              </Link>
            </li>
            <li>
              <Link to="/signup" className="text-indigo-400 hover:text-indigo-300 underline underline-offset-4">
                Create a free AuraMail account
              </Link>
            </li>
            <li>
              <Link to="/" className="text-indigo-400 hover:text-indigo-300 underline underline-offset-4">
                AuraMail home
              </Link>
            </li>
          </ul>
        </nav>
      </section>
    </div>
  );
}
