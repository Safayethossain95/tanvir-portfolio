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
    <section id='process' className='py-16'>
      <div className='max-w-7xl mx-auto rounded-xl  px-4 py-10 md:px-10 md:py-14'>
        <div className='grid gap-10 md:grid-cols-[6fr_7fr] md:gap-16'>
          <div className='mx-auto w-full '>
            <img
              src='https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/7bd6928a-48c2-4053-953a-7e551d17947d.png'
              alt='Process preview'
              className='w-full object-contain'
            />
          </div>

          <div>
            <h2 className='text-[46px] font-bold leading-[1] tracking-[-0.04em] text-[#0b0f18] md:text-[72px]'>My process</h2>
            <p className='mt-4 max-w-2xl text-xs leading-[1.7] text-[#68707d] md:text-[22px]'>
              I don&apos;t guess. I research, test, and build around what actually works for your users.
            </p>

            <ul className='mt-10 space-y-7 md:mt-14 md:space-y-9'>
              {steps.map((step) => (
                <li key={step.id} className='flex items-start gap-4 md:gap-5'>
                  <span className='mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#cfd2d7] text-[10px] font-semibold text-[#3d444f] md:h-10 md:w-10 md:text-sm'>
                    {step.id}
                  </span>
                  <div>
                    <h3 className='text-base font-bold leading-tight text-[#111620] md:text-[33px]'>{step.title}</h3>
                    <p className='mt-2 max-w-3xl text-xs leading-[1.7] text-[#6c7380] md:text-[18px]'>{step.description}</p>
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
