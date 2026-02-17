"use client";
import { useRouter } from "next/navigation";
import React from "react";
import styles from "../../page.module.css";

function Button() {
  const router = useRouter();

  return (
    <button className={styles.buttonSecondary} onClick={() => router.back()}>
      back
    </button>
  );
}

export default Button;
