export default function GoalsSection() {
  return (
    <section className='section-shell pb-12 md:pb-16'>
      <div className='rounded-xl bg-[#fff] px-4 py-8 md:px-6 md:py-12'>
        <div className='mx-auto max-w-3xl text-center'>
          <h2 className='text-[26px] font-bold leading-[1] tracking-[-0.03em] text-[#090d16] md:text-[60px]'>
            Your goals, my priority
          </h2>
          <p className='mx-auto mt-3 max-w-lg text-[11px] leading-relaxed text-[#6a717d] md:mt-4 md:text-[13px]'>
            Every project is shaped around your users, your goals, and real-world impact from idea to execution.
          </p>
        </div>

        <div className='mt-4 grid gap-2.5 md:grid-cols-4 md:gap-3'>
          <img
            src='https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/20aab233-5ba1-4de8-82d0-9e3bdb6ca7ba.png'
            alt='Research and direction card'
            className=' w-full rounded-lg object-contain '
          />
          <img
            src='https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/2ae76dc0-821e-46a7-b5ef-878e99c27207.png'
            alt='Design and refinement card'
            className=' w-full rounded-lg object-contain '
          />
          <img
            src='https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/92bb50da-5bb5-43f3-aec0-dd030c63053a.png'
            alt='Real-time support card'
            className=' w-full rounded-lg object-contain '
          />
          <img
            src='https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/a6208750-8065-4ab9-afe7-0d31252af8a8.png'
            alt='Handoff and growth card'
            className=' w-full rounded-lg object-contain '
          />
        </div>
      </div>
    </section>
  )
}
