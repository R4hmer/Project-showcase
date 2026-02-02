import { useState } from 'react';

function AddProjectForm({ addProject }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [department, setDepartment] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    addProject({
      title,
      description,
      department,
      learnMoreUrl: '#' 
    });
    
    setTitle('');
    setDescription('');
    setDepartment('');
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="add-project">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Project Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Project Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Leading Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          required
        />
        <button type="submit">Add Project</button>
      </form>
    </footer>
  );
}

export default AddProjectForm;
