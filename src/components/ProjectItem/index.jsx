import "./index.css"

const ProjectItem = props => {
  const {projectDetails} = props

  const {name, imageUrl, description} = projectDetails

  return (
    <li className="project-item">
      <img
        src={imageUrl}
        alt={name}
        className="project-image"
      />

      <div className="project-details">
        <h2>{name}</h2>
        <p>{description}</p>
      </div>
    </li>
  )
}

export default ProjectItem