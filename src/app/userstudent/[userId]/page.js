import React from "react";
import Button from "./Button";

async function getUser(Id) {
  let data = await fetch(`http://localhost:3000/api/user/${Id}`);
  data = await data.json();
  return data.result;
}

export default async function StudentDetail(props) {
  const params = await props.params;
  console.log(params);
  const Userdata = await getUser(params.userId);
  console.log(Userdata);

  return (
    <div
      style={{
        maxWidth: "420px",
        margin: "40px auto",
        padding: "20px",
        borderRadius: "16px",
        background: "linear-gradient(135deg, #667eea, #764ba2)",
        color: "#fff",
        boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div>
        <h2
          style={{
            textAlign: "center",
            marginBottom: "16px",
            fontSize: "22px",
            fontWeight: "bold",
          }}
        >
          Student Detail of - {Userdata.name}
        </h2>

        <div
          style={{
            background: "#fff",
            color: "#333",
            borderRadius: "12px",
            padding: "16px",
          }}
        >
          <h4 style={{ margin: "8px 0", fontSize: "16px" }}>
            Name: {Userdata.name}
          </h4>
          <h4 style={{ margin: "8px 0", fontSize: "16px" }}>
            Email: {Userdata.email}
          </h4>
          <h4 style={{ margin: "8px 0", fontSize: "16px" }}>
            Age: {Userdata.age}
          </h4>
        </div>
      </div>
      <div style={{display:"flex",justifyContent:"end",marginTop:"10px"}}>
         <Button/>
      </div>
    </div>
  );
}
