import styles from './RequestError.module.css';

type RequestErrorProps = {
  message: string;
  onRetry: () => void;
};

export function RequestError({ message, onRetry }: RequestErrorProps) {
  return (
    <div className={styles.error} role="alert">
      <p>{message}</p>

      <button type="button" className={styles.retryButton} onClick={onRetry}>
        Retry
      </button>
    </div>
  );
}
