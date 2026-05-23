import {
  doc,
  getDoc,
} from "firebase/firestore";

import {
  useEffect,
  useState,
} from "react";

import {
  useParams,
} from "react-router-dom";

import { db } from "../firebase";

const PatientDetails = () => {
  const { id } =
    useParams();

  const [patient, setPatient] =
    useState(null);

  useEffect(() => {
    const fetchPatient =
      async () => {
        try {
          const patientRef = doc(
            db,
            "patients",
            id
          );

          const patientSnap =
            await getDoc(
              patientRef
            );

          if (
            patientSnap.exists()
          ) {
            setPatient(
              patientSnap.data()
            );
          }
        } catch (error) {
          console.log(error);
        }
      };

    fetchPatient();
  }, [id]);

  if (!patient) {
    return (
      <h2>Loading...</h2>
    );
  }

  return (
    <div className="details-container">

      <div className="details-card">

        <h1>
          Patient Profile
        </h1>

        <div className="details-grid">

          <div>
            <h3>Name</h3>
            <p>{patient.name}</p>
          </div>

          <div>
            <h3>Age</h3>
            <p>{patient.age}</p>
          </div>

          <div>
            <h3>Gender</h3>
            <p>{patient.gender}</p>
          </div>

          <div>
            <h3>Disease</h3>
            <p>{patient.disease}</p>
          </div>

          <div>
            <h3>Phone</h3>
            <p>{patient.phone}</p>
          </div>

          <div>
            <h3>Blood Group</h3>
            <p>
              {
                patient.bloodGroup
              }
            </p>
          </div>

          <div>
            <h3>Address</h3>
            <p>
              {patient.address}
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};

export default PatientDetails;