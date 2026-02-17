"use client"

import React from 'react'
import EditIcon from "@mui/icons-material/Edit";
import Link from "next/link";

function EditButton({ItemId}) {
  return (
     <>
      <Link href={`/addproduct?_id=${ItemId}`}>
                      <EditIcon
                        style={{
                          fontSize: "20px",
                          color: "#6b7280",
                          cursor: "pointer",
                          transition: "0.2s",
                        }}
                      />
                    </Link>
     </>
  )
}

export default EditButton