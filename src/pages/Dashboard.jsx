import PageWrapper from "../components/PageWrapper";
import CollapsiblePanel from "../components/CollapsiblePanel";

export default function Dashboard() {

  return (
    <PageWrapper>
      <h1>Dashboard</h1>
      <p>System overview and live status.</p>

      <CollapsiblePanel title="🔋 System Status">
        All subsystems operational. Thrusters stable.
      </CollapsiblePanel>

      <CollapsiblePanel title="📊 Productivity Stats">
        You solved 23 problems this week. Keep pushing.
      </CollapsiblePanel>

      <CollapsiblePanel title="⚠️ Alerts">
        No critical alerts. You’re in the green zone.
      </CollapsiblePanel>
    </PageWrapper>
  );
}
