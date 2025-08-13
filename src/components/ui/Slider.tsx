import { type InputHTMLAttributes } from 'react'

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  label: string
  value: number
}

export function Slider({ id, label, className, value, ...rest }: Props) {
  return (
    <div className={className}>
      <label htmlFor={id} className="text-xs text-gray-600 dark:text-gray-400">
        {label}: {Number.isFinite(value) ? value : ''}
      </label>
      <input
        id={id}
        type="range"
        value={value}
        className="w-full accent-brand-600"
        {...rest}
      />
    </div>
  )
}

