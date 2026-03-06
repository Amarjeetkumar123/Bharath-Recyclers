import { Link } from 'react-router-dom'

export default function PageHero({ title, subtitle, backgroundImage, backgroundAlt }) {
  return (
    <section className="page-shell relative flex min-h-[40vh] items-end overflow-hidden border-b border-border bg-gradient-to-br from-surface via-primary-dark to-surface-2 px-4 pb-14 pt-44 sm:px-6 lg:px-8">
      {backgroundImage && (
        <>
          <img
            src={backgroundImage}
            alt={backgroundAlt || `${title} banner`}
            className="absolute inset-0 h-full w-full object-cover opacity-92 contrast-[1.08] saturate-[1.08]"
          />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_34%,rgba(0,0,0,0.14),rgba(0,0,0,0.58)_72%)]" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/58 via-black/50 to-black/68" />
        </>
      )}

      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[10%] top-[20%] h-24 w-24 animate-pulse rounded-full bg-accent-green/10 blur-2xl" />
        <div className="absolute right-[12%] top-[32%] h-20 w-20 animate-pulse rounded-full bg-accent-gold/15 blur-2xl" />
        <div className="absolute bottom-[16%] left-[30%] h-16 w-16 animate-pulse rounded-full bg-accent-green/10 blur-xl" />
      </div>

      <div className="relative mx-auto max-w-6xl">
        <p data-animate="down" className="reveal text-sm text-white/90 [text-shadow:0_2px_12px_rgba(0,0,0,0.65)]">
          <Link to="/" className="hover:text-accent-green">
            Home
          </Link>{' '}
          <span className="mx-2 text-white/70">&gt;</span>
          <span>{title}</span>
        </p>

        <h1
          data-animate="up"
          className="reveal mt-5 font-heading text-4xl text-white drop-shadow-[0_3px_16px_rgba(0,0,0,0.55)] sm:text-5xl"
        >
          {title}
        </h1>

        <div data-animate="up" data-delay="120" className="reveal mt-3 h-1 w-24 rounded bg-accent-green" />

        <p
          data-animate="up"
          data-delay="220"
          className="reveal mt-6 max-w-3xl text-base leading-relaxed text-white/90 [text-shadow:0_2px_14px_rgba(0,0,0,0.65)] sm:text-lg"
        >
          {subtitle}
        </p>
      </div>
    </section>
  )
}
