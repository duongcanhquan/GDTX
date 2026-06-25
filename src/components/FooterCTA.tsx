import { useReducedMotion } from 'framer-motion'
import { Download, MapPin, Phone, Send } from 'lucide-react'
import { useLayoutEffect, useRef, useState, type FormEvent } from 'react'
import { footerCta, majorOptions } from '../data/contentData'
import { pageImages } from '../data/pageImages'
import { BrandLogos } from './BrandLogos'
import { gsap } from '../motion/gsap'
import { GlassPanel } from './ui/GlassPanel'
import { VisualImage } from './ui/VisualImage'

export function FooterCTA() {
  const reduceMotion = useReducedMotion()
  const footerRef = useRef<HTMLElement>(null)
  const [submitted, setSubmitted] = useState(false)

  useLayoutEffect(() => {
    if (reduceMotion || !footerRef.current) return

    const ctx = gsap.context(() => {
      gsap.from('.footer-reveal', {
        y: 40,
        opacity: 0,
        scale: 0.96,
        duration: 0.8,
        stagger: 0.1,
        ease: 'back.out(1.4)',
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top 85%',
        },
      })
    }, footerRef)

    return () => ctx.revert()
  }, [reduceMotion])

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <footer
      ref={footerRef}
      id="dang-ky"
      className="mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6 sm:pb-28"
    >
      <GlassPanel glow tint="sky" className="footer-reveal overflow-hidden p-0">
        <VisualImage
          src={pageImages.footer.campus}
          alt={pageImages.footer.campusAlt}
          aspect="wide"
          overlay="cool"
          className="rounded-none rounded-t-[1.75rem]"
          kenBurns
          parallax={false}
        />

        <div className="p-6 sm:p-10">
        <BrandLogos variant="footer" className="footer-reveal mb-8" />

        <h2 className="footer-reveal font-display text-[clamp(1.6rem,5.5vw,2.6rem)] font-extrabold leading-tight">
          <span className="text-rainbow">{footerCta.title}</span>
        </h2>

        <div className="footer-reveal mt-7 flex flex-col gap-3 sm:flex-row">
          <a
            href="#form-tu-van"
            className="btn-vivid inline-flex min-h-12 items-center justify-center px-7 py-3.5 text-sm"
          >
            {footerCta.studentCta}
          </a>
          <a
            href={footerCta.partnerCtaUrl}
            className="btn-outline-vivid inline-flex min-h-12 items-center justify-center gap-2 px-7 py-3.5 text-sm"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            {footerCta.partnerCta}
          </a>
        </div>

        <div className="footer-reveal mt-10 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          <div className="space-y-5 text-sm text-slate-600">
            <p className="flex items-start gap-3 rounded-2xl bg-white/60 p-4">
              <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-pink-500" />
              {footerCta.contact.address}
            </p>
            <p className="flex items-start gap-3 rounded-2xl bg-white/60 p-4">
              <Phone className="mt-0.5 h-5 w-5 shrink-0 text-sky-500" />
              Hotline: {footerCta.contact.hotline}
            </p>
            <p className="text-xs leading-relaxed text-slate-500">
              Cao đẳng Việt Mỹ Hà Nội — Thành viên Tập đoàn EQuest
            </p>
          </div>

          <div
            id="form-tu-van"
            className="relative rounded-[1.75rem] border-2 border-white bg-white/80 p-6 shadow-lg"
          >
            {submitted ? (
              <p className="text-sm font-medium text-emerald-700">
                🎉 {footerCta.form.successMessage}
              </p>
            ) : (
              <form onSubmit={onSubmit} className="grid gap-4">
                <label className="block text-sm font-semibold text-slate-700">
                  {footerCta.form.nameLabel}
                  <input
                    required
                    name="name"
                    className="mt-2 w-full rounded-2xl border-2 border-sky-100 bg-white px-4 py-3 text-slate-800 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-200"
                  />
                </label>
                <label className="block text-sm font-semibold text-slate-700">
                  {footerCta.form.phoneLabel}
                  <input
                    required
                    name="phone"
                    type="tel"
                    className="mt-2 w-full rounded-2xl border-2 border-sky-100 bg-white px-4 py-3 text-slate-800 outline-none transition focus:border-sky-400 focus:ring-2 focus:ring-sky-200"
                  />
                </label>
                <label className="block text-sm font-semibold text-slate-700">
                  {footerCta.form.roleLabel}
                  <select
                    name="role"
                    required
                    defaultValue=""
                    className="mt-2 w-full rounded-2xl border-2 border-sky-100 bg-white px-4 py-3 text-slate-800 outline-none transition focus:border-sky-400"
                  >
                    <option value="" disabled>
                      Chọn vai trò
                    </option>
                    {footerCta.form.roleOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block text-sm font-semibold text-slate-700">
                  {footerCta.form.majorLabel}
                  <select
                    name="major"
                    className="mt-2 w-full rounded-2xl border-2 border-sky-100 bg-white px-4 py-3 text-slate-800 outline-none transition focus:border-sky-400"
                    defaultValue=""
                  >
                    <option value="">Chọn ngành (nếu có)</option>
                    {majorOptions.map((major) => (
                      <option key={major} value={major}>
                        {major}
                      </option>
                    ))}
                  </select>
                </label>

                <button
                  type="submit"
                  className="btn-vivid inline-flex min-h-12 items-center justify-center gap-2 px-6 py-3.5 text-sm"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {footerCta.form.submitLabel}
                </button>
              </form>
            )}
          </div>
        </div>
        </div>
      </GlassPanel>

      <p className="mt-10 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} Cao đẳng Việt Mỹ Hà Nội. Mọi quyền được bảo lưu.
      </p>
    </footer>
  )
}
