import Link from "next/link";
import React from "react";
import EditButton from "./EditButton";
import DeleteButton from "./DeleteButton";

async function getUsers() {
  let data = await fetch("http://localhost:3000/api/user");
  data = await data.json();
  return data;
}

async function userStudent() {
  const users = await getUsers();
  console.log(users);

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "40px",
        background: "linear-gradient(135deg, #f5f7fa, #c3cfe2)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          background: "#fff",
          borderRadius: "16px",
          padding: "24px",
          boxShadow: "0 10px 25px rgba(0,0,0,0.15)",
        }}
      >
        <h3
          style={{
            textAlign: "center",
            marginBottom: "20px",
            fontSize: "22px",
            fontWeight: "bold",
            color: "#333",
          }}
        >
          👨‍🎓 User List
        </h3>

        {users.map((item) => (
          <div
            key={item.id}
            style={{
              padding: "12px 16px",
              marginBottom: "10px",
              borderRadius: "10px",
              background: "#f8f9ff",
              border: "1px solid #e0e4ff",
              transition: "0.2s",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            {/* User Name */}
            <Link
              href={`/userstudent/${item.id}`}
              style={{
                textDecoration: "none",
                color: "#4f46e5",
                fontSize: "16px",
                fontWeight: "500",
              }}
            >
              {item.name}
            </Link>

            {/* Edit Icon */}
            <div>
              <span style={{marginRight:"5px"}}>
                <EditButton ItemId={item.id} />
              </span>
              <span>
                <DeleteButton ItemId={item.id} />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default userStudent;
