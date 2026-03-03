export default function PillButton({ children, dark = true }) {
  return (
    <button
      className={`rounded-full px-5 py-2 text-xs font-semibold tracking-wide transition ${
        dark ? 'bg-black text-white hover:bg-neutral-800' : 'bg-white text-black hover:bg-neutral-100'
      }`}
    >
      {children}
    </button>
  )
}
