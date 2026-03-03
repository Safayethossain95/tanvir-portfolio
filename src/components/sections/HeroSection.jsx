export default function HeroSection() {
  return (
    <section className='section-shell pb-14 pt-12 text-center md:pb-16 md:pt-16'>
      <div className='mx-auto flex w-fit items-center gap-3 rounded-full '>
        <p className='text-[20px] leading-none text-[#1b1f24] md:text-[24px]'>Tanvir is</p>
        <div className='relative h-[50px] w-[80px] bg-no-repeat rounded-full bg-[url("https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/10c7c2c7-3623-41b7-9905-3efa63110dc8.png")]'>
          <span className='absolute right-4 outline outline-white top-0 h-3 w-3 rounded-full border-2 border-[#ececec] bg-[#22c55e]' />
        </div>
        <div className='text-left'>
          <p className='text-[9px] font-extrabold uppercase tracking-[0.03em] text-[#38b54a] md:text-[10px]'>Available for partenship</p>
          <p className='text-[18px] leading-none text-[#1f2328] md:text-[22px]'>
            <span className='font-bold'>UX Designer</span> - 40% higher conversions via UX research
          </p>
        </div>
      </div>

      <h1
        className='mx-auto mt-6 max-w-[1050px] text-[50px] font-bold leading-[0.98] tracking-[-0.04em] md:text-[88px]'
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

      <div className='mt-10 flex justify-center gap-4'>
        <button className='flex items-center rounded-full bg-black px-10 py-4 text-[18px] font-normal text-white shadow-[0_8px_20px_rgba(0,0,0,0.18)] md:text-[20px]'>
          <span className='mr-3 text-[16px] md:text-[18px]'>
            <img src="https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/40a41433-d7ec-4ace-b6d4-5612ab7a04ca.png" className="w-6" alt="" />
          </span>
          Book a Meeting
        </button>
        <button className='flex items-center rounded-full border border-[#dbdbdb] bg-[#f4f4f4] px-10 py-4 text-[18px] font-normal text-[#222] shadow-[0_8px_20px_rgba(0,0,0,0.10)] md:text-[20px]'>
          <span className='mr-3 text-[16px] text-[#22c55e] md:text-[18px]'>
            <img src="https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/b1d2c7cb-baa8-4d38-9b7b-21460d5e7716.png" className="w-6" alt="" />
          </span>
          Let&apos;s Chat
        </button>
      </div>

      <div className="div relative">
        <div className="absolute w-10 h-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f2f2f2] " />

          <img src="https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/c3e5a506-c6cf-4840-9cd9-acced973f920.png" className="mx-auto mt-16 w-full max-w-[1200px]" alt="" />
        </div>
    
    </section>
  )
}
