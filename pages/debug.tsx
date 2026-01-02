import { timelineEvents } from "@/lib/timeline-data";

export default function DebugPage() {
  const ids = timelineEvents.filter(e => e.eventId).map(e => e.eventId);

  return (
    <div style={{ padding: "20px", background: "#000", color: "#fff", fontFamily: "monospace" }}>
      <h1>Debug: Available Event IDs</h1>
      <p>Total events: {ids.length}</p>
      <ul>
        {ids.map((id) => (
          <li key={id}>
            <a href={`/event/${id}`} style={{ color: "#0ea5e9" }}>
              {id}
            </a>
          </li>
        ))}
      </ul>
      <p style={{ marginTop: "20px", fontSize: "12px", color: "#666" }}>
        If "birth-of-alter-rebbe" is NOT in this list, your data is missing. <br />
        If it IS in the list but /event/birth-of-alter-rebbe shows 404, the issue is with static generation.
      </p>
    </div>
  );
}
