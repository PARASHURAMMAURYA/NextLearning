import Link from "next/link";
import styles from "./layout.module.css";

export default function Layout({ children }) {
  return (
    <div className={styles.container}>
      <h1 className={styles.heading}>Login Portal</h1>

      <ul className={styles.navList}>
        <li>
          <Link href="/login" className={styles.navLink}>
            Main Login
          </Link>
        </li>
        <li>
          <Link href="/login/loginteacher" className={styles.navLink}>
            Teacher Login
          </Link>
        </li>
        <li>
          <Link href="/login/loginstudent" className={styles.navLink}>
            Student Login
          </Link>
        </li>
      </ul>

      <div className={styles.content}>{children}</div>
    </div>
  );
}
