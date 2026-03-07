import { useMemo, useState } from 'react'

const WEEK_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const TIME_SLOTS = ['10:00', '10:30', '11:00', '11:30', '12:00', '12:30', '13:00', '13:30', '14:00', '14:30']

function buildMonthCells(monthDate) {
  const year = monthDate.getFullYear()
  const month = monthDate.getMonth()
  const firstDay = new Date(year, month, 1)
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const leadingEmpty = (firstDay.getDay() + 6) % 7
  const cells = Array.from({ length: leadingEmpty }, () => null)

  for (let day = 1; day <= daysInMonth; day += 1) {
    cells.push(day)
  }

  while (cells.length % 7 !== 0) {
    cells.push(null)
  }

  return cells
}

function sameDay(a, b) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()
}

export default function Booking({ bookingApiUrl, onBookingSubmitted }) {
  const [currentMonth, setCurrentMonth] = useState(new Date(2024, 3, 1))
  const [selectedDate, setSelectedDate] = useState(new Date(2024, 3, 24))
  const [selectedTime, setSelectedTime] = useState('12:30')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [statusMessage, setStatusMessage] = useState('')
  const [statusType, setStatusType] = useState('idle')

  const monthCells = useMemo(() => buildMonthCells(currentMonth), [currentMonth])
  const monthLabel = useMemo(
    () => currentMonth.toLocaleString('en-US', { month: 'long', year: 'numeric' }),
    [currentMonth]
  )
  const selectedDateLabel = useMemo(
    () => selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }),
    [selectedDate]
  )
  const timeZone = useMemo(() => Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Dhaka', [])

  function goToPreviousMonth() {
    setCurrentMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() - 1, 1))
  }

  function goToNextMonth() {
    setCurrentMonth((prev) => new Date(prev.getFullYear(), prev.getMonth() + 1, 1))
  }

  function handleDateSelect(day) {
    if (!day) return
    const nextDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day)
    setSelectedDate(nextDate)
    setStatusMessage('')
    setStatusType('idle')
  }

  async function handleSubmitSelection() {
    if (!selectedDate || !selectedTime) {
      setStatusMessage('Select both a date and time first.')
      setStatusType('error')
      return
    }

    const endpoint = bookingApiUrl || import.meta.env.VITE_BOOKING_API_URL || '/api/bookings'
    const dateString = selectedDate.toISOString().slice(0, 10)
    const payload = {
      date: dateString,
      time: selectedTime,
      timeZone,
      startsAtLocal: `${dateString}T${selectedTime}:00`,
    }

    setIsSubmitting(true)
    setStatusMessage('')
    setStatusType('idle')

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        throw new Error(`Booking request failed with ${response.status}`)
      }

      const result = await response.json().catch(() => null)
      if (onBookingSubmitted) {
        onBookingSubmitted({ payload, result })
      }

      setStatusMessage('Selection sent successfully.')
      setStatusType('success')
    } catch (error) {
      setStatusMessage('Could not send selection. Check API endpoint and try again.')
      setStatusType('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section
      className='relative overflow-hidden bg-[#040608] py-16 text-white md:py-20 mt-10'
      style={{
        backgroundImage:
          "url('https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/99158448-728e-429e-8ce3-078594c5ad78.png')",
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div className='pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_12%_5%,rgba(130,130,130,0.22)_0%,rgba(7,9,12,0)_40%)]' />
      <div className='pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(rgba(255,255,255,0.08)_0.6px,transparent_0.6px)] [background-size:3px_3px]' />

      <div className='section-shell relative z-10 max-w-6xl'>
        <p className='text-[9px] font-semibold uppercase tracking-[0.3em] text-[#ff6a0d]'>Services</p>
        <h2 className='mt-4 max-w-[380px] text-[28px] font-bold leading-[1.05] tracking-[-0.02em] text-[#eceef3] md:text-[34px]'>
          Ready To Join
          <br />
          The Winning Side?
        </h2>

        <div className='mt-8 overflow-hidden rounded-2xl border border-[#20262f] bg-[#040608] md:grid md:grid-cols-[3.8fr_3.8fr_2.8fr]'>
          <div className='border-b border-[#1f2530] p-5 md:border-b-0 md:border-r md:p-6'>
            <img
              src='https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/ca57befa-f865-42e4-9716-c16e9913628b.png'
              alt='Tanvir Rayhan'
              className='h-10 w-10 rounded-full border border-white/30 object-cover'
            />
            <p className='mt-3 text-[11px] text-[#cfd5dd]'>Tanvir Rayhan</p>
            <p className='mt-2 text-[24px] font-semibold leading-[1.08] text-white md:text-[28px]'>Let&apos;s Talk About Idea!</p>

            <div className='mt-6 space-y-3 text-[12px] text-[#d3d8df]'>
              <p className='flex items-center gap-3'>
                <span className='inline-flex h-4 w-4 items-center justify-center rounded-full border border-white/50 text-[9px]'>
                <img src="https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/0fd6e7f6-dac5-49ab-b8df-7541dc84c9e7.png" alt="" /></span>
                30 min
              </p>
              <p className='flex items-start gap-3 leading-relaxed'>
                <span className='mt-0.5 inline-flex h-4 w-4 items-center justify-center rounded border border-white/50 text-[9px]'>
                <img src="https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/93bddeab-d72c-4d3b-a3dc-d20fadd6354d.png" alt="" />
                </span>
                Web conferencing details provided upon confirmation.
              </p>
            </div>
          </div>

          <div className='border-b border-[#1f2530] p-5 md:border-b-0 md:border-r md:p-6'>
            <h3 className='text-center text-[13px] font-medium text-[#edf0f4]'>Select a Date &amp; Time</h3>
            <div className='mt-4 flex items-center justify-between'>
              <button
                className='text-xl text-[#c7cfdb] transition hover:text-white'
                aria-label='Previous month'
                onClick={goToPreviousMonth}
                type='button'
              >
                <img src="https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/2855ad30-1b6f-46f4-8714-d2d07c0c00ec.png" alt="" />
              </button>
              <p className='text-[20px] font-medium text-[#edf0f4] md:text-[22px]'>{monthLabel}</p>
              <button
                className='inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#032659] text-sm text-white transition hover:bg-[#0b3773]'
                aria-label='Next month'
                onClick={goToNextMonth}
                type='button'
              >
                <img src="https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/2f4ad26d-326b-40cb-9361-221fd529bc32.png" alt="" />
              </button>
            </div>

            <div className='mt-4 grid grid-cols-7 text-center text-[9px] uppercase tracking-[0.08em] text-[#9ea8b7]'>
              {WEEK_DAYS.map((weekday) => (
                <span key={weekday}>{weekday}</span>
              ))}
            </div>

            <div className='mt-2.5 grid grid-cols-7 gap-1 text-center text-[12px]'>
              {monthCells.map((day, idx) => {
                const isSelected =
                  day !== null && sameDay(selectedDate, new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day))
                return (
                  <button
                    key={`${idx}-${day ?? 'x'}`}
                    type='button'
                    onClick={() => handleDateSelect(day)}
                    disabled={!day}
                    className={`mx-auto inline-flex h-8 w-8 items-center justify-center rounded-full transition ${
                      day === null
                        ? 'cursor-default opacity-0'
                        : isSelected
                          ? 'bg-[#eceef2] text-[#0f141c] p-2'
                          : 'text-[#e5e8ee] hover:bg-[#0e203d] hover:text-[#d8dee8]'
                    }`}
                  >
                    {day ?? '.'}
                  </button>
                )
              })}
            </div>

            <div className='mt-8'>
              <p className='text-[12px] font-medium'>Time zone</p>
              <p className='mt-2 text-[11px] text-[#cdd3dd]'>{timeZone}</p>
            </div>
          </div>

          <div className='p-5 md:p-6'>
            <h3 className='text-[16px] font-medium text-[#f1f3f7] md:text-[18px]'>{selectedDateLabel}</h3>
            <div className='mt-4 space-y-2'>
              {TIME_SLOTS.map((slot) => {
                const isSelected = selectedTime === slot
                return (
                  <button
                    key={slot}
                    type='button'
                    onClick={() => setSelectedTime(slot)}
                    className={`w-full rounded-lg border px-3 py-2 text-center text-[11px] transition ${
                      isSelected
                        ? 'border-[#8ca8d3] bg-[#0f213e] text-white'
                        : 'border-[#2f3f56] text-[#dbe0e8] hover:border-[#4f6a90]'
                    }`}
                  >
                    {slot}
                  </button>
                )
              })}
            </div>

            <button
              type='button'
              onClick={handleSubmitSelection}
              disabled={isSubmitting}
              className='mt-4 w-full rounded-lg bg-[#1b3f73] px-3 py-2 text-[11px] font-semibold text-white transition hover:bg-[#285594] disabled:cursor-not-allowed disabled:opacity-60'
            >
              {isSubmitting ? 'Sending...' : 'Send Selection'}
            </button>

            {statusMessage ? (
              <p className={`mt-2 text-[10px] ${statusType === 'error' ? 'text-[#fca5a5]' : 'text-[#a7f3d0]'}`}>{statusMessage}</p>
            ) : null}
          </div>
        </div>

        <div className='mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5'>
          <a href='#' className='rounded-2xl border border-[#223149] bg-[#070b12] px-4 py-3'>
            <div className='flex items-center gap-2.5'>
              <img
                src='https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/548ddd03-31d4-4601-b2d9-f839a4c67d61.png'
                alt='Tanvir Rayhan profile'
                className='h-8 w-8 rounded-full object-cover'
              />
              <p className='text-[10px] text-[#aab4c3]'>Tanvir Rayhan</p>
            </div>
            <p className='mt-3 flex gap-3 text-[12px] font-semibold text-[#ff7a1a]'>
              Touch with me <span className='text-[14px]'><img src="https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/e28c0dc9-c719-48c0-8d9d-0c36376118ef.png" alt="" /></span>
            </p>
          </a>

          <a href='#' className='rounded-2xl border border-[#223149] bg-[#070b12] px-4 py-3 text-[#d6dce6]'>
            <p className='text-[10px] text-[#9ca8ba]'>Connect</p>
            <p className='mt-3 flex items-center gap-2 text-[12px] font-medium'>
              <img
                src='https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/75b98b61-31c7-4d78-849e-3c40511eaf85.png'
                alt='LinkedIn icon'
                className='h-5 w-5 object-contain'
              />
              LinkedIn
            </p>
          </a>

          <a href='#' className='rounded-2xl border border-[#223149] bg-[#070b12] px-4 py-3 text-[#d6dce6]'>
            <p className='text-[10px] text-[#9ca8ba]'>Explorations</p>
            <p className='mt-3 flex items-center gap-2 text-[12px] font-medium'>
              <img
                src='https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/1dfe52a8-5218-4560-8f60-40264f430545.png'
                alt='Dribbble icon'
                className='h-5 w-5 object-contain'
              />
              Dribble
            </p>
          </a>

          <a href='#' className='rounded-2xl border border-[#223149] bg-[#070b12] px-4 py-3 text-[#d6dce6]'>
            <p className='text-[10px] text-[#9ca8ba]'>Explorations</p>
            <p className='mt-3 flex items-center gap-2 text-[12px] font-medium'>
              <img
                src='https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/354c6126-9a75-47c5-94d7-e0a230f04397.png'
                alt='Behance icon'
                className='h-5 w-5 object-contain'
              />
              Behance
            </p>
          </a>

          <a href='#' className='rounded-2xl border border-[#223149] bg-[#070b12] px-4 py-3 text-[#d6dce6]'>
            <p className='text-[10px] text-[#9ca8ba]'>Follow</p>
            <p className='mt-3 flex items-center gap-2 text-[12px] font-medium'>
              <img
                src='https://bponi.sgp1.cdn.digitaloceanspaces.com/bponi/file/c43d4ccc-2dcc-43f7-99fd-6bd2150de073.png'
                alt='Social icon'
                className='h-5 w-5 object-contain'
              />
              Behance
            </p>
          </a>
        </div>
      </div>
    </section>
  )
}
