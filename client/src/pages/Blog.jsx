import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2 } from 'lucide-react';
import SEO from '../components/SEO';

const siteUrl = 'https://auramail-iota.vercel.app';

const articles = [
  {
    id: 'write-clear-professional-emails',
    title: 'How to Write a Clear, Professional Email',
    summary: 'A practical structure for getting to the point, giving readers the context they need, and ending with a clear next step.',
    paragraphs: [
      'A useful professional email answers three questions quickly: why are you writing, what does the reader need to know, and what should happen next? Put the main purpose near the top so the recipient does not have to search for it.',
      'Use a subject line that names the topic or action. Open with a greeting that fits your relationship, then give only the context needed to understand the request. Break longer messages into short paragraphs, and use a list when you are sharing several separate details.',
      'Close with one clear action and a reasonable deadline when timing matters. Before sending, check names, dates, attachments, and whether your request can be answered without a follow-up question.',
    ],
    checklist: ['Lead with the purpose', 'Keep each paragraph focused', 'Make the requested next step explicit'],
    toolText: 'Have a rough draft already? Improve its clarity and polish.',
    toolTo: '/improve',
    toolLabel: 'Try the AI email improver',
  },
  {
    id: 'choose-the-right-email-tone',
    title: 'How to Choose the Right Tone for a Work Email',
    summary: 'Learn how to adjust formality, warmth, and directness for clients, colleagues, managers, and sensitive conversations.',
    paragraphs: [
      'The right email tone depends on the reader, the purpose, and the stakes. A client update may need a polished and reassuring voice, while a quick note to a close teammate can be more conversational. When you are unsure, start with respectful, plain language.',
      'Direct writing can still sound considerate. Explain the situation, state your request, and add a brief reason if it helps the reader act. For a difficult or delayed message, acknowledge the impact before moving to the next step. Avoid relying on all caps, repeated punctuation, or vague phrases that can make urgency feel harsher than intended.',
      "Read the message from the recipient's point of view. Ask whether the tone matches your relationship and whether any sentence could be misunderstood without facial expression or voice. A small change to the greeting, request, or closing can make the message feel more thoughtful.",
    ],
    checklist: ['Match formality to the relationship', 'Be direct and courteous', 'Reread sensitive messages from the recipient’s perspective'],
    toolText: 'Tune an existing message to sound warmer, more formal, or more concise.',
    toolTo: '/improve',
    toolLabel: 'Refine an email draft',
  },
  {
    id: 'use-ai-to-draft-better-emails',
    title: 'How to Use AI to Draft Better Emails',
    summary: 'Give an AI writing assistant enough context to create a useful first draft, then review the result with care.',
    paragraphs: [
      "AI email tools work best when you provide the purpose, audience, key facts, and desired tone. Instead of entering 'write a follow-up,' explain what was discussed, what you need from the recipient, and when you hope to hear back. Clear instructions usually lead to a more relevant first draft.",
      'Treat the generated message as a starting point. Verify facts, names, dates, promises, and any details that were not in your prompt. Add the context only you know, remove language that does not sound like you, and make sure the message says exactly what you intend.',
      'For privacy, avoid pasting confidential or sensitive information unless you understand how the service handles it. Keep your prompt focused on the task and share only the details needed to write the email.',
    ],
    checklist: ['Include the audience and goal', 'Check every factual detail', 'Edit the draft to reflect your own judgment'],
    toolText: 'Start with a topic and let AuraMail prepare a first draft.',
    toolTo: '/generate',
    toolLabel: 'Open the AI email generator',
  },
];

const structuredData = {
  '@context': 'https://schema.org',
  '@type': 'Blog',
  name: 'AuraMail Email Writing Blog',
  url: `${siteUrl}/blog`,
  description: 'Practical advice for writing clear professional emails, choosing the right tone, and using AI email tools thoughtfully.',
  inLanguage: 'en',
  publisher: { '@type': 'Organization', name: 'AuraMail', url: siteUrl },
  blogPost: articles.map((article) => ({
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.summary,
    mainEntityOfPage: `${siteUrl}/blog#${article.id}`,
    author: { '@type': 'Organization', name: 'AuraMail' },
    publisher: { '@type': 'Organization', name: 'AuraMail', url: siteUrl },
    inLanguage: 'en',
  })),
};

export default function Blog() {
  return (
    <>
      <SEO
        title="Email Writing Blog: Tips for Clear, Professional Emails"
        description="Read practical email writing advice on professional tone, clear messages, and using AI to draft and improve emails with confidence."
        canonical="/blog"
        keywords="professional email writing tips, business email tone, email clarity, AI email writing"
      />
      <script type="application/ld+json">{JSON.stringify(structuredData)}</script>

      <div className="max-w-5xl mx-auto px-4 pt-12 pb-16">
        <header className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 text-sm text-indigo-300 mb-4">
            <BookOpen className="w-4 h-4" aria-hidden="true" />
            <span>AuraMail Email Writing Blog</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-5">
            Write better professional emails
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-slate-400">
            Practical guides to writing clearly, choosing the right tone, and using AI as a helpful drafting partner. Explore a topic below, then use AuraMail to put the advice into practice.
          </p>
          <div className="mt-6 flex flex-wrap gap-4 text-sm">
            <Link to="/generate" className="inline-flex items-center gap-2 text-blue-300 hover:text-blue-200">
              Draft an email <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/improve" className="inline-flex items-center gap-2 text-indigo-300 hover:text-indigo-200">
              Improve a draft <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </header>

        <nav aria-label="Blog articles" className="mb-12 grid gap-4 sm:grid-cols-3">
          {articles.map((article) => (
            <a key={article.id} href={`#${article.id}`} className="glass-panel p-5 rounded-xl hover:border-indigo-500/50 transition-colors">
              <span className="text-xs uppercase tracking-wide text-indigo-300">Email writing guide</span>
              <span className="block mt-2 font-semibold text-slate-100">{article.title}</span>
              <span className="block mt-2 text-sm leading-relaxed text-slate-400">{article.summary}</span>
            </a>
          ))}
        </nav>

        <div className="space-y-8">
          {articles.map((article) => (
            <article id={article.id} key={article.id} className="scroll-mt-24 glass-panel rounded-2xl p-6 sm:p-9">
              <header className="mb-6">
                <p className="text-xs uppercase tracking-wider text-indigo-300 mb-2">Email writing guide</p>
                <h2 className="text-2xl sm:text-3xl font-bold text-white">{article.title}</h2>
                <p className="mt-3 text-slate-400 leading-relaxed">{article.summary}</p>
              </header>
              <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-300">
                {article.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              <ul className="mt-6 space-y-2 text-sm text-slate-300" aria-label="Key takeaways">
                {article.checklist.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-emerald-400" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 pt-5 border-t border-slate-800 text-sm text-slate-400">
                {article.toolText}{' '}
                <Link to={article.toolTo} className="text-indigo-300 hover:text-indigo-200 underline underline-offset-4">
                  {article.toolLabel}
                </Link>
                .
              </p>
            </article>
          ))}
        </div>

        <nav aria-label="Explore AuraMail tools" className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm">
          <Link to="/" className="text-slate-400 hover:text-white">AuraMail home</Link>
          <Link to="/generate" className="text-blue-300 hover:text-blue-200">AI email generator</Link>
          <Link to="/improve" className="text-indigo-300 hover:text-indigo-200">AI email improver</Link>
        </nav>
      </div>
    </>
  );
}
