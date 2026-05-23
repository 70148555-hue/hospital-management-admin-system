import {
  addDoc,
  collection,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
} from "firebase/firestore";

import {
  useEffect,
  useState,
} from "react";

import { useParams } from "react-router-dom";

import { db } from "../firebase";

import { useAuth } from "../context/AuthContext";

const ChatRoom = () => {

  const { id } =
    useParams();

  const { currentUser } =
    useAuth();

  const [messages, setMessages] =
    useState([]);

  const [text, setText] =
    useState("");

  useEffect(() => {

    if (!currentUser)
      return;

    const q = query(
      collection(
        db,
        "messages"
      ),
      orderBy(
        "createdAt"
      )
    );

    const unsubscribe =
      onSnapshot(
        q,
        (snapshot) => {

          const data =
            snapshot.docs
              .map((doc) => ({
                id: doc.id,
                ...doc.data(),
              }))
              .filter(
                (msg) =>
                  (
                    msg.sender ===
                      currentUser.uid &&
                    msg.receiver === id
                  ) ||
                  (
                    msg.sender ===
                      id &&
                    msg.receiver ===
                      currentUser.uid
                  )
              );

          setMessages(data);
        }
      );

    return unsubscribe;

  }, [id, currentUser]);

  const sendMessage =
    async (e) => {

      e.preventDefault();

      if (
        text.trim() === ""
      )
        return;

      await addDoc(
        collection(
          db,
          "messages"
        ),
        {
          text,

          sender:
            currentUser.uid,

          receiver: id,

          createdAt:
            serverTimestamp(),
        }
      );

      setText("");
    };

  return (
    <div
      style={{
        padding: "40px",
      }}
    >

      <h1>
        Chat Room
      </h1>

      <div
        style={{
          background:
            "white",

          height: "400px",

          padding: "20px",

          overflowY:
            "scroll",

          marginBottom:
            "20px",

          borderRadius:
            "10px",
        }}
      >

        {messages.length === 0 ? (

          <h3>
            No messages yet
          </h3>

        ) : (

          messages.map((msg) => (

            <div
              key={msg.id}
              style={{
                textAlign:
                  msg.sender ===
                  currentUser.uid
                    ? "right"
                    : "left",

                marginBottom:
                  "15px",
              }}
            >

              <span
                style={{
                  background:
                    msg.sender ===
                    currentUser.uid
                      ? "#2563eb"
                      : "#dbeafe",

                  color:
                    msg.sender ===
                    currentUser.uid
                      ? "white"
                      : "black",

                  padding:
                    "10px 15px",

                  borderRadius:
                    "10px",

                  display:
                    "inline-block",
                }}
              >
                {msg.text}
              </span>

            </div>
          ))
        )}

      </div>

      <form
        onSubmit={
          sendMessage
        }
      >

        <input
          type="text"

          placeholder="Type Message"

          value={text}

          onChange={(e) =>
            setText(
              e.target.value
            )
          }

          style={{
            width: "70%",
            padding: "12px",
          }}
        />

        <button
          type="submit"
        >
          Send
        </button>

      </form>

    </div>
  );
};

export default ChatRoom;