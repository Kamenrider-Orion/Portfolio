import Placeholder from "../Components/PlaceHolder.jsx";
import LibraryCode from "../assets/library-js.png"
import AtmPicture from "../assets/atm-js.png"
import firstTest from "../assets/first-one.png"
import { useState } from "react";

function Portfolio() {
    
    
    const [showPlaceholders, setShowPlaceholders] = useState(false);
    const handlePreviewClick = () => {
       if (showPlaceholders) {
        setShowPlaceholders(false);
       } else {
        setShowPlaceholders(true);
       }
       
    };
    return (
        <div>
            <h2>Portfolio Page</h2>
            <button className="Preview-btn" onClick={handlePreviewClick}>
                Preview Some Projects
            </button>
            <div style={{ display: showPlaceholders ? "block" : "none" }}>
            <Placeholder title="First test project" image={firstTest} alt="First Test" githubUrl="https://github.com/Kamenrider-Orion/test.git" technologies="Visual Studio, HTML, CSS." description="This is my first test project. init i learned how  to use visual studio. i worte all the code myself. i didn't really have any challenges with this project." />
            <Placeholder title="ATM JS" image={AtmPicture} alt="ATM Picture" githubUrl="https://github.com/Kamenrider-Orion/Js-test5.git" technologies="Visual Studio, JS." description="this is a simple ATM code which allows users to deposit, withdraw, and check their balance. in it i learned how to code multiple functions in javascript. i again wrote all the code myself. i hade a challenge with the login functions but figured it out." />
            <Placeholder title="Library JS" image={LibraryCode} alt="Librarycode" githubUrl="https://github.com/Kamenrider-Orion/Js-test6.git" technologies="Visual Studio, JS, Css." description="this is a simple library management system built with JavaScript and CSS it lets the user add, remove, and search for books and check if they are read. i learned how to combine HTML, CSS, and JavaScript in this project. i still wrote all the code myself. my biggest challenge was figuring out the search function." />
            </div>
        </div>
    );
}
export default Portfolio;