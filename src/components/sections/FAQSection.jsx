import { useUiStore } from '../../store/useUiStore'

const faqs = [
  {
    q: 'What types of projects do you specialize in?',
    a: 'I design SaaS platforms, ERP systems, dashboards, and complex web and mobile applications focused on usability, scalability, and measurable business growth.',
  },
  {
    q: 'How do you approach a new project?',
    a: 'I start with discovery, map workflows, define priorities, then turn that into clear flows, wireframes, and high-fidelity UI.',
  },
  {
    q: 'Do you work with startups or enterprise teams?',
    a: 'I work with both. The process scales based on your product stage, team structure, and decision speed.',
  },
  {
    q: 'How do you ensure better conversions and performance?',
    a: 'I prioritize user clarity, reduce friction in key flows, and align decisions to measurable outcomes.',
  },
  {
    q: 'Do you work with developers?',
    a: 'Yes. I collaborate closely with developers through structured handoff, specs, and design QA support.',
  },
  {
    q: 'How long does a project usually take?',
    a: 'Most projects take 2-8 weeks depending on scope, review cycles, and feature complexity.',
  },
]

export default function FAQSection() {
  const activeFaq = useUiStore((state) => state.activeFaq)
  const setActiveFaq = useUiStore((state) => state.setActiveFaq)

  return (
    <section className='bg-[#f3f3f4] py-10 md:py-20'>
      <div className='section-shell max-w-6xl'>
        <div className='mx-auto max-w-4xl text-center'>
          <h2 className='text-[30px] font-bold leading-[0.98] tracking-[-0.03em] text-[#0d1118] md:text-[44px]'>
            Questions? Let&apos;s clarify
          </h2>
          <p className='mt-3 text-[11px] font-medium leading-relaxed text-[#7f8794] md:text-[12px]'>
            Quick answers to common questions about my process, services, and how we can work together.
          </p>
        </div>

        <div className='mx-auto mt-7 grid max-w-6xl gap-3 md:mt-10 md:grid-cols-[8fr_4fr] md:items-start md:gap-5'>
          <div className='space-y-2.5'>
            {faqs.map((faq, index) => {
              const open = activeFaq === index

              return (
                <div key={faq.q} className='rounded-[12px] border border-[#e3e5e9] bg-[#e5e7eb] px-4 py-3 md:px-5 md:py-4'>
                  <button
                    className='flex w-full items-center justify-between gap-4 text-left text-[11px] font-medium text-[#495364] md:text-[12px]'
                    onClick={() => setActiveFaq(index)}
                  >
                    <span>{faq.q}</span>
                    <span className='text-[18px] font-light leading-none text-[#586274]'>+</span>
                  </button>
                  {open ? <p className='mt-2.5 max-w-[92%] text-[11px] leading-[1.6] text-[#6d7685] md:text-[12px]'>{faq.a}</p> : null}
                </div>
              )
            })}
          </div>

          <aside className='flex min-h-[180px] flex-col rounded-2xl bg-[radial-gradient(circle_at_78%_35%,rgba(118,118,118,0.5)_0%,rgba(48,49,53,1)_48%,rgba(45,46,49,1)_100%)] p-4 text-white md:min-h-[200px] md:p-6'>
            <img
              src='https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/ca57befa-f865-42e4-9716-c16e9913628b.png'
              alt='Tanvir avatar'
              className='h-11 w-11 rounded-full border border-white/30 object-cover'
            />
            <p className='mt-4 max-w-[190px] text-[14px] font-semibold leading-[1.2] text-[#edf0f4] md:mt-5 md:text-[18px]'>
              <span className='block'>Feel free to reach out</span>
              <span className='block'>whenever you have</span>
              <span className='block text-[#bcc2cb]'>questions.</span>
            </p>
            <button className='mt-5 w-fit rounded-full bg-[#70767f] px-5 py-2 text-[10px] font-semibold text-[#f2f4f7] transition hover:bg-[#808690] md:mt-6 md:px-6 md:py-2.5 md:text-[11px]'>
              Ask Question
            </button>
          </aside>
        </div>
      </div>
    </section>
  )
}
