import LibraryCode from "../assets/library-js.png"
function Library() {
  return (
    <>
      <h2>Library JS</h2>
      <img src={LibraryCode} alt="Library Code" />
      <nav>
        <ul>
          <li><a href="https://github.com/Kamenrider-Orion/Js-test6.git">The GitHub Repository</a></li>
        </ul>
      </nav>
      <h4>Visual Studio, JS, Css.</h4>
      <p>This is a simple library management system built with JavaScript and Css. You can add, remove, mark them as read or not read, and search for specific books in the library.</p>
    </>
  );
}

export default Library;