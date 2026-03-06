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
    <section className='bg-[#f3f4f6] py-16 md:py-24'>
      <div className='section-shell max-w-6xl'>
        <div className='mx-auto max-w-4xl text-center'>
          <h2 className='text-[46px] font-extrabold leading-[0.98] tracking-[-0.045em] text-[#0c1118] md:text-[66px]'>
            Questions? Let&apos;s clarify
          </h2>
          <p className='mt-5 text-[14px] font-medium leading-relaxed text-[#7f8794] md:text-[22px] md:leading-[1.35]'>
            Quick answers to common questions about my process, services, and how we can work together.
          </p>
        </div>

        <div className='mx-auto mt-10 grid max-w-6xl gap-4 md:grid-cols-[1fr_285px] md:items-start md:gap-4'>
          <div className='space-y-3'>
            {faqs.map((faq, index) => {
              const open = activeFaq === index

              return (
                <div key={faq.q} className='rounded-[14px] border border-[#eaebef] bg-[#e9ebef] px-5 py-4 md:px-7 md:py-5'>
                  <button
                    className='flex w-full items-center justify-between gap-5 text-left text-[23px] font-medium tracking-[-0.02em] text-[#414c5d] md:text-[31px]'
                    onClick={() => setActiveFaq(index)}
                  >
                    <span>{faq.q}</span>
                    <span className='text-[32px] font-normal leading-none text-[#4a5565]'>{open ? '\u2212' : '+'}</span>
                  </button>
                  {open ? <p className='mt-4 max-w-[92%] text-[17px] leading-[1.65] text-[#6f7785] md:text-[23px]'>{faq.a}</p> : null}
                </div>
              )
            })}
          </div>

          <aside className='flex min-h-[300px] flex-col rounded-2xl bg-[radial-gradient(circle_at_70%_30%,#575757_0%,#303235_55%,#2a2c2f_100%)] p-6 text-white'>
            <img
              src='https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/ca57befa-f865-42e4-9716-c16e9913628b.png'
              alt='Tanvir avatar'
              className='h-14 w-14 rounded-full border border-white/35 object-cover'
            />
            <p className='mt-8 max-w-[170px] text-[15px] font-medium leading-[1.35] text-[#eceff4] md:text-[21px]'>
              Feel free to reach out whenever you have questions.
            </p>
            <button className='mt-auto w-fit rounded-full bg-white/14 px-6 py-2.5 text-[13px] font-medium text-[#f6f7fa] ring-1 ring-white/20 transition hover:bg-white/20 md:text-[18px]'>
              Ask Question
            </button>
          </aside>
        </div>
      </div>
    </section>
  )
}
