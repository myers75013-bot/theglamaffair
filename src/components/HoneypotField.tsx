export function HoneypotField({
  value,
  onChange,
}: {
  value: string
  onChange: (value: string) => void
}) {
  return (
    <div className="hp-field" aria-hidden="true">
      <label>
        Company website
        <input
          type="text"
          name="website_hp"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          tabIndex={-1}
          aria-hidden="true"
          autoComplete="off"
        />
      </label>
    </div>
  )
}
