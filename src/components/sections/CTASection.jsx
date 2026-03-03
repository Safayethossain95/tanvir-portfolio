import PillButton from '../ui/PillButton'

export default function CTASection() {
  return (
    <section className='section-shell pb-16 text-center'>
      <p className='text-sm text-neutral-600'>Ready to join the winning side?</p>
      <div className='mt-5 inline-flex rounded-[40px] border border-neutral-400 bg-neutral-800 p-2 shadow-soft'>
        <PillButton>Connect</PillButton>
      </div>
    </section>
  )
}
