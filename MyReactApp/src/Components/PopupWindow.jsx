
function PopupWindow({name, image, alt, githubUrl, technologies, description, onClick}) {
    return (
        <div className="popup-window">
            <h2 className="title">{name}</h2>
            <img src={image} alt={alt} />
            <ul>
                <li><a href={githubUrl}>The GitHub Repository</a></li>
            </ul>
            <h4 className="technologies">{technologies}</h4>
            <p className="description">{description}</p>
            <button className="close-button" onClick={onClick}>
                Close popup
            </button>
        </div>
    );
}
export default PopupWindow;
