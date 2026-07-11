import "./Button.css";

function Button({ children, ...attributes }) {
  return (
    <button
      type="button"
      className="customButton"
      {...attributes}
    >
      {children}
    </button>
  );
}

export default Button;