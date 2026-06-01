import "./App.css";
import qrImage from "./assets/image-qr-code.png";

function App() {
  return (
    <div className="app">
      <div className="card">
        <img src={qrImage} alt="QR Code" className="qr-image" />

        <div className="text">
          <h2>Improve your front-end skills by building projects</h2>

          <p>
            Scan the QR code to visit Frontend Mentor and take your coding
            skills to the next level
          </p>

          <footer className="attribution">
            Challenge by{" "}
            <a
              href="https://www.frontendmentor.io?ref=challenge"
              target="_blank"
              rel="noreferrer"
            >
              Frontend Mentor
            </a>
            . Coded by <a href="#">Salim Hassan A.</a>
          </footer>
        </div>
      </div>
    </div>
  );
}

export default App;