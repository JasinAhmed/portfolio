import { useSyncExternalStore } from 'react'

const noSubscription = () => () => {}

// Geeft false in de geprerenderde HTML en tijdens hydration, daarna true.
// Zo toon ik knoppen die JavaScript nodig hebben pas als JavaScript echt draait.
export function useHasJs() {
  return useSyncExternalStore(noSubscription, () => true, () => false)
}

const timeFormat = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
  timeZone: 'Europe/Amsterdam',
})

function subscribeToClock(callback) {
  const interval = setInterval(callback, 10_000)
  return () => clearInterval(interval)
}

// Geeft de huidige tijd in Nederland, of null zonder JavaScript.
export function useLocalTime() {
  return useSyncExternalStore(
    subscribeToClock,
    () => timeFormat.format(new Date()),
    () => null,
  )
}
