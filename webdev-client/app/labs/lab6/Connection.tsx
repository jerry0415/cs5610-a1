"use client";

import { useState } from "react";

export default function DBConnection() {
  const [connectionStatus, setConnectionStatus] = useState(
    "Click to read the connection status."
  );

  const checkConnection = async () => {};

  return (
    <div id="wd-lab6-connection">
      <h3>MongoDB connection</h3>
      <p>
        Students set DATABASE_CONNECTION_STRINGon Express. This demo checks the
        server&apos;s database connection status.
      </p>
      <button id="wd-lab6-connection-button" onClick={checkConnection}>
        Read Connection Status
      </button>
      <p>{connectionStatus}</p>
    </div>
  );
}
