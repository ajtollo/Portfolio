import {useEffect} from 'react';
import {canonicalUrl, metaTags, type PageMeta} from './meta';

export const usePageMeta = (meta: PageMeta) => {
	useEffect(() => {
		document.title = meta.title;
		for (const [attribute, name, content] of metaTags(meta)) {
			let tag = document.head.querySelector(`meta[${attribute}="${name}"]`);
			if (!tag) {
				tag = document.createElement('meta');
				tag.setAttribute(attribute, name);
				document.head.append(tag);
			}
			tag.setAttribute('content', content);
		}
		let link = document.head.querySelector('link[rel="canonical"]');
		if (meta.noindex) {
			link?.remove();
			return;
		}
		if (!link) {
			link = document.createElement('link');
			link.setAttribute('rel', 'canonical');
			document.head.append(link);
		}
		link.setAttribute('href', canonicalUrl(meta));
	}, [meta]);
};
