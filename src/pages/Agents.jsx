import PageWrapper from "../components/PageWrapper";
import CollapsiblePanel from "../components/CollapsiblePanel";

export default function Agents() {

  return (
    <PageWrapper>
      <h1>AI Agents</h1>
    
      <CollapsiblePanel title=" RoastMaster">
        Brutally roasts your code with memes and sarcasm.
      </CollapsiblePanel>

      <CollapsiblePanel title=" CodeGuru">
        Explains concepts slowly, like a patient professor.
      </CollapsiblePanel>
      <div data-theme="dark">
        </div>


      <CollapsiblePanel title=" DebugDude">
        Makes debugging hilarious with pop-culture jokes.
      </CollapsiblePanel>

      <CollapsiblePanel title=" SynthAI">
        Combines opinions and gives final verdicts.
      </CollapsiblePanel>
    </PageWrapper>
  );
}
