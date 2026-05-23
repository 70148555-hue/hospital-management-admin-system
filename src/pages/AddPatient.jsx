import { useState } from "react";

import {
  addDoc,
  collection,
} from "firebase/firestore";

import { db } from "../firebase";

import { useAuth } from "../context/AuthContext";

const AddPatient = () => {
  const { currentUser } =
    useAuth();

  const [patient, setPatient] =
    useState({
      name: "",
      age: "",
      gender: "",
      disease: "",
      phone: "",
      address: "",
      bloodGroup: "",
    });

  const handleChange = (e) => {
    setPatient({
      ...patient,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit =
    async (e) => {
      e.preventDefault();

      try {
        await addDoc(
          collection(db, "patients"),
          {
            ...patient,
            createdBy:
              currentUser.uid,
          }
        );

        alert(
          "Patient Added Successfully"
        );

        setPatient({
          name: "",
          age: "",
          gender: "",
          disease: "",
          phone: "",
          address: "",
          bloodGroup: "",
        });
      } catch (error) {
        console.log(error);
      }
    };

  return (
    <div className="container">
      <h2>Add Patient</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Patient Name"
          value={patient.name}
          onChange={handleChange}
        />

        <input
          type="number"
          name="age"
          placeholder="Age"
          value={patient.age}
          onChange={handleChange}
        />

        <input
          type="text"
          name="gender"
          placeholder="Gender"
          value={patient.gender}
          onChange={handleChange}
        />

        <input
          type="text"
          name="disease"
          placeholder="Disease"
          value={patient.disease}
          onChange={handleChange}
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          value={patient.phone}
          onChange={handleChange}
        />

        <input
          type="text"
          name="bloodGroup"
          placeholder="Blood Group"
          value={patient.bloodGroup}
          onChange={handleChange}
        />

        <input
          type="text"
          name="address"
          placeholder="Address"
          value={patient.address}
          onChange={handleChange}
        />

        <button type="submit">
          Add Patient
        </button>

      </form>
    </div>
  );
};

export default AddPatient;