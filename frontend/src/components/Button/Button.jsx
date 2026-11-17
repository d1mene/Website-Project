import styles from './Button.module.css';

// variant: 'blue' | 'pink'; icon — необязательный элемент слева от текста
export default function Button({ variant = 'blue', icon, className = '', children, type = 'button', ...rest }) {
  return (
    <button type={type} className={`${styles.button} ${styles[variant]} ${className}`} {...rest}>
      {icon}
      {children}
    </button>
  );
}
