import PillButton from '../ui/PillButton'

const defaultProjectImages = {
  left: 'https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/7266155c-5f0f-43db-95b2-be9bb5afabc3.png',
  rightTop: 'https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/5492c646-7a57-4e09-9ed3-b1830fe477c0.png',
  rightBottom: 'https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/d0ceae18-4a48-45fa-a93d-7e02cd71e6a8.png',
}

function ProjectGrid({ reverse = false, images = defaultProjectImages }) {
  const { left, rightTop, rightBottom } = { ...defaultProjectImages, ...images }

  return (
    <div className={`grid gap-3 md:grid-cols-[8fr_4fr] ${reverse ? 'md:[&>*:first-child]:order-2' : ''}`}>
      <img src={left} alt='Project showcase primary preview' className='w-full rounded-md object-cover shadow-soft' />
      <div className='grid gap-3 md:h-full md:grid-rows-2'>
        <img src={rightTop} alt='Project showcase secondary preview' className='w-full rounded-md object-cover shadow-soft md:h-full' />
        <img src={rightBottom} alt='Project showcase detail preview' className='w-full rounded-md object-cover shadow-soft md:h-full' />
      </div>
    </div>
  )
}

export default function WorkSection() {
  return (
    <section id='work' className='section-shell space-y-10 pb-14 md:space-y-14 md:pb-16'>
      <div className='mx-auto max-w-3xl py-2 text-center'>
        <p className='text-[10px] font-bold uppercase tracking-[0.3em] text-[#e3342f] md:text-sm'>Passionate Project</p>
        <h2 className='mx-auto mt-4 max-w-4xl text-[19px] font-bold uppercase leading-[1.28] tracking-[-0.01em] text-[#101521] md:mt-6 md:text-[30px]'>
          These are the projects that show what we do best for your brand, your company, and the results that drive growth.
        </h2>
      </div>

      <article className='space-y-4'>
        <ProjectGrid
          images={{
            left: 'https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/7266155c-5f0f-43db-95b2-be9bb5afabc3.png',
            rightTop: 'https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/5492c646-7a57-4e09-9ed3-b1830fe477c0.png',
            rightBottom: 'https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/d0ceae18-4a48-45fa-a93d-7e02cd71e6a8.png',
          }}
        />
        <p className='text-[12px] text-neutral-700 md:text-sm'>Mobile commerce product with conversion-focused onboarding and clean product visuals.</p>
        <PillButton>View Case Study</PillButton>
      </article>

      <article className='relative overflow-hidden rounded-md bg-[#fff]'>
        <img
          src='https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/cff59b34-ff0e-4c8e-8792-8594fc37c478.png'
          alt='Bkash icon'
          className='absolute right-3 top-3 h-10 w-10 rounded-xl object-cover md:right-4 md:top-4 md:h-12 md:w-12'
        />

        <h3 className='pr-12 text-[17px] font-bold uppercase leading-[1.2] text-[#131928] md:pr-16 md:text-[27px]'>BKASH - USER EXPERIENCE DESIGN</h3>
        <p className='mt-3 max-w-xl text-[12px] leading-[1.7] text-[#6a717d] md:mt-4 md:text-sm'>
          This case study looks at the mobile-first redesign of Sick.org&apos;s landing page. The study will focus on how the redesign improved user
          experience, increased mobile traffic. This case study looks at the mobile-first redesign of Sick.
        </p>

        <button className='mt-5 inline-flex items-center gap-2 rounded-full bg-black px-5 py-2.5 text-[11px] font-medium text-white shadow-[0_8px_20px_rgba(0,0,0,0.2)] md:mt-6 md:gap-3 md:px-6 md:py-3 md:text-xs'>
          <svg viewBox='0 0 24 24' className='h-5 w-5' fill='none' stroke='currentColor' strokeWidth='2' aria-hidden='true'>
            <rect x='3' y='5' width='18' height='16' rx='2' />
            <path d='M8 3v4M16 3v4M3 10h18' />
          </svg>
          View Case Study
        </button>
      </article>

      <article className='space-y-4'>
        <ProjectGrid
          images={{
            left: 'https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/17fd0598-ac5f-4f9b-a585-a5b42b2a8957.png',
            rightTop: 'https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/1775be6d-751b-4573-a945-3c1752e56fa5.png',
            rightBottom: 'https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/d8ee08c0-afc5-46c2-8501-b6924a150205.png',
          }}
        />
        <p className='text-[12px] text-neutral-700 md:text-sm'>Mobile commerce product with conversion-focused onboarding and clean product visuals.</p>
        <PillButton>View Case Study</PillButton>
      </article>

      <article className='relative overflow-hidden rounded-md bg-[#fff]'>
        <img
          src='https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/8974133d-d533-4788-802d-a0242ae5aa98.png'
          alt='Bkash icon'
          className='absolute right-3 top-3 h-10 w-10 rounded-xl object-cover md:right-4 md:top-4 md:h-12 md:w-12'
        />

        <h3 className='pr-12 text-[17px] font-bold uppercase leading-[1.2] text-[#131928] md:pr-16 md:text-[27px]'>BKASH - USER EXPERIENCE DESIGN</h3>
        <p className='mt-3 max-w-xl text-[12px] leading-[1.7] text-[#6a717d] md:mt-4 md:text-sm'>
          This case study looks at the mobile-first redesign of Sick.org&apos;s landing page. The study will focus on how the redesign improved user
          experience, increased mobile traffic. This case study looks at the mobile-first redesign of Sick.
        </p>

        <button className='mt-5 inline-flex items-center gap-2 rounded-full bg-black px-5 py-2.5 text-[11px] font-medium text-white shadow-[0_8px_20px_rgba(0,0,0,0.2)] md:mt-6 md:gap-3 md:px-6 md:py-3 md:text-xs'>
          <svg viewBox='0 0 24 24' className='h-5 w-5' fill='none' stroke='currentColor' strokeWidth='2' aria-hidden='true'>
            <rect x='3' y='5' width='18' height='16' rx='2' />
            <path d='M8 3v4M16 3v4M3 10h18' />
          </svg>
          View Case Study
        </button>
      </article>

      <article
        className='relative overflow-hidden rounded-xl bg-cover bg-center bg-no-repeat px-4 py-7 md:px-12 md:py-14'
        style={{
          backgroundImage: "url('https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/99158448-728e-429e-8ce3-078594c5ad78.png')",
        }}
      >
        <div className='absolute inset-0 bg-black/10' />
        <div className='relative grid gap-6 md:grid-cols-[1fr_auto] md:items-end md:gap-8'>
          <div>
            <p className='text-[11px] text-[#9ea4b0] md:text-sm'>Discover My Hidden MVP Designs</p>
            <h3 className='mt-3 max-w-xl text-[20px] font-bold leading-[1.2] text-white md:mt-4 md:text-[25px]'>
              My best MVP work stays behind the scenes, crafted for start-ups like yours.
            </h3>
          </div>

          <div className='flex flex-wrap items-center gap-3 md:justify-end'>
            <button className='inline-flex items-center gap-2 rounded-full bg-[#6f6f74] px-4 py-2 text-[11px] font-medium text-white md:px-6 md:py-3 md:text-sm'>
              <svg viewBox='0 0 24 24' className='h-4 w-4' fill='none' stroke='currentColor' strokeWidth='1.8' aria-hidden='true'>
                <circle cx='12' cy='12' r='9' />
                <path d='M3 12h18M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18' />
              </svg>
              Dribble Shots
            </button>
            <button className='inline-flex items-center gap-2 rounded-full bg-[#ff6a00] px-4 py-2 text-[11px] font-medium text-white md:px-6 md:py-3 md:text-sm'>
              <svg viewBox='0 0 24 24' className='h-4 w-4' fill='none' stroke='currentColor' strokeWidth='2' aria-hidden='true'>
                <rect x='4' y='10' width='16' height='10' rx='2' />
                <path d='M8 10V8a4 4 0 1 1 8 0v2' />
              </svg>
              Access My Secret Works
            </button>
          </div>
        </div>
      </article>
    </section>
  )
}
