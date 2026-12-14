import { X } from 'lucide-react';

// a message above the composer that the student can close, like a refused message
export function ChatNotice({
	message,
	onDismiss,
}: {
	message: string;
	onDismiss: () => void;
}) {
	return (
		<div
			role="status"
			className="flex items-start gap-2 rounded-xl bg-tone-amber px-3.5 py-2.5 text-sm text-tone-amber-foreground"
		>
			<p className="min-w-0 flex-1">{message}</p>
			<button
				type="button"
				onClick={onDismiss}
				aria-label="Dismiss"
				className="rounded-md p-0.5 hover:bg-tone-amber-foreground/10"
			>
				<X className="size-4" />
			</button>
		</div>
	);
}
