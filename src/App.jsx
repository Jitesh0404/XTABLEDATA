import { useState } from "react";
import "./App.css";
import PersonForm from "./components/PersonForm.jsx";
import PeopleTable from "./components/PeopleTable.jsx";

function App() {
  const [person, setPerson] = useState({ place: "", name: "", age: "" });
  const [people, setPeople] = useState([]);

  function updatePerson(event) {
    const { name, value } = event.target;
    setPerson((currentPerson) => ({ ...currentPerson, [name]: value }));
  }

  function addPerson(event) {
    event.preventDefault();
    setPeople((currentPeople) => [
      ...currentPeople,
      { ...person, id: crypto.randomUUID() },
    ]);
    setPerson({ place: "", name: "", age: "" });
  }

  function clearPeople() {
    setPerson({ place: "", name: "", age: "" });
    setPeople([]);
  }

  function removePerson(id) {
    setPeople((currentPeople) =>
      currentPeople.filter((entry) => entry.id !== id),
    );
  }

  return (
    <main className="app-shell">
      <section className="people-panel" aria-labelledby="page-title">
        <header className="panel-heading">
          <h1 id="page-title">Add People to Table</h1>
          <p>Enter Place, Name, and Age, then click Add.</p>
        </header>
        <PersonForm
          person={person}
          onChange={updatePerson}
          onSubmit={addPerson}
          onClear={clearPeople}
        />
        <PeopleTable people={people} onRemove={removePerson} />
      </section>
    </main>
  );
}

export default App;
