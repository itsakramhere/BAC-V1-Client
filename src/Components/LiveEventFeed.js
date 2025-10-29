import React from "react";

export default function LiveEventFeed({ history }) {
  return (
    <div style={{ marginTop: "30px" }}>
      <h2>Live Event Feed</h2>
      {history.length === 0 ? (
        <p>No events yet.</p>
      ) : (
        <ul>
          {history.map((entry, index) => (
            <li key={index}>{entry.message}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
