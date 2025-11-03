import React, { useState } from 'react';

const ResourceUploadPage = ({ onUpload }) => {
  const [title, setTitle] = useState('');
  const [type, setType] = useState('Textbook');
  const [file, setFile] = useState({ name: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !type || !file.name) {
      alert("Fill all fields");
      return;
    }
    onUpload({ title, type, file });
    setTitle('');
    setType('Textbook');
    setFile({ name: '' });
  };

  return (
    <form onSubmit={handleSubmit} style={{padding:24, background:'#fff', borderRadius:8, maxWidth:400, margin:'30px auto'}}>
      <h3>Upload Resource</h3>
      <label>Title<br/><input value={title} onChange={e=>setTitle(e.target.value)} required /></label><br/>
      <label>Type
        <select value={type} onChange={e=>setType(e.target.value)}>
          <option>Textbook</option>
          <option>Research Paper</option>
          <option>Study Guide</option>
        </select>
      </label><br/>
      <label>File<br/><input type="text" placeholder="Demo: Enter file name" value={file.name} onChange={e=>setFile({ name: e.target.value })} required /></label><br/>
      <button type="submit">Upload</button>
    </form>
  );
};

export default ResourceUploadPage;
