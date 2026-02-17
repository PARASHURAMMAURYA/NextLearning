"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import React from "react";

function AboutPage() {
  const router = useRouter();
  return (
    <>
      <div>About Page</div>
      <br />
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginLeft: "20px",
          marginRight: "20px",
        }}
      >
        <Link href="/about/aboutcollege">Go to about College</Link>
        <span> </span>
        <Link href="/about/aboutstudent">Go to about Student</Link>
      </div>

      <br />
      <button onClick={() => router.push("/")}>Go to Home</button>
    </>
  );
}

export default AboutPage;
