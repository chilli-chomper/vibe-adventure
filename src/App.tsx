import SmartEditor from './components/SmartEditor';
import './components/SmartEditor.css';
import './App.css';

// Sample data for demonstration
const sampleSummary = `The quarterly product review meeting covered several important topics. The team discussed the upcoming feature roadmap and agreed that we need to prioritize mobile improvements. We also reviewed the Q3 metrics which showed strong user growth.

Sarah presented the customer feedback analysis. The main takeaways were that users love the new dashboard but want faster load times. John from engineering confirmed that performance optimization is already in progress.

Budget allocation was discussed briefly. We decided to increase the marketing spend for the next quarter while maintaining the current engineering headcount. The meeting concluded with action items assigned to each department lead.`;

const sampleTranscript = `[00:00] Meeting Start

[00:15] Alex (Host): Alright everyone, let's get started with our quarterly product review. Today we have Sarah from Product, John from Engineering, and Mike from Marketing.

[00:45] Alex: Let's start with the feature roadmap. Sarah, can you walk us through what's planned?

[01:00] Sarah: Absolutely. So looking at our roadmap, we've identified mobile as our top priority. Our mobile users are growing 40% quarter over quarter, but our mobile experience is lagging behind desktop. We've heard consistent feedback that the mobile app feels clunky and slow.

[01:30] John: I can add some context there. We've been tracking Core Web Vitals and mobile performance specifically. Our Time to Interactive on mobile is about 3 seconds longer than desktop. We've already started a performance sprint to address this.

[02:00] Alex: That's great to hear. What's the timeline on those improvements?

[02:10] John: We're targeting a 50% improvement in load times by end of Q4. The first optimizations should ship in two weeks.

[02:30] Sarah: Perfect. So the mobile improvements will be phased. Phase 1 is performance, Phase 2 is UI redesign, Phase 3 is new mobile-specific features like offline mode and push notifications.

[03:00] Alex: Excellent. Now let's look at the Q3 metrics. Sarah?

[03:15] Sarah: Q3 was strong overall. Monthly active users grew 25% compared to Q2. Daily active users grew even more at 30%. Our retention rate improved from 68% to 74%.

[03:45] Mike: The marketing campaigns definitely contributed. Our CAC dropped by 15% while conversion rates went up.

[04:00] Alex: Sarah, you mentioned you have customer feedback analysis?

[04:10] Sarah: Yes, so we surveyed 500 active users last month. The standout positive was the new dashboard we shipped in August - 85% of respondents rated it as "excellent" or "very good." The main complaint was load times, which John already mentioned we're addressing. Other requests included better export options and team collaboration features.

[04:45] John: On the performance side, I want to emphasize that we've already identified the bottlenecks. It's primarily our API response times and some heavy JavaScript bundles. We have concrete solutions in progress.

[05:15] Alex: Good. Now let's discuss budget allocation for Q4. Mike?

[05:30] Mike: Given our growth trajectory and reduced CAC, I'm proposing we increase marketing spend by 20% next quarter. We want to capitalize on the momentum, especially as we head into the holiday season.

[05:50] Alex: How does that affect overall budget?

[06:00] Mike: We can do it without increasing total spend by shifting some allocation from external contractors we no longer need.

[06:15] John: Engineering-wise, we're good with current headcount. We just need to make sure we don't lose anyone. Retention bonuses might be worth considering.

[06:30] Alex: Agreed. Let's plan for retention bonuses in the budget.

[06:45] Alex: Alright, let's wrap up with action items. Sarah, you'll finalize the mobile roadmap document. John, you'll send weekly performance improvement updates. Mike, you'll prepare the updated marketing budget proposal. I'll schedule follow-ups with each department lead.

[07:15] All: Sounds good.

[07:20] Meeting End`;

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <div className="logo">
          <span className="logo-icon">💬</span>
          Contented
        </div>
        <span className="app-badge">Smart AI Editing MVP</span>
      </header>

      <main className="app-main">
        <SmartEditor
          initialSummary={sampleSummary}
          sourceTranscript={sampleTranscript}
        />
      </main>

      <footer className="app-footer">
        <p>
          Select any text in the summary above to transform it with AI.
          The "Expand" feature uses the original transcript as the source of truth.
        </p>
      </footer>
    </div>
  );
}

export default App;
