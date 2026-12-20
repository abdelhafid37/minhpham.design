import { useContext } from "react";
import PreloaderContext from "../context/PreloaderContext";

export default function usePreloader() {
  const context = useContext(PreloaderContext);
  if (context === null)
    throw new Error("usePreloader must be used within a PreloaderProvider");

  return context;
}
