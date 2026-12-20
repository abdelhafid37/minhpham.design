import { useCallback, useMemo, useRef, useState } from "react";
import PreloaderContext from "./PreloaderContext";

const DEFAULT_TIMEOUT_MS = 10000;

function PreloaderProvider({ children }) {
  const [hasEntered, setHasEntered] = useState(false);
  const pendingLoaders = useRef(0);

  // const registerLoader = useCallback(() => {
  //   pendingLoaders.current++;
  // }, []);
  // const unregisterLoader = useCallback(() => {
  //   if (pendingLoaders.current > 0) pendingLoaders.current--;
  // }, []);

  const registerLoader = useCallback((timeout = DEFAULT_TIMEOUT_MS) => {
    pendingLoaders.current++;
    let released = false;

    function release() {
      if (released) return;

      released = true;
      clearTimeout(timer);
      pendingLoaders.current--;
    }

    const timer = setTimeout(() => {
      if (import.meta.env.DEV)
        console.warn("A Loader timed out and was released");
      release();
    }, timeout);

    return release;
  }, []);

  const contextValue = useMemo(
    () => ({
      hasEntered,
      pendingLoaders,
      setHasEntered,
      registerLoader,
    }),
    [hasEntered, registerLoader],
  );

  return (
    <PreloaderContext.Provider value={contextValue}>
      {children}
    </PreloaderContext.Provider>
  );
}

export default PreloaderProvider;
