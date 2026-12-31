import { signal } from '@lobejs/core'

export function Counter() {
  const count = signal(0)
  return <button onClick={() => count.update(n => n + 1)}>Count {count}</button>
}
