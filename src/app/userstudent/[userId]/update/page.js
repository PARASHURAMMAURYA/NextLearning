"use client";

import { useParams,useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import styles from "../../../adduser/AddUser.module.css";

function UpdateUser() {
  const params = useParams();
  const Id = params.userId;
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const fetchUserData = async (id) => {
    let res = await fetch(`http://localhost:3000/api/user/${id}`, {
      method: "GET",
    });
    res = await res.json();
    const data = res.result;
    setFormData(data);
  };

  useEffect(() => {
    fetchUserData(Id);
  }, []);

const handlUpdate = async (e) => {
  e.preventDefault();

  try {
    const res = await fetch(`http://localhost:3000/api/user/${Id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const data = await res.json();

    if (res.ok) {
      alert("User Updated Successfully!");
    
      router.push("/userstudent");
      fetchUserData()
      return data.result
    } else {
      alert("Update failed!");
      
    }
  } catch (error) {
    console.error("Error:", error);
    alert("Something went wrong!");
  }
};
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2 className={styles.title}>Update User Data</h2>

        <form onSubmit={handlUpdate} className={styles.form}>
          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            value={formData.name}
            onChange={handleChange}
            className={styles.input}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleChange}
            className={styles.input}
            required
          />

          <input
            type="number"
            name="age"
            placeholder="Enter Age"
            value={formData.age}
            onChange={handleChange}
            className={styles.input}
            required
          />

          <button type="submit" className={styles.button}>
            Update
          </button>
        </form>
      </div>
    </div>
  );
}

export default UpdateUser;
