import React, { useState } from 'react';

const FeedbackPage = ({ resourceTitle, onBack, onSubmit }) => {
  const [feedback, setFeedback] = useState('');
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!feedback) return;
    onSubmit(feedback);
    setFeedback('');
  };
  return (
    <form onSubmit={handleSubmit} style={{padding:24}}>
      <h3>Feedback on {resourceTitle}</h3>
      <textarea value={feedback} onChange={e=>setFeedback(e.target.value)} rows={5} cols={40} required /><br/>
      <button type="submit">Submit</button>
      <button type="button" onClick={onBack}>Cancel</button>
    </form>
  );
};

export default FeedbackPage;
