import { redirect } from "next/navigation";
import { SHOW_BRAINATHON } from "../config";

// Se muestra u oculta con SHOW_BRAINATHON, en app/config.js
export default function GoalsLayout({ children }) {
  if (!SHOW_BRAINATHON) {
    redirect("/");
  }

  return children;
}
