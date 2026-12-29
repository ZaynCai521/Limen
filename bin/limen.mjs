#!/usr/bin/env node
const [command, ...args] = process.argv.slice(2);
if (command === "dashboard" && !args.length) {
  const { startDashboard } = await import("../dist/src/dashboard/server.js");
  const { url } = await startDashboard();
  console.log(`Limen Dashboard\nOpen ${url}\nPress Ctrl+C to stop.`);
} else {
  console.log("Usage: limen dashboard");
  if (command && command !== "--help" && command !== "-h") process.exitCode = 1;
}
