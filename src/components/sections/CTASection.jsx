export default function CTASection() {
  const defaultBtnImg =
    'https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/fc3194a9-3eef-4972-a0e3-291ecb0616b0.png'
  const hoverBtnImg =
    'https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/89f1f796-671f-474e-b1da-b8619b7fc489.png'

  return (
    <section className='section-shell cta-mobile-shell overflow-hidden pb-16 text-center'>
      <img
        className='cta-mobile-title mx-auto my-10'
        src='https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/3a340c05-0de5-43e7-9a51-8b6ee6cc0532.png'
        alt=''
      />

      <div className='group cta-mobile-group relative mt-6 inline-flex'>
        <button type='button' className='cta-mobile-btn relative inline-block overflow-visible bg-transparent p-0 py-10'>
          <img
            src={defaultBtnImg}
            alt='Connect'
            className='cta-mobile-default block h-auto transition-opacity duration-300 group-hover:opacity-0'
          />
          <img
            src={hoverBtnImg}
            alt='Connect hover'
            className='cta-mobile-hover pointer-events-none absolute left-1/2 top-1/2 h-auto max-w-none -translate-x-1/2 -translate-y-[calc(55%)] opacity-0 transition-opacity duration-300 group-hover:opacity-100'
          />
        </button>
      </div>
    </section>
  )
}
