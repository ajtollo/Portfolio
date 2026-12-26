import {fireEvent, screen, within} from '@testing-library/react';
import {beforeEach, describe, expect, it} from 'vitest';
import {selectedWorks, works} from '../data/works';
import {placeSlides, slideOffset, wrap} from '../lib/carousel';
import {renderPage} from './render';

const selected = selectedWorks(works);
const last = selected.length - 1;

describe('carousel maths', () => {
	it('wraps in both directions', () => {
		expect([-7, -1, 0, 5, 6, 13].map((n) => wrap(n, 6))).toEqual([
			5, 5, 0, 5, 0, 1,
		]);
	});

	it('goes the short way round', () => {
		expect([0, 1, 2, 3, 4, 5].map((n) => slideOffset(n, 0, 6))).toEqual([
			0, 1, 2, 3, -2, -1,
		]);
	});

	it('puts the last slide on the left of the first', () => {
		const slides = selected.map((work) => work.cover);
		const box = {width: 880, height: 495, gap: 48, drop: 22};
		const places = placeSlides(slides, 0, box);
		expect(places[0]).toMatchObject({x: 0, scale: 1, opacity: 1});
		expect(places[1].x).toBeGreaterThan(0);
		expect(places[last].x).toBeLessThan(0);
	});
});

describe('carousel on the home page', () => {
	let carousel: ReturnType<typeof within>;
	let element: HTMLElement;
	beforeEach(() => {
		renderPage('/');
		element = screen.getByRole('group', {name: 'Selected works'});
		carousel = within(element);
	});
	const current = () => carousel.getByRole('heading', {level: 3}).textContent;

	it('has six works', () => expect(selected).toHaveLength(6));

	it('loops forward back to the first work', () => {
		const next = carousel.getByRole('button', {name: 'Next work'});
		const seen = [current()];
		for (let i = 0; i < selected.length; i++) {
			fireEvent.click(next);
			seen.push(current());
		}
		expect(seen).toEqual([
			...selected.map((work) => work.title),
			selected[0].title,
		]);
	});

	it('loops backward from the first work to the last', () => {
		fireEvent.click(carousel.getByRole('button', {name: 'Previous work'}));
		expect(current()).toBe(selected[last].title);
		expect(carousel.getByText('6 of 6')).toBeInTheDocument();
	});

	it('follows the arrow keys', () => {
		fireEvent.keyDown(window, {key: 'ArrowRight'});
		expect(current()).toBe(selected[1].title);
		fireEvent.keyDown(window, {key: 'ArrowLeft'});
		fireEvent.keyDown(window, {key: 'ArrowLeft'});
		expect(current()).toBe(selected[last].title);
	});

	it('follows a swipe without opening the work', () => {
		const slide = element.querySelector('[data-offset="0"]')!;
		fireEvent.pointerDown(slide, {clientX: 200});
		fireEvent.pointerUp(slide, {clientX: 80});
		fireEvent.click(slide);
		expect(current()).toBe(selected[1].title);
	});

	it('moves to a side picture when it is clicked', () => {
		fireEvent.click(element.querySelector('[data-offset="-1"]')!);
		expect(current()).toBe(selected[last].title);
	});

	it('leaves only the centre picture to the keyboard', () => {
		const reachable = [...element.querySelectorAll('[data-offset]')].filter(
			(slide) => slide.getAttribute('tabindex') !== '-1',
		);
		expect(reachable).toHaveLength(1);
		expect(reachable[0]).toHaveAttribute('data-offset', '0');
	});
});
