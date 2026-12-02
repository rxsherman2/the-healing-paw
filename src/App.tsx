import { useState } from "react";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Doctors from "./pages/Doctors";
import Tips from "./pages/Tips";
import Contacts from "./pages/Contacts";
import type { Page, Navigate } from "./types";

export default function App() {
  const [page, setPage] = useState<Page>("home");

  const navigate: Navigate = (p) => {
    setPage(p);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Layout page={page} onNavigate={navigate}>
      {page === "home" && <Home onNavigate={navigate} />}
      {page === "services" && <Services onNavigate={navigate} />}
      {page === "doctors" && <Doctors />}
      {page === "tips" && <Tips />}
      {page === "contacts" && <Contacts />}
    </Layout>
  );
}
