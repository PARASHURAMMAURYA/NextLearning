import Link from "next/link";
import React from "react";

function LoginPage() {
  return (
    <>
      <div>LoginPage</div>
      <br />
      <div>
        <Link href="/">Go to Home</Link>
        <br />
        <div
          style={{
            marginTop: "10px",
            display: "flex",
            justifyContent: "space-between",
            marginLeft: "20px",
            marginRight: "20px",
          }}
        >
          <Link href="/login/loginstudent">Go to login Student</Link>
          <Link href="/login/loginteacher">Go to login Teacher</Link>
        </div>
      </div>
    </>
  );
}

export default LoginPage;
