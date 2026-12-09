export default function Input({ label, error, as: Tag = 'input', ...props }) {
  return (
    <label className="field">
      <span>{label}</span>
      <Tag aria-invalid={!!error} {...props} />
      {error && <small className="field-error">{error}</small>}
    </label>
  );
}
