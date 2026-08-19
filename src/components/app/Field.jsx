import { useId } from 'react'

/** One labelled control. Covers the text / number / date / select / textarea cases the forms need. */
export default function Field({
  label,
  value,
  onChange,
  type = 'text',
  options,
  hint,
  placeholder,
  disabled,
  required,
  min,
  max,
  step,
  inputMode,
  className = '',
}) {
  const id = useId()
  const common = {
    id,
    value: value ?? '',
    disabled,
    placeholder,
    onChange: (e) => onChange?.(e.target.value),
  }

  return (
    <div className={`input-row ${className}`.trim()}>
      {label && (
        <label htmlFor={id}>
          {label}
          {required && <span aria-hidden="true"> *</span>}
        </label>
      )}

      {options ? (
        <select {...common}>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      ) : type === 'textarea' ? (
        <textarea {...common} rows={3} />
      ) : (
        <input {...common} type={type} min={min} max={max} step={step} inputMode={inputMode} />
      )}

      {hint && <span className="hint">{hint}</span>}
    </div>
  )
}
