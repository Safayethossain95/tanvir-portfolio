export default function SectionHeading({ eyebrow, title, subtitle, center = false }) {
  return (
    <div className={center ? 'text-center' : ''}>
      {eyebrow ? <p className='text-xs font-semibold uppercase tracking-[0.24em] text-[#ff7a1a]'>{eyebrow}</p> : null}
      <h2 className='mt-2 text-3xl font-extrabold leading-tight md:text-4xl'>{title}</h2>
      {subtitle ? <p className='mt-3 text-sm text-neutral-600 md:text-base'>{subtitle}</p> : null}
    </div>
  )
}
