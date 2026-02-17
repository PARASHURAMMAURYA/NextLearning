"use client";

import { useParams } from "next/navigation";

export default function StudentDetail() {
  const params = useParams();

  return (
    <div>
      <h2>Student Detail Page</h2>
      <p>Student ID: {params.student}</p>
    </div>
  );
}
