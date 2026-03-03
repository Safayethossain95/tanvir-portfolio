import PillButton from '../ui/PillButton'

const links = ['Work', 'Services', 'Process', 'Pricing', 'Contact']

export default function Header() {
  return (
    <header className='section-shell pt-6'>
      <div className='flex items-center justify-between'>
        <p className='text-xs font-bold uppercase tracking-[0.18em]'>tanvir</p>
        <nav className='hidden gap-6 text-sm md:flex'>
          {links.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className='text-neutral-700 hover:text-black'>
              {link}
            </a>
          ))}
        </nav>
        <PillButton>Book a call</PillButton>
      </div>
    </header>
  )
}
