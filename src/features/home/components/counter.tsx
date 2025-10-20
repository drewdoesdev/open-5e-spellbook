"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import styles from "./counter.module.scss"

export const Counter = () => {
  const [count, setCount] = useState(0)

  return (
    <div className={styles.counter}>
      <h3 className={styles.title}>Counter Example</h3>
      <div className={styles.display}>{count}</div>
      <div className={styles.buttons}>
        <Button onClick={() => setCount(count - 1)}>Decrement</Button>
        <Button onClick={() => setCount(0)} variant="secondary">
          Reset
        </Button>
        <Button onClick={() => setCount(count + 1)}>Increment</Button>
      </div>
    </div>
  )
}
