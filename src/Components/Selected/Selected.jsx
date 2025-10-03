import "./Selected.css";

function Selected({ selectedEpisode }) {
  if (!selectedEpisode) {
    return <p>Please select an episode</p>;
  }
  return (
    <section className="selected">
      <h3>Episode #: {selectedEpisode.id}</h3>
      <h4>Episode Title: {selectedEpisode?.title}</h4>
      <p>Episode Description: {selectedEpisode.description}</p>
      <button
        onClick={() => {
          alert("You have not paid for your subscription yet!");
        }}
      >
        Watch Now
      </button>
    </section>
  );
}

export default Selected;
