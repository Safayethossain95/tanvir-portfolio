export default function AboutSection() {
  return (
    <section className='bg-[#050607] py-10 text-white md:py-16'>
      <div className='section-shell'>
        <div className='grid gap-6 md:grid-cols-[220px_1fr] md:gap-12'>
          <div className='pt-2 md:pt-8'>
            <p className='text-[10px] font-bold uppercase tracking-[0.14em] text-[#ff583d]'>* Meet Tanvir</p>
            <h2 className='mt-3 text-[16px] font-semibold leading-[1.2] text-white md:text-[28px]'>
              I&apos;m the guy behind Tanvir - more than just a pixel-perfect designer.
            </h2>

            <ul className='mt-5 space-y-2 text-[11px] text-[#6f7886] md:text-[18px]'>
              <li className='flex items-center gap-2'>
                <span className='text-[#556173]'>-&gt;</span>
                UI/UX Designer
              </li>
              <li className='flex items-center gap-2'>
                <span className='text-[#556173]'>-&gt;</span>
                UX Architect
              </li>
              <li className='flex items-center gap-2'>
                <span className='text-[#556173]'>-&gt;</span>
                Product Strategist
              </li>
            </ul>
          </div>

          <div>
            <img
              src='https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/ca57befa-f865-42e4-9716-c16e9913628b.png'
              alt='Tanvir portrait in landscape'
              className='w-full rounded-sm object-cover'
            />

            <div className='mt-4 grid gap-5 md:grid-cols-[120px_1fr] md:gap-10'>
              <h3 className='font-serif text-[26px] leading-[0.95] text-white md:text-[38px]'>
                Hello
                <br />
                there!
              </h3>
              <div className='space-y-3 text-[11px] leading-[1.65] text-[#d7d8dc] md:space-y-4 md:text-[13px]'>
                <p>
                  I&apos;m Tanvir Rayhan, UX Designer specializing in SaaS platforms, ERP systems, and complex business applications.
                </p>
                <p>
                  I work at the intersection of product thinking and operational reality translating workflows, data, and business logic
                  into clear, scalable digital systems.
                </p>
                <p>
                  Over the past 3+ years, I&apos;ve designed procurement systems, HR platforms, billing solutions, internal tools, and
                  customer-facing applications. My focus is clarity, structure, and long-term usability not trends or visual noise.
                </p>
                <p>
                  I believe strong design reduces friction, supports decisions, and drives measurable business outcomes.
                </p>
                <p>
                  If you&apos;re building a product that demands structure, scalability, and strategic thinking
                  <span className='text-[#ff8b2d]'> - let&apos;s talk.</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
