import { useState } from "react";  //useState hook import kiya

function App02() {
  const [dob, setDob] = useState("");  //current/default dob is ""  after update dob will be the selected date
  const [message, setMessage] = useState("");  //default message = "" after update message will be according to date (eligible/not eligible)

  function calculateAge(dateString) {   //calculating date from selected date
    const today = new Date();   // Creates a Date object for the current date and time. Example: Tue Aug 12 2025 10:15:30 GMT+0530
    const birthDate = new Date(dateString);   // convert "2000-05-10" → Wed May 10 2000 00:00:00 GMT+0530
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    // If birthday hasn't occurred yet this year, subtract one
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  }

  function handleSubmit(e) {
    e.preventDefault();  // Stop the form from reloading the page
    if (!dob) {
      setMessage("Please enter your date of birth.");
      return;
    }
    const age = calculateAge(dob);
    if (age >= 18) {
      setMessage(`Eligible! Your age is ${age}.`);
    } else {
      setMessage(`Not Eligible! Your age is ${age}.`);
    }
  }

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>Age Validator</h1>
      <form onSubmit={handleSubmit}>
        <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} style={{ padding: "8px", fontSize: "16px" }} /> 
        {/* e is event object ;; e.target is Target element ;; e.target.value is Value inside input enter by user */}
        <button type="submit" style={{ padding: "8px 16px", marginLeft: "10px", fontSize: "16px", cursor: "pointer" }} >
          Check
        </button>
      </form>
      {message && <p style={{ marginTop: "20px", fontSize: "18px" }}>{message}</p>}
    </div>
  );
}

export default App02;