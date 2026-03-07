import { useEffect, useState } from 'react'
import PillButton from '../ui/PillButton'

const links = ['Work', 'Services', 'Process', 'Pricing', 'Contact']

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    if (!isMenuOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isMenuOpen])

  return (
    <header className='section-shell relative z-40 pt-5 md:pt-6'>
      <div className='flex items-center justify-between'>
        <p className='text-xs font-bold uppercase tracking-[0.18em]'>tanvir</p>

        <nav className='hidden gap-6 text-sm md:flex'>
          {links.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className='text-neutral-700 hover:text-black'>
              {link}
            </a>
          ))}
        </nav>

        <div className='hidden md:block'>
          <PillButton>Book a call</PillButton>
        </div>

        <button
          type='button'
          className='inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 text-neutral-800 md:hidden'
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          <span className='sr-only'>{isMenuOpen ? 'Close menu' : 'Open menu'}</span>
          {isMenuOpen ? (
            <svg viewBox='0 0 24 24' className='h-5 w-5' fill='none' stroke='currentColor' strokeWidth='2' aria-hidden='true'>
              <path d='M6 6l12 12M18 6L6 18' />
            </svg>
          ) : (
            <svg viewBox='0 0 24 24' className='h-5 w-5' fill='none' stroke='currentColor' strokeWidth='2' aria-hidden='true'>
              <path d='M4 7h16M4 12h16M4 17h16' />
            </svg>
          )}
        </button>
      </div>

      <div
        className={`fixed inset-0 z-50 bg-white px-6 py-8 text-black transition-all duration-300 md:hidden ${
          isMenuOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        <div
          className={`mx-auto flex h-full max-w-md flex-col transition-transform duration-300 ${
            isMenuOpen ? 'translate-y-0' : '-translate-y-6'
          }`}
        >
          <div className='mb-8 flex items-center justify-between'>
            <p className='text-xs font-bold uppercase tracking-[0.18em] text-black'>tanvir</p>
            <button
              type='button'
              className='inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 text-black'
              aria-label='Close menu'
              onClick={() => setIsMenuOpen(false)}
            >
              <svg viewBox='0 0 24 24' className='h-5 w-5' fill='none' stroke='currentColor' strokeWidth='2' aria-hidden='true'>
                <path d='M6 6l12 12M18 6L6 18' />
              </svg>
            </button>
          </div>

          <nav className='flex flex-col gap-2'>
            {links.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className='rounded-xl px-4 py-3 text-[15px] text-black transition hover:bg-neutral-50'
                onClick={() => setIsMenuOpen(false)}
              >
                {link}
              </a>
            ))}
          </nav>

          <div className='mt-5'>
            <PillButton>Book a call</PillButton>
          </div>
        </div>
      </div>
    </header>
  )
}
