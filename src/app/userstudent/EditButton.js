"use client";

import Link from "next/link";
import React from "react";
import EditIcon from "@mui/icons-material/Edit";

function EditButton({ ItemId }) {
  return (
    <Link href={`/userstudent/${ItemId}/update`}>
      <EditIcon
        style={{
          fontSize: "20px",
          color: "#6b7280",
          cursor: "pointer",
          transition: "0.2s",
        }}
      />
    </Link>
  );
}

export default EditButton;
