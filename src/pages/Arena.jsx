import PageWrapper from "../components/PageWrapper";
import CollapsiblePanel from "../components/CollapsiblePanel";

export default function Arena() {
  return (
    <PageWrapper>
      <h1>Competitive Arena</h1>

      <CollapsiblePanel title="🏁 1v1 Battle Mode">
        Compete against AI to solve coding problems fastest.
      </CollapsiblePanel>

      <CollapsiblePanel title="⏱️ Speed Rounds">
        Solve as many problems as possible under time pressure.
      </CollapsiblePanel>

      <CollapsiblePanel title="📈 Rank Predictor">
        Estimates future LeetCode/Codeforces rating.
      </CollapsiblePanel>
    </PageWrapper>
  );
}
