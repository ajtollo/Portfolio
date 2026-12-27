import {useState, type FormEvent} from 'react';
import {EMAIL, MAILTO} from '../data/links';
import {sendMessage} from '../lib/supabase';
import {Arrow} from './Icons';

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
		<form onSubmit={onSubmit} className="grid sm:grid-cols-2">
			<label className="cell">
				Name
				<input
					name="name"
					required
					maxLength={100}
					pattern=".*\S.*"
					autoComplete="name"
					placeholder="Your name"
				/>
			</label>
			<label className="cell">
				Email
				<input
					name="email"
					type="email"
					required
					maxLength={254}
					pattern="[^@\s]+@[^@\s]+\.[^@\s]+"
					autoComplete="email"
					placeholder="you@example.com"
				/>
			</label>
			<label className="cell sm:col-span-2">
				Message
				<textarea
					name="message"
					required
					maxLength={4000}
					rows={6}
					placeholder="What would you like to make?"
					className="resize-y"
				/>
			</label>
			<label className="hidden" aria-hidden="true">
				Website
				<input name="website" tabIndex={-1} autoComplete="off" />
			</label>
			<div className="flex flex-wrap items-center gap-x-5 gap-y-3 px-3 pt-7 sm:col-span-2 md:px-6">
				<button
					type="submit"
					disabled={status === 'sending'}
					className="group button w-full gap-2.5 border-contact bg-contact font-medium text-background hover:border-text hover:bg-text disabled:opacity-60 sm:w-auto"
				>
					{status === 'sending' ? 'Sending…' : 'Send message'}
					<Arrow
						to="right"
						className="transition-transform group-hover:translate-x-1"
					/>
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
