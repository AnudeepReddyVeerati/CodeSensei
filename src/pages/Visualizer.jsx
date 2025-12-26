import PageWrapper from "../components/PageWrapper";
import CollapsiblePanel from "../components/CollapsiblePanel";

export default function Visualizer() {
  return (
    <PageWrapper>
      <h1>Visualizer</h1>

      <CollapsiblePanel title="🧭 Data Structures">
        Arrays, Linked Lists, Trees, Graphs, Hash Tables.
      </CollapsiblePanel>

      <CollapsiblePanel title="⚙️ Algorithm Animations">
        Sorting, searching, dynamic programming, backtracking.
      </CollapsiblePanel>

      <CollapsiblePanel title="🧠 Memory Visualization">
        Stack vs Heap animation and pointer tracing.
      </CollapsiblePanel>
    </PageWrapper>
  );
}
