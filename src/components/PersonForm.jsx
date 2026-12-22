const fields = [
  { name: "place", label: "Place", placeholder: "e.g. Mumbai", type: "text" },
  { name: "name", label: "Name", placeholder: "e.g. Akash", type: "text" },
  { name: "age", label: "Age", placeholder: "e.g. 24", type: "number" },
];

function PersonForm({ person, onChange, onSubmit, onClear }) {
  return (
    <form className="person-form" onSubmit={onSubmit}>
      {fields.map((field) => (
        <label className="form-field" key={field.name}>
          {field.label}
          <input
            name={field.name}
            type={field.type}
            placeholder={field.placeholder}
            value={person[field.name]}
            onChange={onChange}
            min={field.name === "age" ? "1" : undefined}
            required
          />
        </label>
      ))}
      <div className="form-actions">
        <button className="button button-primary" type="submit">
          Add
        </button>
        <button
          className="button button-secondary"
          type="button"
          onClick={onClear}
        >
          Clear
        </button>
      </div>
    </form>
  );
}

export default PersonForm;
