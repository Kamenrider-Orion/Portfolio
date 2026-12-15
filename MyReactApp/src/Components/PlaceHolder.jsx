function PlaceHolder(props) {
    return (
        <div>
            <h2>{props.title}</h2>
            <img src={props.image} alt={props.alt} />
            <nav>
                <ul>
                    <li><a href={props.githubUrl}>The GitHub Repository</a></li>
                </ul>
            </nav>
            <h4>{props.technologies}</h4>
            <p>{props.description}</p>
        </div>
    );
}

export default PlaceHolder;