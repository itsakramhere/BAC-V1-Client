import React from "react";
import "./DoorRow.css"; // For styling

const DoorRow = React.memo(function DoorRow({ door, toggle, pendingToggles }) {
  const isPending = pendingToggles.includes(door.id);

  return (
    <tr>
      <td>{door.name}</td>
      <td>{door.location}</td>
      <td
        style={{
          color: door.lockStatus === "Locked" ? "red" : "green",
          fontWeight: "bold",
          textAlign: "center",
        }}
      >
        {door.lockStatus === "Locked" ? "Locked 🔒" : "Unlocked 🔓"}
      </td>
      <td style={{ textAlign: "center", width: "130px" }}> 
        <label className="switch">
            <input
            type="checkbox"
            checked={door.lockStatus !== "Locked"}
            onChange={() => toggle(door.id)}
            disabled={isPending}
            />
            <span className="slider round"></span>
        </label>
    </td>
    </tr>
  );
});

export default DoorRow;
