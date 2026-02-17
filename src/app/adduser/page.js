"use client";
import React, { useState } from "react";
import styles from "./AddUser.module.css";

function AddUser() {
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
   
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Form Data:", formData);
    alert("User Added Successfully!");

    let res = await fetch(`http://localhost:3000/api/user`, {
      method: "POST",
      body: JSON.stringify(formData),
    });
    res = await res.json();
    console.log(res)
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2 className={styles.title}>Add New User</h2>

        <form onSubmit={handleSubmit} className={styles.form}>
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
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddUser;
