import { StateMessage } from '@/shared/ui/StateMessage';

type ErrorStateProps = {
  title: string;
  message: string;
  retryLabel: string;
  onRetry: () => void;
};

/** Says what failed and offers to try again with an outline button. */
export function ErrorState({ title, message, retryLabel, onRetry }: ErrorStateProps) {
  return (
    <StateMessage
      title={title}
      message={message}
      action={{ label: retryLabel, onPress: onRetry, variant: 'outline' }}
    />
  );
}
