import { useState } from "react";
import "./App.css";

const campaigns = [
  { id: 1, name: "Summer Sale Campaign", status: "Active", sent: 10000, openRate: 42, clickRate: 18 },
  { id: 2, name: "Welcome Series", status: "Completed", sent: 5200, openRate: 61, clickRate: 30 },
  { id: 3, name: "Black Friday Promo", status: "Paused", sent: 8100, openRate: 38, clickRate: 14 },
  { id: 4, name: "Newsletter - March", status: "Completed", sent: 15000, openRate: 29, clickRate: 9 },
  { id: 5, name: "Re-engagement Drive", status: "Active", sent: 3300, openRate: 55, clickRate: 22 },
  { id: 6, name: "Product Launch", status: "Paused", sent: 6700, openRate: 47, clickRate: 25 },
];

function CampaignCard({ campaign }) {
  const statusColors = {
    Active: "#22c55e",
    Paused: "#f59e0b",
    Completed: "#6b7280",
  };

  return (
    <div style={{
      background: "white",
      borderRadius: "8px",
      padding: "20px",
      marginBottom: "16px",
      boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
      borderLeft: `4px solid ${statusColors[campaign.status]}`
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h3 style={{ margin: 0, fontSize: "18px" }}>{campaign.name}</h3>
        <span style={{
          background: statusColors[campaign.status],
          color: "white",
          padding: "4px 12px",
          borderRadius: "999px",
          fontSize: "13px"
        }}>
          {campaign.status}
        </span>
      </div>
      <div style={{ display: "flex", gap: "32px", marginTop: "16px", color: "#555" }}>
        <div>
          <div style={{ fontSize: "13px" }}>Emails Sent</div>
          <div style={{ fontSize: "20px", fontWeight: "bold" }}>{campaign.sent.toLocaleString()}</div>
        </div>
        <div>
          <div style={{ fontSize: "13px" }}>Open Rate</div>
          <div style={{ fontSize: "20px", fontWeight: "bold" }}>{campaign.openRate}%</div>
        </div>
        <div>
          <div style={{ fontSize: "13px" }}>Click Rate</div>
          <div style={{ fontSize: "20px", fontWeight: "bold" }}>{campaign.clickRate}%</div>
        </div>
      </div>
    </div>
  );
}

function App() {
  const [filter, setFilter] = useState("All");
  const filters = ["All", "Active", "Paused", "Completed"];

  const filtered = filter === "All"
    ? campaigns
    : campaigns.filter(c => c.status === filter);

  return (
    <div style={{ minHeight: "100vh", background: "#f3f4f6", padding: "40px" }}>
      <h1 style={{ fontSize: "28px", marginBottom: "8px" }}>Email Campaign Dashboard</h1>
      <p style={{ color: "#6b7280", marginBottom: "24px" }}>
        {filtered.length} campaign{filtered.length !== 1 ? "s" : ""} found
      </p>

      <div style={{ display: "flex", gap: "10px", marginBottom: "24px" }}>
        {filters.map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: "8px 20px",
              borderRadius: "999px",
              border: "none",
              cursor: "pointer",
              background: filter === f ? "#3b82f6" : "white",
              color: filter === f ? "white" : "#374151",
              fontWeight: filter === f ? "bold" : "normal",
              boxShadow: "0 1px 3px rgba(0,0,0,0.1)"
            }}
          >
            {f}
          </button>
        ))}
      </div>

      {filtered.map(campaign => (
        <CampaignCard key={campaign.id} campaign={campaign} />
      ))}
    </div>
  );
}

export default App;