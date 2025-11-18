function Gallery({ enable, name, sendMethod }) {
  sendMethod("Hi Gallery component is here");

  if (enable) {
    return <span>{name} </span>;
  }

  return (
    <section>
      {enable ? (
        <h1>Cientificos increibles</h1>
      ) : (
        <h1>Estudiantes increibles</h1>
      )}

      <img src="https://i.imgur.com/QIrZWGIs.jpg" alt="Alan L. Hart" />
    </section>
  );
}
