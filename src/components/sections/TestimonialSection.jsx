export default function TestimonialSection() {
  return (
    <section className='bg-black py-10 text-white md:py-20'>
      <div className='section-shell max-w-4xl'>
        <div className='grid items-start gap-6 md:grid-cols-[200px_1fr] md:gap-12'>
          <img
            src='https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/ca57befa-f865-42e4-9716-c16e9913628b.png'
            alt='Client portrait'
            className='h-[200px] w-full rounded-sm object-cover md:h-[270px]'
          />

          <div className='pt-1'>
            <p className='max-w-2xl text-[15px] font-medium leading-[1.35] text-[#f4f4f4] md:text-[37px] md:leading-[1.22]'>
              <span className='mr-2 text-[#ff3b24]'>//</span>
              Tanvir transformed our SaaS dashboard into something our users actually enjoy using. Task completion became noticeably
              faster, and we saw a significant increase in user engagement within weeks.
            </p>

            <div className='mt-5 md:mt-7'>
              <p className='text-[10px] text-[#f5f5f5] md:text-[12px]'>Aarav Kazi</p>
              <p className='mt-1 text-[9px] text-[#9fa3ab] md:text-[10px]'>Founder | LocalPanel Designer</p>
            </div>

            <div className='mt-7 flex items-center gap-2 text-[#c9ccd2]'>
              <span className='h-[2px] w-4 rounded-full bg-white' />
              <span className='h-[2px] w-1.5 rounded-full bg-[#656a73]' />
              <span className='h-[2px] w-1.5 rounded-full bg-[#656a73]' />
              <span className='h-[2px] w-1.5 rounded-full bg-[#656a73]' />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
