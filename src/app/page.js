"use client";
import Link from "next/link";
import styles from "./page.module.css";
import { useRouter } from "next/navigation";
import chakra from "../../public/chakra.png";
import Image from "next/image";
export default function Home() {
  const router = useRouter();

  return (
    <main className={styles.container}>
      {/* <h1 className={styles.heading}>Basic Routing</h1> */}

      {/* <div className={styles.links}>
        <Link href="/login" className={styles.link}>
          Login
        </Link>
        <Link href="/about" className={styles.link}>
          About
        </Link>  
      </div> */}

      <div className={styles.buttons}>
        <button className={styles.button} onClick={() => router.push("/login")}>
          Go to Login
        </button>

        <button
          className={styles.buttonSecondary}
          onClick={() => router.push("/about")}
        >
          Go to About
        </button>
        <Link href="/userstudent" className={styles.link}>
          User List
        </Link>
        <Link href="/adduser" className={styles.link}>
          Add User
        </Link>
        <Link href="/addproduct" className={styles.link}>
          Add Product
        </Link>
      </div>
      <div style={{ marginTop: "40px" }} className="animate-spin">
        <Image src={chakra} alt="Profile Image" width={200} height={200} />
      </div>
    </main>
  );
}
