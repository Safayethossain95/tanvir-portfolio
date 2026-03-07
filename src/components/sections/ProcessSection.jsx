const steps = [
  {
    id: '01',
    title: 'Research & Strategy',
    description: "I start with interviews, data, and analysis uncovering user pain points, business goals, and defining the brand's direction.",
  },
  {
    id: '02',
    title: 'Structure & Flow',
    description: 'I map journeys, sketch solutions, and build UX foundations: user flows, wireframes, and early tests. Strategy meets structure.',
  },
  {
    id: '03',
    title: 'Visual Design & Prototyping',
    description: 'I craft a design system, UI, animations, and brand identity. Then prototype it all into a real, testable experience.',
  },
  {
    id: '04',
    title: 'Launch, Test & Improve',
    description: 'After launch, I validate with live users, real data, and feedback. Then refine because iteration is part of the product.',
  },
]

export default function ProcessSection() {
  return (
    <section id='process' className='py-12 md:py-16'>
      <div className='mx-auto max-w-7xl rounded-xl px-4 py-8 md:px-10 md:py-14'>
        <div className='grid gap-8 md:grid-cols-[6fr_7fr] md:gap-16'>
          <div className='mx-auto w-full'>
            <img
              src='https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/7bd6928a-48c2-4053-953a-7e551d17947d.png'
              alt='Process preview'
              className='w-full object-contain'
            />
          </div>

          <div>
            <h2 className='text-[32px] font-bold leading-[1] tracking-[-0.03em] text-[#0b0f18] md:text-[72px]'>My process</h2>
            <p className='mt-3 max-w-2xl text-[12px] leading-[1.7] text-[#68707d] md:mt-4 md:text-[22px]'>
              I don&apos;t guess. I research, test, and build around what actually works for your users.
            </p>

            <ul className='mt-7 space-y-5 md:mt-14 md:space-y-9'>
              {steps.map((step) => (
                <li key={step.id} className='flex items-start gap-3 md:gap-5'>
                  <span className='mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#cfd2d7] text-[9px] font-semibold text-[#3d444f] md:h-10 md:w-10 md:text-sm'>
                    {step.id}
                  </span>
                  <div>
                    <h3 className='text-[18px] font-bold leading-tight text-[#111620] md:text-[33px]'>{step.title}</h3>
                    <p className='mt-1.5 max-w-3xl text-[12px] leading-[1.7] text-[#6c7380] md:mt-2 md:text-[18px]'>{step.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
