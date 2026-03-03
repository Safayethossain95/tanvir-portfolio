import SectionHeading from '../ui/SectionHeading'

export default function AboutSection() {
  return (
    <section className='noise-band py-16 text-white'>
      <div className='section-shell grid gap-8 md:grid-cols-2'>
        <div>
          <SectionHeading eyebrow='About me' title='Designing digital products for founders and teams globally' />
          <p className='mt-4 text-sm text-neutral-300'>
            I help teams ship polished products with better onboarding, clearer workflows, and stronger interfaces.
          </p>
        </div>
        <div className='h-64 rounded-md bg-[linear-gradient(145deg,#4c4c4c,#1f1f1f)]' />
      </div>
    </section>
  )
}
