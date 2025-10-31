import React from 'react';

const ResourceDetailPage = ({ resource, onBack, onFeedback }) => (
  <div style={{padding:24}}>
    <button onClick={onBack}>Back</button>
    <h3>{resource.title}</h3>
    <p>Type: {resource.type}</p>
    <p>{resource.description}</p>
    <button className="download-link">Download</button>
    <button onClick={onFeedback}>Give Feedback</button>
    <h4>Feedback</h4>
    {resource.feedback && resource.feedback.length > 0 ? (
      resource.feedback.map((fb, idx) =>
        <div key={idx}><b>{fb.user}:</b> {fb.text}</div>
      )
    ):<p>No feedback yet.</p>}
  </div>
);

export default ResourceDetailPage;
