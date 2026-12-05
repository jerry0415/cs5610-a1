"use client";

import { useState } from "react";

export default function DBConnection() {
  const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER_FINAL;
  const [connectionStatus, setConnectionStatus] = useState(
    "Click to read the connection status."
  );

  const checkConnection = async () => {
    const response = await fetch(`${HTTP_SERVER}/lab6/status`);
    const data = await response.json();
    setConnectionStatus(
      data.mongo
        ? `mongo: true (${data.database})`
        : `mongo: false (${data.database}${data.note ? ` — ${data.note}` : ""})`
    );
  };

  return (
    <div id="wd-lab6-connection">
      <h3>MongoDB connection</h3>
      <p>
        Students set <code>DATABASE_CONNECTION_STRING</code> on Express. This
        demo checks the server&apos;s database connection status.
      </p>
      <button
        id="wd-lab6-connection-button"
        type="button"
        onClick={checkConnection}
      >
        Read Connection Status
      </button>
      <p>{connectionStatus}</p>
    </div>
  );
}
