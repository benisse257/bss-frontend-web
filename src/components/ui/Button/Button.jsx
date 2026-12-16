import clsx from 'clsx';
export function Button({ className, variant, ...props }) {
    return <button {...props} className={clsx('btn', variant === 'secondary' && 'secondary', className)}/>;
}
