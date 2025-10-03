import "./Episodes.css";

function Episodes({ episodeData, setSelectedEpisode }) {
  return (
    <section className="episodes">
      <h3>Episodes</h3>
      <ul>
        {episodeData.map((episode) => (
          <li
            key={episode.id}
            onClick={() => {
              setSelectedEpisode(episode);
            }}
          >
            {episode.title}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Episodes;
