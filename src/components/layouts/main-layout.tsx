import { Outlet } from "react-router-dom"
import styles from "./main-layout.module.scss"

export const MainLayout = () => {
  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <h1>React Vite Boilerplate</h1>
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
      <footer className={styles.footer}>
        <p>Built with Vite + React + SCSS Modules</p>
      </footer>
    </div>
  )
}
