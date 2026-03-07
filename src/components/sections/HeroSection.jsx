export default function HeroSection() {
  return (
    <section className='section-shell overflow-hidden pb-10 pt-8 text-center md:pb-16 md:pt-16'>
      <div className='mx-auto flex w-full max-w-[780px] flex-wrap items-center justify-center gap-2.5 rounded-full md:gap-3'>
        <p className='text-[14px] leading-none text-[#1b1f24] md:text-[24px]'>Tanvir is</p>
        <div className='relative h-[34px] w-[56px] rounded-full bg-[url("https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/10c7c2c7-3623-41b7-9905-3efa63110dc8.png")] bg-cover bg-center bg-no-repeat md:h-[50px] md:w-[80px]'>
          <span className='absolute right-4 outline outline-white top-0 h-3 w-3 rounded-full border-2 border-[#ececec] bg-[#22c55e]' />
        </div>
        <div className='text-left'>
          <p className='text-[8px] font-extrabold uppercase tracking-[0.03em] text-[#38b54a] md:text-[10px]'>Available for partenship</p>
          <p className='text-[12px] leading-snug text-[#1f2328] md:text-[22px]'>
            <span className='font-bold'>UX Designer</span> - 40% higher conversions via UX research
          </p>
        </div>
      </div>

      <h1
        className='mx-auto mt-5 max-w-[1050px] text-[34px] font-bold leading-[1] tracking-[-0.03em] md:mt-6 md:text-[88px]'
        style={{
          backgroundImage: 'linear-gradient(180deg, #06080c 0%, #3f4146 62%, #5f6063 100%)',
          WebkitBackgroundClip: 'text',
          backgroundClip: 'text',
          color: 'transparent',
        }}
      >
        Designing apps & SaaS
        <br />
        for founders and brands
        <br />
        who can&apos;t afford to fail
      </h1>

      <div className='mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4 md:mt-10'>
        <button className='flex w-full max-w-[240px] items-center justify-center rounded-full bg-black px-6 py-3 text-[13px] font-medium text-white shadow-[0_8px_20px_rgba(0,0,0,0.18)] md:max-w-none md:px-10 md:py-4 md:text-[20px]'>
          <span className='mr-2 text-[14px] md:mr-3 md:text-[18px]'>
            <img src='https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/40a41433-d7ec-4ace-b6d4-5612ab7a04ca.png' className='w-4 md:w-6' alt='' />
          </span>
          Book a Meeting
        </button>
        <button className='flex w-full max-w-[240px] items-center justify-center rounded-full border border-[#dbdbdb] bg-[#f4f4f4] px-6 py-3 text-[13px] font-medium text-[#222] shadow-[0_8px_20px_rgba(0,0,0,0.10)] md:max-w-none md:px-10 md:py-4 md:text-[20px]'>
          <span className='mr-2 text-[14px] text-[#22c55e] md:mr-3 md:text-[18px]'>
            <img src='https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/b1d2c7cb-baa8-4d38-9b7b-21460d5e7716.png' className='w-4 md:w-6' alt='' />
          </span>
          Let&apos;s Chat
        </button>
      </div>

      <div className='relative'>
        <div className='absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f2f2f2] md:h-10 md:w-10' />
        <img
          src='https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/c3e5a506-c6cf-4840-9cd9-acced973f920.png'
          className='mx-auto mt-10 w-full max-w-[1200px] md:mt-16'
          alt=''
        />
      </div>
    </section>
  )
}
