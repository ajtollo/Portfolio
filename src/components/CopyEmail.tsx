import {useEffect, useState} from 'react';
import {EMAIL} from '../data/links';
import {Icon} from './Icons';

type Status = 'idle' | 'copied' | 'failed';

const LABELS: Record<Status, string> = {
	idle: 'Copy email',
	copied: 'Copied',
	failed: 'Couldn’t copy',
};

export const CopyEmail = () => {
	const [status, setStatus] = useState<Status>('idle');

	useEffect(() => {
		if (status === 'idle') return;
		const timer = setTimeout(() => setStatus('idle'), 2500);
		return () => clearTimeout(timer);
	}, [status]);

	const copy = async () => {
		try {
			await navigator.clipboard.writeText(EMAIL);
			setStatus('copied');
		} catch {
			setStatus('failed');
		}
	};

	return (
		<>
			<button type="button" onClick={copy} className="button gap-2.5">
				<Icon
					name={status === 'copied' ? 'check' : 'copy'}
					className={status === 'copied' ? 'text-available' : 'text-contact'}
				/>
				{LABELS[status]}
			</button>
			<span role="status" className="sr-only">
				{status !== 'idle' && LABELS[status]}
			</span>
		</>
	);
};
