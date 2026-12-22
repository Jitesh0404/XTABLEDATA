function PeopleTable({ people, onRemove }) {
  if (people.length === 0) {
    return (
      <div className="empty-state">No entries yet. Add your first row!</div>
    );
  }

  return (
    <div className="people-table-wrap">
      <table className="people-table">
        <thead>
          <tr>
            <th scope="col">Place</th>
            <th scope="col">Name</th>
            <th scope="col">Age</th>
            <th scope="col">
              <span className="visually-hidden">Actions</span>
            </th>
          </tr>
        </thead>
        <tbody>
          {people.map((person) => (
            <tr key={person.id}>
              <td>{person.place}</td>
              <td>{person.name}</td>
              <td>{person.age}</td>
              <td>
                <button
                  className="button button-remove"
                  type="button"
                  onClick={() => onRemove(person.id)}
                  aria-label={`Remove ${person.name}`}
                >
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PeopleTable;
