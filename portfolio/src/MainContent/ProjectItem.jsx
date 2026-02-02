function ProjectItem({ title, description, department, learnMoreUrl }) {
  return (
    <div className="project-item">
      <div className="title"><h3>{title}</h3></div>
      <div className="description">{description}</div>
      <div className="team">{department}
        <a href={learnMoreUrl} target="_blank" rel="noopener noreferrer">
          <button>Learn More</button>
        </a>
      </div>
    </div>
  );
}

export default ProjectItem;
