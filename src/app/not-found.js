"use client";

import { useRouter } from "next/navigation";

export default function NotFound() {
  const router = useRouter();

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #0f172a, #020617)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          background: "#020617",
          borderRadius: "16px",
          padding: "40px 50px",
          textAlign: "center",
          boxShadow: "0 20px 40px rgba(0,0,0,0.5)",
          border: "1px solid #1e293b",
          maxWidth: "420px",
          width: "100%",
        }}
      >
        <h1
          style={{
            fontSize: "72px",
            fontWeight: "800",
            margin: "0",
            color: "#38bdf8",
          }}
        >
          404
        </h1>

        <h2
          style={{
            fontSize: "26px",
            margin: "10px 0",
            color: "#f8fafc",
          }}
        >
          Page Not Found
        </h2>

        <p
          style={{
            fontSize: "14px",
            color: "#94a3b8",
            marginBottom: "30px",
          }}
        >
          Oops! The page you’re looking for doesn’t exist or has been moved.
        </p>

        <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
          <button
            onClick={() => router.push("/")}
            style={{
              padding: "10px 20px",
              borderRadius: "8px",
              border: "none",
              cursor: "pointer",
              fontSize: "14px",
              fontWeight: "600",
              background: "#38bdf8",
              color: "#020617",
              transition: "0.2s",
            }}
          >
            Go Home
          </button>

          <button
            onClick={() => router.back()}
            style={{
              padding: "10px 20px",
              borderRadius: "8px",
              border: "1px solid #334155",
              cursor: "pointer",
              fontSize: "14px",
              fontWeight: "600",
              background: "transparent",
              color: "#e2e8f0",
              transition: "0.2s",
            }}
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
}
