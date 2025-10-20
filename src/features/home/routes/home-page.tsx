import { Counter } from "../components/counter"
import styles from "./home-page.module.scss"

export const HomePage = () => {
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Open 5e Spell List</h2>
      <p className={styles.description}>
        This project follows Bulletproof React architecture standards with SCSS modules.
      </p>
      <Counter />
    </div>
  )
}
