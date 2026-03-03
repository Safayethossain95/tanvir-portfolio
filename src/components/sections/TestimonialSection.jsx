export default function TestimonialSection() {
  return (
    <section className='noise-band py-16 text-white'>
      <div className='section-shell grid gap-6 md:grid-cols-[180px_1fr] md:items-center'>
        <div className='h-48 rounded-md bg-[linear-gradient(170deg,#5f4d3d,#2b251f)]' />
        <div>
          <p className='text-lg leading-relaxed'>
            Tanvir transformed our SaaS dashboard based on user behavior and business goals. We launched faster with fewer revisions.
          </p>
          <p className='mt-4 text-sm text-neutral-300'>Product Lead, B2B Startup</p>
        </div>
      </div>
    </section>
  )
}
