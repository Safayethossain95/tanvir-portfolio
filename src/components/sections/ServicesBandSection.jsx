export default function ServicesBandSection() {
  return (
    <section className='noise-band py-12 text-white'>
      <div className='section-shell grid gap-8 md:grid-cols-2 md:items-center'>
        <div className='h-40 rounded-md bg-neutral-900 p-4 shadow-soft' />
        <div>
          <p className='text-4xl font-semibold leading-tight'>Webapps</p>
          <p className='text-4xl font-light text-neutral-400'>SAAS</p>
          <p className='text-4xl font-light text-neutral-400'>Mobile Apps</p>
          <p className='text-4xl font-light text-neutral-400'>Design System</p>
        </div>
      </div>
    </section>
  )
}
