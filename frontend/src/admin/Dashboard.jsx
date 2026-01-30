import { useEffect, useState } from "react";
import api from "../api/axios";

export default function Dashboard() {
  const [stats, setStats] = useState({ projects: 0, inbox: 0, newMsgs: 0 });

  useEffect(() => {
    (async () => {
      try {
        const [pRes, mRes] = await Promise.all([
          api.get("/projects"),
          api.get("/messages"),
        ]);
        const projects = (pRes.data?.data || []).length;
        const msgs = mRes.data?.data || [];
        const inbox = msgs.length;
        const newMsgs = msgs.filter((m) => m.status === "new").length;
        setStats({ projects, inbox, newMsgs });
      } catch {
        setStats({ projects: 0, inbox: 0, newMsgs: 0 });
      }
    })();
  }, []);

  const card = (title, value, sub) => (
    <div className="rounded-2xl border border-line bg-black/30 p-5 hover:border-neon/40 transition">
      <div className="text-white/60 text-sm">{title}</div>
      <div className="mt-2 text-3xl font-bold">{value}</div>
      {sub && <div className="mt-2 text-white/70 text-sm">{sub}</div>}
    </div>
  );

  return (
    <div>
      <h1 className="text-2xl md:text-3xl font-bold">Dashboard</h1>
      <p className="mt-2 text-white/70">
        Quick overview — projects and inbox updates.
      </p>

      <div className="mt-6 grid md:grid-cols-3 gap-4">
        {card("Total Projects", stats.projects)}
        {card("Inbox Messages", stats.inbox)}
        {card("New Messages", stats.newMsgs, "Mark as read from Inbox")}
      </div>
    </div>
  );
}
