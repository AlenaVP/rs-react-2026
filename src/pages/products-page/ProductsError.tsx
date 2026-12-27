import { useRevalidator, useRouteError } from 'react-router';
import { Message } from '../../components/message/Message';
import { toUserMessage } from '../../api/api-error';

export function ProductsError() {
  // error from loader
  const error = useRouteError();
  // run loader again
  const { revalidate, state } = useRevalidator();

  return (
    <Message
      tone="error"
      title="Couldn't load products"
      text={toUserMessage(error)}
      action={
        <button type="button" disabled={state === 'loading'} onClick={() => void revalidate()}>
          Try again
        </button>
      }
    />
  );
}
