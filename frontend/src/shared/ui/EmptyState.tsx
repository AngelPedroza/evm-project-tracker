import { StateMessage } from '@/shared/ui/StateMessage';

type EmptyStateAction = {
  label: string;
  onPress: () => void;
};

type EmptyStateProps = {
  title: string;
  message: string;
  action?: EmptyStateAction;
};

/** Says there is nothing yet and, when given, offers the action that creates it. */
export function EmptyState({ title, message, action }: EmptyStateProps) {
  return (
    <StateMessage
      title={title}
      message={message}
      action={action ? { ...action, variant: 'filled' } : undefined}
    />
  );
}
