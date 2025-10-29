import React from "react";
import DoorRow from "./DoorRow";

export default function Dashboard({ doors, toggle, pendingToggles }) {
  return (
    <div>
      <h1>Building Access Control Dashboard</h1>
      <div>
        <h2>Door Control Panel</h2>
        <table
          border="1"
          cellPadding="8"
          style={{
            borderCollapse: "collapse",
            width: "100%",
            textAlign: "left",
            tableLayout: "fixed", // 👈 Prevents flicker & column resize
          }}
        >
          <thead>
            <tr>
              <th style={{ width: "25%" }}>Door Name</th>
              <th style={{ width: "25%" }}>Location</th>
              <th style={{ width: "25%" }}>Status</th>
              <th style={{ width: "25%" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {doors.map((door) => (
              <DoorRow
                key={door.id}
                door={door}
                toggle={toggle}
                pendingToggles={pendingToggles}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
