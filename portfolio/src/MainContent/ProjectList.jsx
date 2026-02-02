import ProjectItem from './ProjectItem';

function ProjectList({ projects }) {
  return (
    <main>
      <div className="project-list">
        {projects.map((project, index) => (
          <ProjectItem
            key={index}
            title={project.title}
            description={project.description}
            department={project.department}
            learnMoreUrl={project.learnMoreUrl}
          />
        ))}
      </div>
    </main>
  );
}

export default ProjectList;
