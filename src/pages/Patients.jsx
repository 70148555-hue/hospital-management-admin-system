import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
} from "firebase/firestore";

import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import { db } from "../firebase";

const Patients = () => {
  const [patients, setPatients] =
    useState([]);

  useEffect(() => {
    const unsubscribe =
      onSnapshot(
        collection(db, "patients"),
        (snapshot) => {
          const data =
            snapshot.docs.map(
              (doc) => ({
                id: doc.id,
                ...doc.data(),
              })
            );

          setPatients(data);
        }
      );

    return unsubscribe;
  }, []);

  const handleDelete =
    async (id) => {
      await deleteDoc(
        doc(db, "patients", id)
      );
    };

  return (
    <div className="dashboard">
      <h1>Patients List</h1>

      {patients.map((patient) => (
        <div
          className="patient-card"
          key={patient.id}
        >
          <h3>{patient.name}</h3>

          <p>
  Age: {patient.age}
</p>

<p>
  Disease:
  {patient.disease}
</p>

<p>
  Phone:
  {patient.phone}
</p>

          <Link
            to={`/patients/${patient.id}`}
          >
            <button>
              View
            </button>
          </Link>

          <button
            onClick={() =>
              handleDelete(
                patient.id
              )
            }
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
};

export default Patients;