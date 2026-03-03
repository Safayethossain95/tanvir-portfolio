import PillButton from '../ui/PillButton'
import SectionHeading from '../ui/SectionHeading'
import { useUiStore } from '../../store/useUiStore'

const plans = {
  Standard: ['1 product flow', 'Responsive screens', 'Design system basics', 'Developer handoff'],
  Premium: ['Multi-flow app design', 'Micro interactions', 'Advanced component system', 'Priority support'],
}

export default function PricingSection() {
  const selectedPlan = useUiStore((state) => state.selectedPlan)
  const setSelectedPlan = useUiStore((state) => state.setSelectedPlan)

  return (
    <section id='pricing' className='section-shell py-16'>
      <SectionHeading title='Transparent pricing' subtitle='Simple packages with clear output and timeline.' />
      <div className='mt-8 grid gap-4 md:grid-cols-[1fr_1.5fr]'>
        <div className='space-y-4 rounded-md bg-white p-5 shadow-soft'>
          <p className='text-sm text-neutral-600'>Choose package</p>
          <div className='flex gap-2'>
            <button
              className={`rounded-full px-4 py-2 text-xs font-semibold ${selectedPlan === 'Standard' ? 'bg-black text-white' : 'bg-neutral-100'}`}
              onClick={() => setSelectedPlan('Standard')}
            >
              Standard
            </button>
            <button
              className={`rounded-full px-4 py-2 text-xs font-semibold ${selectedPlan === 'Premium' ? 'bg-black text-white' : 'bg-neutral-100'}`}
              onClick={() => setSelectedPlan('Premium')}
            >
              Premium
            </button>
          </div>
          <PillButton>Book Discovery</PillButton>
        </div>

        <div className='rounded-md bg-[#f2f2f2] p-5 shadow-soft'>
          <p className='text-lg font-bold'>{selectedPlan} Plan</p>
          <ul className='mt-4 space-y-2 text-sm'>
            {plans[selectedPlan].map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
