"use client";
import React from "react";
import DeleteIcon from "@mui/icons-material/Delete";

function DeleteButton({ ItemId }) {
  const handleDelete = async() => {
    let res = await fetch(`http://localhost:3000/api/user/${ItemId}`,{
        method:"DELETE"
    })
       res =await res.json();
     if (res.success){
        alert("Data deleted Successfully")
     }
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
