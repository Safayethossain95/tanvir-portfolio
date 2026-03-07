import { useState } from 'react'

const pricingOptions = {
  Project: {
    price: '$1,000',
    note: 'Best for MVP, Landing + Dashboard, Early SaaS.',
    items: [
      'UX research & product thinking',
      'Structured user flows & journey mapping',
      'Wireframes to high-fidelity UI',
      'Scalable design system foundation',
      'Interactive prototype for validation',
      'Developer-ready handoff',
    ],
  },
  Monthly: {
    price: '$2,000',
    note: 'Best for funded startups, scaling platforms & complex systems.',
    items: [
      'UX research & competitor insights',
      'User flow & interaction mapping',
      'Wireframes to high-fidelity UI',
      'Component-based design system',
      'Interactive prototype',
      'Design QA and iteration support',
    ],
  },
}

export default function PricingSection() {
  const [selectedOption, setSelectedOption] = useState('Project')
  const isMonthly = selectedOption === 'Monthly'
  const current = pricingOptions[selectedOption]

  return (
    <section id='pricing' className='relative overflow-hidden bg-[#f6f6f7] py-12 md:py-24'>
      <div className='pointer-events-none absolute -left-28 top-0 h-56 w-56 rounded-full bg-[#ff7a1a]/12 blur-3xl' />
      <div className='section-shell max-w-6xl'>
        <div className='text-center'>
          <h2 className='text-[30px] font-bold leading-[1] tracking-[-0.03em] text-[#0d1016] md:text-[64px]'>Transparent pricing</h2>
          <p className='mt-3 text-[11px] text-[#7d8490] md:mt-4 md:text-sm'>
            Every project is defined by clear deliverables, timelines, and expectations.
          </p>
        </div>

        <div className='mt-8 grid gap-5 rounded-2xl border border-[#e6e7ea] bg-white p-4 shadow-[0_2px_20px_rgba(16,20,30,0.04)] md:mt-10 md:grid-cols-[0.72fr_1.28fr] md:gap-8 md:p-8'>
          <div className='flex h-full flex-col'>
            <div className='flex items-center gap-2.5 md:gap-3'>
              <button
                className={`text-[14px] transition-colors md:text-[30px] ${isMonthly ? 'font-medium text-[#bcc1ca]' : 'font-semibold text-[#1c222f]'}`}
                onClick={() => setSelectedOption('Project')}
              >
                Project
              </button>
              <button
                className='relative inline-flex h-7 w-14 items-center rounded-full bg-[#ff6a0d] p-1'
                onClick={() => setSelectedOption(isMonthly ? 'Project' : 'Monthly')}
                aria-label='Toggle pricing mode'
                aria-pressed={isMonthly}
              >
                <span
                  className={`h-5 w-5 rounded-full bg-white shadow-sm transition-transform duration-300 ${isMonthly ? 'translate-x-7' : 'translate-x-0'}`}
                />
              </button>
              <button
                className={`text-[14px] transition-colors md:text-[30px] ${isMonthly ? 'font-semibold text-[#1c222f]' : 'font-medium text-[#bcc1ca]'}`}
                onClick={() => setSelectedOption('Monthly')}
              >
                Monthly
              </button>
            </div>

            <div className='mt-5 md:mt-6'>
              <p className='text-[30px] leading-none text-[#9aa3b1] md:text-[52px]'>
                From <span className='font-semibold text-[#131821]'>{current.price}</span>
              </p>
              <p className='mt-3 max-w-[300px] text-[11px] leading-relaxed text-[#9aa3b1] md:mt-4 md:text-sm'>
                Final pricing depends on scope and complexity.
              </p>
            </div>

            <div className='mt-auto pt-8 md:pt-12'>
              <p className='flex items-center gap-2 text-[11px] text-[#8d95a2] md:text-xs'>
                <span className='h-2 w-2 rounded-full bg-[#49c15f]' />
                Available to work
              </p>
              <button className='mt-3 rounded-full bg-black px-5 py-2.5 text-[11px] font-semibold text-white shadow-[0_8px_18px_rgba(0,0,0,0.24)] transition hover:bg-[#1c1c1c] md:px-6 md:py-3 md:text-sm'>
                Start My Project
              </button>
            </div>
          </div>

          <div
            className={`rounded-2xl bg-[#eff0f2] p-6 transition-transform duration-300 md:p-7 ${isMonthly ? 'rotate-[1.3deg]' : 'rotate-[0.5deg]'}`}
          >
            <h3 className='text-[16px] font-semibold text-[#141a24] md:text-[32px]'>What&apos;s included</h3>
            <ul className='mt-6 space-y-4 md:mt-10 md:space-y-6'>
              {current.items.map((item) => (
                <li key={item} className='flex items-start gap-4 text-[11px] text-[#545f6f] md:gap-6 md:text-sm'>
                  <span className='mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#ff6a0d] text-[10px] font-bold text-white'>
                    <svg viewBox='0 0 16 16' aria-hidden='true' className='h-3 w-3 fill-none stroke-current stroke-[3]'>
                      <path d='M3 8.5L6.2 11.5L13 4.5' />
                    </svg>
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className='mt-6 text-[11px] text-[#a1a8b4] md:mt-8 md:text-xs'>{current.note}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
