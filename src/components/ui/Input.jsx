export default function Input({ label, type = 'text', value, onChange, placeholder, required, className = '' }) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label className="text-sm font-bold text-text-dark">
          {label} {required && <span className="text-coral">*</span>}
        </label>
      )}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-lavender focus:outline-none font-nunito text-text-dark bg-white transition-colors placeholder:text-gray-300"
      />
    </div>
  )
}

export function Textarea({ label, value, onChange, placeholder, required, rows = 3, className = '' }) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && (
        <label className="text-sm font-bold text-text-dark">
          {label} {required && <span className="text-coral">*</span>}
        </label>
      )}
      <textarea
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        rows={rows}
        className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-lavender focus:outline-none font-nunito text-text-dark bg-white transition-colors placeholder:text-gray-300 resize-none"
      />
    </div>
  )
}
