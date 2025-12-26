import PageWrapper from "../components/PageWrapper";
import CollapsiblePanel from "../components/CollapsiblePanel";

export default function Projects() {
  return (
    <PageWrapper>
      <h1>Projects Hub</h1>

      <CollapsiblePanel title="🚀 Active Projects">
        List of projects you're currently building.
      </CollapsiblePanel>

      <CollapsiblePanel title="📦 Completed Projects">
        Your completed missions live here.
      </CollapsiblePanel>

      <CollapsiblePanel title="💡 Idea Generator">
        AI suggests new final-year project ideas.
      </CollapsiblePanel>
    </PageWrapper>
  );
}
