import atmPic from "../assets/atm-js.png"
function Atm() {
  return (
    <>
      <h2>ATM JS</h2>
      <img src={atmPic} alt="ATM Machine" />
      <nav>
        <ul>
          <li><a href="https://github.com/Kamenrider-Orion/Js-test5.git">The GitHub Repository</a></li>
        </ul>
      </nav>
      <h4>Visual Studio, JS.</h4>
      <p>First it asks for a name and a balance. then you can add to or withdraw from the account. You can also get the account name and balance. finnaly you can exit the account.</p>
    </>
  );
}

export default Atm;