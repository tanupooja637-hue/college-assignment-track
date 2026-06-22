import React, { useState } from "react";

function App() {
  const [assignments, setAssignments] = useState([]);
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [status, setStatus] = useState("Pending");

  const addAssignment = () => {
    if (title === "" || subject === "") {
      alert("Please fill all fields");
      return;
    }

    const newAssignment = {
      title,
      subject,
      status,
    };

    setAssignments([...assignments, newAssignment]);

    setTitle("");
    setSubject("");
    setStatus("Pending");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>College Assignment Submission Tracker</h1>

      <h2>Add Assignment</h2>

      <input
        type="text"
        placeholder="Assignment Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Subject"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
      />

      <br /><br />

      <select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option>Pending</option>
        <option>Submitted</option>
        <option>Late</option>
      </select>

      <br /><br />

      <button onClick={addAssignment}>
        Add Assignment
      </button>

      <h2>Assignment List</h2>

      <ul>
        {assignments.map((item, index) => (
          <li key={index}>
            {item.title} - {item.subject} - {item.status}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;