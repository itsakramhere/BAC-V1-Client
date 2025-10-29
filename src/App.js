import React, { useEffect, useState } from "react";
import * as signalR from "@microsoft/signalr";
import Dashboard from "./Components/Dashboard";
import LiveEventFeed from "./Components/LiveEventFeed";

const API_Base = "https://localhost:7230";

export default function App() {
  const [doors, setDoors] = useState([]);
  const [history, setHistory] = useState([]);
  const [pendingToggles, setPendingToggles] = useState([]);

  // Fetch initial data
  useEffect(() => {
    fetch(`${API_Base}/api/Doors`)
      .then((response) => response.json())
      .then((data) => {
        setDoors(data.doors ?? []);
        setHistory(data.history ?? []);
      })
      .catch((error) => console.error("Error fetching doors:", error));
  }, []);

  // Setup SignalR
  useEffect(() => {
    const conn = new signalR.HubConnectionBuilder()
      .withUrl(`${API_Base}/doorHub`)
      .withAutomaticReconnect()
      .build();

    conn.start()
      .then(() => console.log("SignalR Connected"))
      .catch((error) => console.error("SignalR Connection Error:", error));

    conn.on("DoorUpdated", (updated) => {
      setDoors((prevDoors) =>
        prevDoors.map((door) => (door.id === updated.id ? updated : door))
      );
      setPendingToggles((pending) => pending.filter((pid) => pid !== updated.id));
    });

    conn.on("HistoryAdded", (ev) => {
      setHistory((prevHistory) => [ev, ...prevHistory]);
    });

    return () => {
      conn.stop()
        .then(() => console.log("SignalR Disconnected"))
        .catch((error) => console.error("SignalR Disconnection Error:", error));
    };
  }, []);

  // Toggle Door
  const toggle = async (id) => {
    const oldDoor = doors.find((d) => d.id === id);
    if (!oldDoor) return;

    setPendingToggles((pending) => [...pending, id]);

    // Optimistic UI
    setDoors((prevDoors) =>
      prevDoors.map((door) =>
        door.id === id
          ? { ...door, lockStatus: door.lockStatus === "Locked" ? "Unlocked" : "Locked" }
          : door
      )
    );

    try {
      await fetch(`${API_Base}/api/doors/${id}/toggle`, { method: "POST" });
      // Actual update will arrive via SignalR
    } catch (err) {
      // Rollback on failure
      setDoors((prevDoors) =>
        prevDoors.map((door) => (door.id === id ? oldDoor : door))
      );
      setPendingToggles((pending) => pending.filter((pid) => pid !== id));
      console.log("Toggle Failed", err);
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <Dashboard doors={doors} toggle={toggle} pendingToggles={pendingToggles} />
      <LiveEventFeed history={history} />
    </div>
  );
}
