import styles from './Message.module.css';
import type { MessageProps } from './message-props';

export function Message({ title, text, tone = 'neutral', action }: MessageProps) {
  const isError = tone === 'error';

  return (
    <div
      className={`${styles.message} ${isError ? styles.error : styles.neutral}`}
      role={isError ? 'alert' : undefined}
    >
      <p className={styles.title}>{title}</p>
      {text && <p className={styles.text}>{text}</p>}
      {action && <div className={styles.action}>{action}</div>}
    </div>
  );
}
