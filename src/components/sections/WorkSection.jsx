import PillButton from '../ui/PillButton'

function ProjectGrid({ reverse = false }) {
  return (
    <div className={`grid gap-3 md:grid-cols-3 ${reverse ? 'md:[&>*:first-child]:order-2' : ''}`}>
      <div className='mock-shot h-52 rounded-md shadow-soft md:col-span-2 md:h-64' />
      <div className='grid gap-3'>
        <div className='mock-phone h-24 rounded-md shadow-soft md:h-[124px]' />
        <div className='h-24 rounded-md bg-neutral-300 shadow-soft md:h-[124px]' />
      </div>
    </div>
  )
}

export default function WorkSection() {
  return (
    <section id='work' className='section-shell space-y-14 pb-16'>
      <article className='space-y-4'>
        <ProjectGrid />
        <p className='text-sm text-neutral-700'>Mobile commerce product with conversion-focused onboarding and clean product visuals.</p>
        <PillButton>View Case Study</PillButton>
      </article>

      <article className='space-y-4'>
        <ProjectGrid reverse />
        <p className='text-sm text-neutral-700'>SaaS dashboard redesign with modular components and clear hierarchy for faster operations.</p>
        <PillButton>View Case Study</PillButton>
      </article>

      <div className='noise-band flex items-center justify-between gap-4 rounded-md px-6 py-8 text-white'>
        <p className='max-w-lg text-lg font-semibold'>Limited slots each month. Book now to secure your launch timeline.</p>
        <div className='flex gap-2'>
          <PillButton dark={false}>Projects</PillButton>
          <PillButton>Book Now</PillButton>
        </div>
      </div>
    </section>
  )
}
