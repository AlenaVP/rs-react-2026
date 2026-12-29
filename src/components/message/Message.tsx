import styles from './Message.module.css';
import type { MessageProps } from './message-props';

export function Message({ title, text, tone = 'neutral', action }: MessageProps) {
  const isError = tone === 'error';

  return (
    <div
      className={isError ? `${styles.message} ${styles.error}` : styles.message}
      role={isError ? 'alert' : undefined}
    >
      {isError && (
        <svg
          className={styles.icon}
          width="32"
          height="32"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7.5v5M12 16.5v.01" />
        </svg>
      )}
      <p className={styles.title}>{title}</p>
      {text && <p className={styles.text}>{text}</p>}
      {action && <div className={styles.action}>{action}</div>}
    </div>
  );
}
