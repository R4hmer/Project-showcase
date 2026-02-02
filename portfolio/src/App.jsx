import { useState } from 'react';
import Header from './Header';
import ProjectList from './MainContent/ProjectList';
import AddProjectForm from './AddProjectForm'; 

function App() {
  const [projects, setProjects] = useState([]);
  const [searchText, setSearchText] = useState('');

  const addProject = (newProject) => {
    setProjects([...projects, newProject]);
  };

  const removeProject = () => {
    setProjects(projects.slice(0, projects.length - 1));
  };

  const sortedProjects = [...projects].sort((a, b) => {
    if (searchText === '') return 0; 
    const aMatch = a.title.toLowerCase().includes(searchText.toLowerCase()) ? -1 : 1;
    const bMatch = b.title.toLowerCase().includes(searchText.toLowerCase()) ? -1 : 1;
    return aMatch - bMatch;
  });

  return (
    <>
      <Header
        searchText={searchText}
        setSearchText={setSearchText}
        removeProject={removeProject}
      />
      <ProjectList projects={sortedProjects} />
      <AddProjectForm addProject={addProject} />
    </>
  );
}

export default App;
