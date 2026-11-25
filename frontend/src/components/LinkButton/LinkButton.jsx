import styles from './LinkButton.module.css';

export default function LinkButton({
  variant = 'pink',
  medium = false,
  icon,
  className = '',
  children,
  ...rest
}) {
  return (
    <button
      type="button"
      className={`${styles.link} ${styles[variant]} ${medium ? styles.medium : ''} ${className}`}
      {...rest}
    >
      {icon}
      {children}
    </button>
  );
}
