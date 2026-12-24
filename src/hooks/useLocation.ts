import { useContext } from "react";
import { LocationContext } from "../components/LocationProvider";

export function useLocation() {
  const context = useContext(LocationContext);
  if (!context) throw new Error("useLocation harus di dalam LocationProvider");
  return context;
}
