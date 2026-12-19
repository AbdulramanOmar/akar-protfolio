import { useState } from 'react';
import { Check, Copy, Loader2, Mail, MessageCircle, Send, ArrowUpLeft } from 'lucide-react';
import { DEVELOPER_PROFILE } from '../../data/portfolio';
import { MagneticButton } from '../motion/MagneticButton';
import { SplitText } from '../motion/SplitText';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [brief, setBrief] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(DEVELOPER_PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${DEVELOPER_PROFILE.email}`;
    }
  };

  const formspreeId = import.meta.env.VITE_FORMSPREE_ID?.trim() || 'xgayldok';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedBrief = brief.trim();
    if (!trimmedName || !trimmedEmail || !trimmedBrief || sending) return;

    if (!formspreeId) {
      setError(
        'خدمة الإرسال التلقائي غير مفعّلة بعد (ينقص VITE_FORMSPREE_ID). يمكنك الإرسال مباشرة عبر تطبيق البريد أو واتساب.'
      );
      return;
    }

    setSending(true);
    setError(null);

    try {
      const response = await fetch(`https://formspree.io/f/${formspreeId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          message: trimmedBrief,
          _replyto: trimmedEmail,
          _subject: `رسالة مشروع جديدة من ${trimmedName}`,
        }),
      });

      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string; errors?: { message?: string }[] }
        | null;

      if (!response.ok || data?.ok === false) {
        const apiMessage =
          data?.errors?.map((err) => err.message).filter(Boolean).join('، ') || data?.error;
        throw new Error(apiMessage || 'Failed to send message');
      }

      setSent(true);
      setName('');
      setEmail('');
      setBrief('');
    } catch {
      setError(
        'تعذر الإرسال التلقائي حالياً. يمكنك المحاولة مرة أخرى أو الإرسال مباشرة عبر تطبيق البريد.'
      );
    } finally {
      setSending(false);
    }
  };

  const fallbackMailto = `mailto:${DEVELOPER_PROFILE.email}?subject=${encodeURIComponent(
    `طلب مشروع من ${name.trim() || 'عميل'}`
  )}&body=${encodeURIComponent(
    `الاسم: ${name.trim()}\nالبريد: ${email.trim()}\n\nتفاصيل المشروع:\n${brief.trim()}`
  )}`;

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-white/8 bg-[#050508] pt-28 pb-12 sm:pt-36"
    >
      {/* Monumental cosmic horizon glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 left-1/2 h-[480px] w-[780px] -translate-x-1/2 rounded-full bg-gradient-to-b from-[#2563FF]/25 via-[#8B5CF6]/15 to-transparent blur-[140px]"
      />
      <div className="cyber-grid pointer-events-none absolute inset-0 opacity-35" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        {/* Section tag */}
        <div className="mb-10 flex items-center justify-between border-b border-white/10 pb-5">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-[#00C8FF]">07 // CONTACT</span>
            <span className="h-px w-10 bg-gradient-to-l from-[#00C8FF] to-transparent" />
            <span className="text-xs text-[#9999AD]">بداية المشروع القادم</span>
          </div>
          <span className="font-mono text-[11px] text-[#00C8FF]" dir="ltr">
            TRANSMISSION READY
          </span>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          {/* Left/Primary Monumental Headline & Channels */}
          <div className="lg:col-span-7 space-y-7">
            <p
              className="font-mono text-xs sm:text-sm font-bold tracking-[0.26em] text-[#00C8FF]"
              dir="ltr"
            >
              LET&apos;S BUILD SOMETHING IMPOSSIBLE.
            </p>

            <SplitText
              as="h2"
              mode="words"
              text="لِنَبْنِ مَا يَبْدُو مُسْتَحِيلاً."
              className="font-display text-4xl sm:text-6xl lg:text-7xl font-black leading-[1.38] py-1 text-[#F7F7FF]"
            />

            <p className="max-w-xl text-base leading-relaxed text-[#9999AD]">
              هل لديك فكرة منصة رقمية، نظام مؤسسي متكامل، أو تجربة ويب تفاعلية تريد أن تترك أثراً لا
              يُنسى؟ تواصل معي مباشرة لنحوّل الرؤية إلى هندسة حقيقية.
            </p>

            {/* Primary Magnetic Channels */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <MagneticButton
                variant="primary"
                cursorLabel="واتساب"
                href={`https://wa.me/${DEVELOPER_PROFILE.whatsappNumber}`}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle className="h-4 w-4" />
                <span>تواصل عبر واتساب</span>
                <ArrowUpLeft className="h-4 w-4" />
              </MagneticButton>

              <MagneticButton
                variant="secondary"
                cursorLabel="إيميل"
                href={`mailto:${DEVELOPER_PROFILE.email}`}
              >
                <Mail className="h-4 w-4 text-[#00C8FF]" />
                <span>إرسال بريد إلكتروني</span>
              </MagneticButton>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0B0B14] px-5 py-3.5 font-mono text-xs text-[#F7F7FF] transition-colors hover:border-[#00C8FF]/50"
                dir="ltr"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[#00C8FF]" />
                    <span className="text-[#00C8FF]">COPIED!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#9999AD]" />
                    <span>{DEVELOPER_PROFILE.email}</span>
                  </>
                )}
              </button>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={DEVELOPER_PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-4 py-2 font-mono text-xs text-[#9999AD] transition-all hover:border-[#00C8FF]/50 hover:text-[#F7F7FF]"
              >
                <span>GITHUB</span>
                <ArrowUpLeft className="h-3.5 w-3.5" />
              </a>
              <a
                href={DEVELOPER_PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.02] px-4 py-2 font-mono text-xs text-[#9999AD] transition-all hover:border-[#8B5CF6]/50 hover:text-[#F7F7FF]"
              >
                <span>LINKEDIN</span>
                <ArrowUpLeft className="h-3.5 w-3.5" />
              </a>
              <span className="font-mono text-xs text-[#9999AD]/70" dir="ltr">
                {DEVELOPER_PROFILE.whatsappDisplay}
              </span>
            </div>
          </div>

          {/* Right Quick Transmission Form */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0B0B14]/90 p-6 sm:p-7 shadow-[0_20px_70px_rgba(0,0,0,0.65)]">
              <div className="mb-5 flex items-center justify-between">
                <h3 className="font-display text-lg font-bold text-[#F7F7FF]">
                  أرسل تفاصيل مشروعك
                </h3>
                <span className="font-mono text-[10px] text-[#00C8FF]" dir="ltr">
                  DIRECT UPLINK
                </span>
              </div>

              {sent ? (
                <div className="rounded-2xl border border-[#00C8FF]/40 bg-[#00C8FF]/10 p-6 text-center space-y-3">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#00C8FF]/20 text-[#00C8FF]">
                    <Check className="h-6 w-6" />
                  </div>
                  <h4 className="font-display text-lg font-bold text-[#F7F7FF]">
                    تم استلام رسالتك بنجاح
                  </h4>
                  <p className="text-xs leading-relaxed text-[#9999AD]">
                    شكراً لتواصلك! سأراجع تفاصيل مشروعك وأرد عليك في أقرب وقت ممكن.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="rounded-full border border-white/15 px-4 py-1.5 text-xs text-[#F7F7FF] hover:border-[#00C8FF]"
                  >
                    إرسال رسالة أخرى
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="contact-name" className="mb-1.5 block text-xs text-[#9999AD]">
                      الاسم الكامل
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="مثال: أحمد كريم"
                      className="w-full rounded-xl border border-white/10 bg-[#050508] px-4 py-3 text-sm text-[#F7F7FF] placeholder:text-[#9999AD]/45 focus:border-[#00C8FF] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="mb-1.5 block text-xs text-[#9999AD]">
                      البريد الإلكتروني
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      dir="ltr"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full rounded-xl border border-white/10 bg-[#050508] px-4 py-3 text-sm text-[#F7F7FF] placeholder:text-[#9999AD]/45 focus:border-[#00C8FF] focus:outline-none text-left"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-brief" className="mb-1.5 block text-xs text-[#9999AD]">
                      نبذة عن المشروع أو الفكرة
                    </label>
                    <textarea
                      id="contact-brief"
                      rows={3}
                      required
                      value={brief}
                      onChange={(e) => setBrief(e.target.value)}
                      placeholder="صف لي المنصة أو النظام الذي ترغب في بنائه..."
                      className="w-full resize-none rounded-xl border border-white/10 bg-[#050508] px-4 py-3 text-sm text-[#F7F7FF] placeholder:text-[#9999AD]/45 focus:border-[#00C8FF] focus:outline-none"
                    />
                  </div>
                  {error && (
                    <div className="rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-xs leading-relaxed text-red-200 space-y-2">
                      <p>{error}</p>
                      <a
                        href={fallbackMailto}
                        className="inline-flex items-center gap-1.5 font-bold text-[#00C8FF] hover:underline"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        <span>إرسال عبر تطبيق البريد إلى {DEVELOPER_PROFILE.email}</span>
                      </a>
                    </div>
                  )}
                  <button
                    type="submit"
                    disabled={sending}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-l from-[#2563FF] to-[#8B5CF6] px-5 py-3.5 text-sm font-bold text-[#F7F7FF] shadow-[0_0_24px_rgba(37,99,255,0.35)] transition-transform duration-200 hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {sending ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        <span>جاري الإرسال...</span>
                      </>
                    ) : (
                      <>
                        <Send className="h-4 w-4" />
                        <span>إرسال النبض الرقمي</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-20 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/[0.08] pt-7 text-xs text-[#9999AD]">
          <p>
            © {new Date().getFullYear()} {DEVELOPER_PROFILE.fullNameAr} — جميع الحقوق محفوظة. صُمم
            وهُندس بعناية رقمية فائقة.
          </p>
          <p className="font-mono text-[11px] text-[#9999AD]/80" dir="ltr">
            REACT 19 • THREE.JS • GSAP • LENIS • TAILWIND
          </p>
        </div>
      </div>
    </footer>
  );
}
