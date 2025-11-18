import React from "react";
import { Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/home";
import Services from "./pages/services";
import Details from "./pages/details";
import Features from "./pages/features";
import Projects from "./pages/projects";
import Team from "./pages/team";
import Contact from "./pages/contact";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="services" element={<Services />} />
        <Route path="details" element={<Details />} />
        <Route path="features" element={<Features />} />
        <Route path="projects" element={<Projects />} />
        <Route path="team" element={<Team />} />
        <Route path="contact" element={<Contact />} />
      </Route>
    </Routes>
  );
}