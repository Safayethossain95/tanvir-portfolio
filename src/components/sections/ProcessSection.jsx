import SectionHeading from '../ui/SectionHeading'

const steps = [
  'Discovery and problem framing',
  'Wireframing and structure',
  'Visual design and component system',
  'Prototype and handoff',
]

export default function ProcessSection() {
  return (
    <section id='process' className='section-shell grid gap-8 py-16 md:grid-cols-[240px_1fr] md:items-start'>
      <div className='mock-shot h-72 rounded-md shadow-soft' />
      <div>
        <SectionHeading title='My process' subtitle='A simple and transparent pipeline focused on speed and quality.' />
        <ul className='mt-6 space-y-3'>
          {steps.map((step, i) => (
            <li key={step} className='rounded-md bg-white px-4 py-3 text-sm shadow-soft'>
              <span className='mr-2 font-bold text-neutral-400'>0{i + 1}</span>
              {step}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
