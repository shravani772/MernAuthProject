import React from "react";
import Signup from "./components/Signup";
import Signin from "./components/Signin";
import "./App.css";

function App() {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>MERN Authentication System</h1>

      <div style={styles.box}>
        <h2>Sign Up</h2>
        <Signup />
      </div>

      <div style={styles.box}>
        <h2>Sign In</h2>
        <Signin />
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "50px",
    fontFamily: "Arial"
  },
  heading: {
    marginBottom: "30px"
  },
  box: {
    border: "1px solid #ccc",
    padding: "20px",
    margin: "20px auto",
    width: "300px",
    borderRadius: "10px"
  }
};

export default App;