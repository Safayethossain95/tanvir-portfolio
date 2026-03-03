import SectionHeading from '../ui/SectionHeading'
import { useUiStore } from '../../store/useUiStore'

const faqs = [
  {
    q: 'How fast can we start?',
    a: 'After a short discovery call, most projects start within 3 to 5 days.',
  },
  {
    q: 'Do you design for mobile and desktop?',
    a: 'Yes. Every flow is built with responsive behavior from the beginning.',
  },
  {
    q: 'Can you work with developers directly?',
    a: 'Yes. I provide organized Figma files, annotations, and async support.',
  },
  {
    q: 'Do you revise designs?',
    a: 'Revisions are included in every package with weekly feedback loops.',
  },
]

export default function FAQSection() {
  const activeFaq = useUiStore((state) => state.activeFaq)
  const setActiveFaq = useUiStore((state) => state.setActiveFaq)

  return (
    <section className='section-shell py-16'>
      <SectionHeading center title='Questions? Let us clarify' />
      <div className='mx-auto mt-8 grid max-w-4xl gap-3 md:grid-cols-[1fr_220px]'>
        <div className='space-y-2'>
          {faqs.map((faq, index) => {
            const open = activeFaq === index
            return (
              <div key={faq.q} className='rounded-md bg-white p-4 shadow-soft'>
                <button className='flex w-full items-center justify-between text-left text-sm font-semibold' onClick={() => setActiveFaq(index)}>
                  {faq.q}
                  <span>{open ? '-' : '+'}</span>
                </button>
                {open ? <p className='mt-3 text-sm text-neutral-600'>{faq.a}</p> : null}
              </div>
            )
          })}
        </div>
        <aside className='rounded-md bg-neutral-800 p-4 text-white shadow-soft'>
          <p className='text-sm font-semibold'>Need direct help?</p>
          <p className='mt-2 text-xs text-neutral-300'>Send details and get a tailored response within 24h.</p>
        </aside>
      </div>
    </section>
  )
}
