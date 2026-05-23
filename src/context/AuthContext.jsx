import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
  sendPasswordResetEmail,
  deleteUser,
  onAuthStateChanged,
} from "firebase/auth";

import {
  doc,
  getDoc,
  setDoc,
  serverTimestamp,
} from "firebase/firestore";

import { auth, db } from "../firebase";

/* Create Context */

const AuthContext =
  createContext();

/* Custom Hook */

export const useAuth = () => {
  return useContext(
    AuthContext
  );
};

/* Provider */

export const AuthProvider = ({
  children,
}) => {

  const [currentUser,
    setCurrentUser] =
    useState(null);

  const [loading,
    setLoading] =
    useState(true);

  const [role,
    setRole] =
    useState("user");

  /* Save User */

  const saveUserToFirestore =
    async (
      user,
      userRole = "user"
    ) => {

      const userRef = doc(
        db,
        "users",
        user.uid
      );

      const userSnap =
        await getDoc(
          userRef
        );

      if (
        !userSnap.exists()
      ) {

        await setDoc(
          userRef,
          {
            uid: user.uid,
            email:
              user.email,

            role: userRole,

            createdAt:
              serverTimestamp(),
          }
        );
      }

      const updatedSnap =
        await getDoc(
          userRef
        );

      setRole(
        updatedSnap.data().role
      );
    };

  /* Signup */

  const signup = async (
    email,
    password
  ) => {

    const result =
      await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

    await saveUserToFirestore(
      result.user
    );
  };

  /* Login */

  const login = (
    email,
    password
  ) => {

    return signInWithEmailAndPassword(
      auth,
      email,
      password
    );
  };

  /* Google Login */

  const googleLogin =
    async () => {

      const provider =
        new GoogleAuthProvider();

      const result =
        await signInWithPopup(
          auth,
          provider
        );

      await saveUserToFirestore(
        result.user
      );
    };

  /* Logout */

  const logout = () => {
    return signOut(auth);
  };

  /* Reset Password */

  const resetPassword = (
    email
  ) => {

    return sendPasswordResetEmail(
      auth,
      email
    );
  };

  /* Delete Account */

  const removeAccount =
    () => {

      return deleteUser(
        auth.currentUser
      );
    };

  /* Current User */

  useEffect(() => {

    const unsubscribe =
      onAuthStateChanged(
        auth,
        async (user) => {

          setCurrentUser(
            user
          );

          if (user) {

            const userRef =
              doc(
                db,
                "users",
                user.uid
              );

            const userSnap =
              await getDoc(
                userRef
              );

            if (
              userSnap.exists()
            ) {

              setRole(
                userSnap.data()
                  .role
              );
            }
          }

          setLoading(false);
        }
      );

    return unsubscribe;

  }, []);

  /* Values */

  const value = {

    currentUser,

    signup,

    login,

    logout,

    googleLogin,

    resetPassword,

    removeAccount,

    role,
  };

  return (
    <AuthContext.Provider
      value={value}
    >

      {!loading &&
        children}

    </AuthContext.Provider>
  );
};