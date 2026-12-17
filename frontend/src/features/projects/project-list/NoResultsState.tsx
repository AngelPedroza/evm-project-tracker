import { StateMessage } from '@/shared/ui/StateMessage';

type NoResultsStateProps = {
  title: string;
  message: string;
  actionLabel: string;
  onAction: () => void;
};

/** Says that a filter left the list empty and offers the way out with an outline button. */
export function NoResultsState({ title, message, actionLabel, onAction }: NoResultsStateProps) {
  return (
    <StateMessage
      title={title}
      message={message}
      action={{ label: actionLabel, onPress: onAction, variant: 'outline' }}
    />
  );
}
