import React, { useState } from 'react';

const ResourceListPage = ({ resources, onSelectResource }) => {
  const [search, setSearch] = useState('');
  const filtered = resources.filter(r=>r.title.toLowerCase().includes(search.toLowerCase()));
  return (
    <div style={{padding:24}}>
      <h3>Resources</h3>
      <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search resources..." style={{marginBottom:16}} />
      {filtered.map(r=>(
        <div key={r.id} className="resource-card">
          <b>{r.title}</b> ({r.type})<br/>
          {r.description}<br/>
          <button onClick={()=>onSelectResource(r)}>View Details</button>
        </div>
      ))}
    </div>
  );
};

export default ResourceListPage;
