export default function PlaceholderArt({
  label = 'Eco Recycling Visual',
  className = '',
  image,
  alt,
  priority = false,
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-surface-2 via-surface to-primary-dark p-8 ${className}`}
    >
      {image && (
        <>
          <img
            src={image}
            alt={alt || label}
            loading={priority ? 'eager' : 'lazy'}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-white/16 via-transparent to-accent-green/12" />
        </>
      )}

      <div className={`absolute inset-0 ${image ? 'opacity-10' : 'opacity-22'}`}>
        <div className="h-full w-full bg-[linear-gradient(to_right,rgba(74,222,128,0.14)_1px,transparent_1px),linear-gradient(to_bottom,rgba(74,222,128,0.14)_1px,transparent_1px)] bg-[size:32px_32px]" />
      </div>
      <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-accent-green/25 blur-2xl" />
      <div className="absolute -bottom-10 left-8 h-28 w-28 rounded-full bg-accent-gold/20 blur-3xl" />
      <div className="relative z-10 flex h-full min-h-[240px] items-end">
        <p className="inline-block max-w-[20rem] rounded-xl border border-accent-green/30 bg-white/75 px-4 py-2 font-heading text-lg tracking-wide text-accent-bright">
          {label}
        </p>
      </div>
    </div>
  )
}
