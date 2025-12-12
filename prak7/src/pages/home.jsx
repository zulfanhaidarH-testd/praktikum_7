import React from "react";
import DefaultDisplay from "../components/default_display";
import JadwalProgram from "../components/jadwal_program";
import Showcase from "../components/showcase";
import Skills from "../components/skills";
import Ulasan from "../components/ulasan";

function Home() {
  return (
    <div>
      <DefaultDisplay />
      <Skills />
      <JadwalProgram />
      <Showcase />
      <Ulasan />
    </div>
  );
}

export default Home;
