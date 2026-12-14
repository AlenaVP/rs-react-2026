import { useState } from 'react';
import styles from './ErrorTrigger.module.css';

/**
 * Test button for the Error Boundary. The click only changes state;
 * the error is thrown during the next render, where a boundary can catch it.
 * (An error thrown inside onClick itself would not reach the boundary.)
 */
export function ErrorTrigger() {
  const [shouldThrow, setShouldThrow] = useState(false);

  if (shouldThrow) {
    throw new Error('Test error from ErrorTrigger');
  }

  return (
    <button type="button" className={styles.trigger} onClick={() => setShouldThrow(true)}>
      Throw test error
    </button>
  );
}
