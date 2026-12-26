import {useState, type FormEvent} from 'react';
import {EMAIL, MAILTO} from '../data/links';
import {sendMessage} from '../lib/supabase';

type Status = 'idle' | 'sending' | 'sent' | 'busy' | 'failed';

export const ContactForm = () => {
	const [status, setStatus] = useState<Status>('idle');

	const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (status === 'sending') return;
		const form = event.currentTarget;
		const data = new FormData(form);
		const text = (name: string) => String(data.get(name) ?? '').trim();
		// People never see this field; bots tend to fill it in.
		if (text('website')) {
			setStatus('sent');
			return;
		}
		setStatus('sending');
		const result = await sendMessage({
			name: text('name'),
			email: text('email'),
			message: text('message'),
		});
		setStatus(result);
		if (result === 'sent') form.reset();
	};

	return (
		<form onSubmit={onSubmit} className="grid gap-4 sm:grid-cols-2">
			<label className="grid gap-1.5">
				Name
				<input
					name="name"
					required
					maxLength={100}
					pattern=".*\S.*"
					autoComplete="name"
					className="field"
				/>
			</label>
			<label className="grid gap-1.5">
				Email
				<input
					name="email"
					type="email"
					required
					maxLength={254}
					pattern="[^@\s]+@[^@\s]+\.[^@\s]+"
					autoComplete="email"
					className="field"
				/>
			</label>
			<label className="grid gap-1.5 sm:col-span-2">
				Message
				<textarea
					name="message"
					required
					maxLength={4000}
					rows={5}
					className="field resize-y"
				/>
			</label>
			<label className="hidden" aria-hidden="true">
				Website
				<input name="website" tabIndex={-1} autoComplete="off" />
			</label>
			<div className="flex flex-wrap items-center gap-x-5 gap-y-3 sm:col-span-2">
				<button
					type="submit"
					disabled={status === 'sending'}
					className="button button-main disabled:opacity-60"
				>
					{status === 'sending' ? 'Sending…' : 'Send message'}
				</button>
				<p role="status" className="text-text-muted">
					{status === 'sent' && 'Thanks, your message was sent.'}
					{status === 'busy' &&
						'Too many messages were sent just now. Please try again later.'}
					{status === 'failed' && (
						<>
							That didn’t send. Please email{' '}
							<a href={MAILTO} className="text-link text-text">
								{EMAIL}
							</a>{' '}
							instead.
						</>
					)}
				</p>
			</div>
		</form>
	);
};
