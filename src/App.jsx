import ReactLenis from "lenis/react";
import Preloader from "./components/Preloader";
import PreloaderProvider from "./context/PreloaderProvider";
import "lenis/dist/lenis.css";

function App() {
  return (
    <ReactLenis root>
      <PreloaderProvider>
        <Preloader />
      </PreloaderProvider>
    </ReactLenis>
  );
}

export default App;
