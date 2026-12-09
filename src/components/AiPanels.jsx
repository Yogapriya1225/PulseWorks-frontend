import { useState } from 'react';
import Button from './Button.jsx';
import { summarise, askDocuments } from '../services/aiService.js';

export default function AiPanels({ task }) {
  const [summary, setSummary] = useState('');
  const [question, setQuestion] = useState('');
  const [result, setResult] = useState(null);

  return (
    <>
      <section className="card">
        <h2>AI Summary</h2>
        <p className={`preview ${summary ? '' : 'muted'}`}>
          {summary || 'Select Summarise to see an overview.'}
        </p>
        <Button onClick={() => setSummary(summarise(task))}>Summarise</Button>
        <small className="muted note">Simulated summary</small>
      </section>
      <section className="card">
        <h2>Ask Your Documents</h2>
        <form
          className="ask"
          onSubmit={(e) => {
            e.preventDefault();
            if (question.trim()) {
              setResult(askDocuments(question, task));
            }
          }}
        >
          <input
            aria-label="Question"
            placeholder="Ask a question"
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
          />
          <Button type="submit">Ask</Button>
        </form>
        {result && <p>{result.answer}</p>}
        <footer className="muted">
          Sources: {result?.sources.length ? result.sources.join(', ') : 'none'}
          <small className="note">Simulated answer</small>
        </footer>
      </section>
    </>
  );
}
