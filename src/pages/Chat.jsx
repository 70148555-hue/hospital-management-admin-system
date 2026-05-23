import {
  collection,
  onSnapshot,
} from "firebase/firestore";

import {
  useEffect,
  useState,
} from "react";

import { Link } from "react-router-dom";

import { db } from "../firebase";

import { useAuth } from "../context/AuthContext";

const Chat = () => {

  const [users, setUsers] =
    useState([]);

  const { currentUser } =
    useAuth();

  useEffect(() => {

    if (!currentUser)
      return;

    const unsubscribe =
      onSnapshot(
        collection(db, "users"),
        (snapshot) => {

          const data =
            snapshot.docs.map(
              (doc) => ({
                id: doc.id,
                ...doc.data(),
              })
            );

          const filtered =
            data.filter(
              (user) =>
                user.uid !==
                currentUser.uid
            );

          setUsers(filtered);
        }
      );

    return unsubscribe;

  }, [currentUser]);

  return (
    <div
      style={{
        padding: "40px",
      }}
    >

      <h1>
        Chat System
      </h1>

      <h3>
        Current User:
      </h3>

      <p>
        {currentUser?.email}
      </p>

      <hr />

      {users.length === 0 ? (

        <h3>
          No users found
        </h3>

      ) : (

        users.map((user) => (

          <div
            key={user.id}
            style={{
              background:
                "white",

              padding: "20px",

              marginBottom:
                "20px",

              borderRadius:
                "10px",

              boxShadow:
                "0px 2px 10px rgba(0,0,0,0.1)",
            }}
          >

            <h3>
              {user.email}
            </h3>

            <Link
              to={`/chat/${user.uid}`}
            >

              <button>
                Start Chat
              </button>

            </Link>

          </div>
        ))
      )}

    </div>
  );
};

export default Chat;