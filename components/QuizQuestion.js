export default function QuizQuestion({ question, index, selected, onSelect }) {
  return (
    <fieldset className="mb-4 rounded border bg-white p-4">
      <legend className="font-medium">{index + 1}. {question.text}</legend>
      {question.options.map((option, i) => (
        <label key={i} className="block py-1">
          <input
            type="radio"
            name={`q-${index}`}
            checked={selected === i}
            onChange={() => onSelect(index, i)}
            className="mr-2"
          />
          {option}
        </label>
      ))}
    </fieldset>
  );
}
