import { useState } from 'react'

const services = [
  {
    id: '01',
    title: 'Webapps',
    subtitle: 'Web-apps',
    description: 'Clean, scalable web experiences designed to solve real problems and support long-term growth.',
    image: 'https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/a5dbc74c-129b-489b-9993-477523a65a50.png',
  },
  {
    id: '02',
    title: 'SAAS',
    subtitle: 'SaaS Products',
    description: 'Intuitive SaaS experiences that simplify complexity, improve adoption, and retain users over time.',
    image: 'https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/8a06604f-151a-4ad0-9989-6a48962783ce.png',
  },
  {
    id: '03',
    title: 'Mobile Apps',
    subtitle: 'Mobile Apps',
    description: 'Human-centered mobile designs built for speed, clarity, and everyday user behavior.',
    image: 'https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/7a0ae6ed-68ba-4879-b584-ca76928ad931.png',
  },
  {
    id: '04',
    title: 'Design System',
    subtitle: 'Design Systems',
    description: 'Flexible design systems that bring consistency, scale faster, and keep teams aligned.',
    image: 'https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/5550879c-a0f3-4ba9-8635-889d49fb9112.png',
  },
]

export default function ServicesBandSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeService = services[activeIndex]

  return (
    <section className='py-10 md:py-12'>
      <div className='w-full bg-[#040507]'>
        <div className='section-shell'>
          <article className='rounded-xl px-4 py-7 text-white md:px-10 md:py-20'>
            <div className='grid gap-7 md:grid-cols-[280px_1fr] md:items-center md:gap-10'>
            <div>
              <div className='rounded-md border border-[#1a1b1f] bg-[#0a0b0f] p-2'>
                <img src={activeService.image} alt={activeService.title} className='h-[140px] w-full rounded object-cover md:h-[165px]' />
              </div>
              <p className='mt-4 text-[11px] text-[#8a8e95] md:text-xs'>{activeService.subtitle}</p>
              <p className='mt-2 max-w-[260px] text-[11px] leading-5 text-[#e6e6e7] md:max-w-[220px] md:text-xs md:leading-6'>
                {activeService.description}
              </p>
            </div>

            <div>
              {services.map((service, index) => {
                const active = index === activeIndex
                return (
                  <button
                    key={service.id}
                    type='button'
                    onMouseEnter={() => setActiveIndex(index)}
                    onFocus={() => setActiveIndex(index)}
                    className='group w-full border-b border-[#1a1b1f] py-1 text-left md:py-2'
                  >
                    <span
                      className={`relative inline-block pr-10 text-[34px] font-medium leading-[1.08] tracking-[-0.03em] md:pr-14 md:text-[74px] ${active ? 'text-white' : 'text-[#2c2f36]'}`}
                    >
                      {service.title}
                      <span
                        className={`absolute right-0 top-[0.16em] text-[9px] font-bold tracking-[0.1em] md:top-[0.1em] md:text-xs ${
                          active ? 'text-[#ff5b4e]' : 'text-[#5d616a]'
                        }`}
                      >
                        {'{ '}{service.id}{' }'}
                      </span>
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
          </article>
        </div>
      </div>
    </section>
  )
}
