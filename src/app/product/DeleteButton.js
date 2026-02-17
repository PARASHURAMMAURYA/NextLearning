"use client";

import React from "react";
import DeleteIcon from "@mui/icons-material/Delete";
import { useRouter } from "next/navigation";
 

function DeleteButton({ItemId}) {
  let router = useRouter();
    
  const handleDelete = async (ItemId) => {
    const res = await fetch(`http://localhost:3000/api/products/${ItemId}`, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
    });
    const data = await res.json();
    // getProducts();
  
    router.push("/product")
  };

  return (
    <span onClick={() => handleDelete(ItemId)}>
      <DeleteIcon
        style={{
          fontSize: "20px",
          color: "#6b7280",
          cursor: "pointer",
          transition: "0.2s",
        }}
      />
    </span>
  );
}

export default DeleteButton;
