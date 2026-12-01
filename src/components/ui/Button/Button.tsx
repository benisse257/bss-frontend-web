import { ButtonHTMLAttributes } from 'react'
import clsx from 'clsx'

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'secondary' }

export function Button({ className, variant, ...props }: Props) {
  return <button {...props} className={clsx('btn', variant === 'secondary' && 'secondary', className)} />
}
