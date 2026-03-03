import SectionHeading from '../ui/SectionHeading'

export default function GoalsSection() {
  return (
    <section className='section-shell pb-16'>
      <SectionHeading center title='Your goals, my priority' />
      <div className='mt-8 grid gap-3 md:grid-cols-4'>
        <div className='rounded-md bg-white p-4 shadow-soft'>
          <p className='text-sm font-semibold'>Fast delivery</p>
          <p className='mt-2 text-xs text-neutral-600'>Structured process with weekly updates.</p>
        </div>
        <div className='rounded-md bg-white p-4 shadow-soft'>
          <p className='text-sm font-semibold'>Conversion driven</p>
          <p className='mt-2 text-xs text-neutral-600'>Interfaces designed around business outcomes.</p>
        </div>
        <div className='h-52 rounded-md bg-[linear-gradient(170deg,#331414,#f16952)] shadow-soft' />
        <div className='h-52 rounded-md bg-black shadow-soft' />
      </div>
    </section>
  )
}
