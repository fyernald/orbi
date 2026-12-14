import { RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

// the reply was cut off before it began, for example by a reload
export function NoReplyYet({ onRetry }: { onRetry: () => void }) {
	return (
		<p className="flex items-center gap-2 pl-9 text-sm text-muted-foreground">
			No reply yet.
			<Button
				type="button"
				variant="ghost"
				size="sm"
				onClick={onRetry}
				className="h-7 rounded-md px-2"
			>
				<RotateCcw />
				Try again
			</Button>
		</p>
	);
}
