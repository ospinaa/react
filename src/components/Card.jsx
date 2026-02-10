import './Card.css'
export const Card = ({ title , description , button }) => {
    return (
        <div className="card">
            <h2>{title}</h2>
            <p>{description}</p>
            <button>{button}</button>
        </div>
    )
}