import React from "react";
import Episodes from "./Components/Episodes/Episodes";
import Selected from "./Components/Selected/Selected";
import { episodeList } from "./data";
import { useState } from "react";
import "./index.css";

export default function App() {
  const [selectedEpisode, setSelectedEpisode] = useState(null);
  return (
    <>
      <header className="my-header">
        <h2>Dark Echoes</h2>
      </header>
      <main>
        <Episodes
          episodeData={episodeList}
          setSelectedEpisode={setSelectedEpisode}
        />
        <Selected selectedEpisode={selectedEpisode} />
      </main>
    </>
  );
}
