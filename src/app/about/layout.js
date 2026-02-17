import Link from "next/link";
import styles from "./layout.module.css";

export default function Layout({ children }) {
  return (
    <div className={styles.container}>
      <h1 className={styles.heading}>About Portal</h1>

      <ul className={styles.navList}>
        <li>
          <Link href="/about" className={styles.navLink}>
           About Main
          </Link>
        </li>
        <li>
          <Link href="/about/aboutcollege" className={styles.navLink}>
           About Teacher
          </Link>
        </li>
        <li>
          <Link href="/about/aboutstudent" className={styles.navLink}>
           About Student 
          </Link>
        </li>
      </ul>

      <div className={styles.content}>{children}</div>
    </div>
  );
}
