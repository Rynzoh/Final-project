window.addEventListener('DOMContentLoaded', () => {
	const btnEs = document.getElementById('lang-es');
	const btnEn = document.getElementById('lang-en');

	const translations = {
		destinationBtn: { es: 'Seleccione su destino ▾', en: 'Select your destination ▾' },
		destinationMenu: { es: ['Punta Cana', 'Puerto Plata', 'Santiago'], en: ['Punta Cana', 'Puerto Plata', 'Santiago'] },
		heroTitle: {
			es: ['Negocio 1', 'Negocio 2', 'Negocio 3'],
			en: ['Business 1', 'Business 2', 'Business 3']
		},
		heroText: {
			es: [
				'Descripción del negocio 1, elegancia y experiencia.',
				'Descripción del negocio 2, calidad y estilo.',
				'Descripción del negocio 3, perfección en cada detalle.'
			],
			en: [
				'Description of business 1 — elegance and experience.',
				'Description of business 2 — quality and style.',
				'Description of business 3 — perfection in every detail.'
			]
		},
		servicesTitle: { es: 'Nuestros Servicios', en: 'Our Services' },
		galleryTitle: { es: 'Imágenes (Carrusel)', en: 'Images (Carousel)' },
		contactTitle: { es: 'Contáctanos', en: 'Contact Us' },
		contactText: { es: 'Haz tu consulta ahora mismo, estamos listos para ayudarte.', en: 'Make your inquiry now — we are ready to help you.' },
		adsText: { es: 'Publicidad • Publicidad • Publicidad • Publicidad', en: 'Advertisement • Advertisement • Advertisement • Advertisement' }
	};

	let lang = localStorage.getItem('lang') || 'es';

	// expose setLanguage to global scope so inline onclicks or external calls can use it
	window.setLanguage = (selectedLang) => {
		lang = selectedLang;
		applyLanguage(lang);
		setActiveButton(lang);
	};

	function applyLanguage(l) {
		document.documentElement.lang = l;
		localStorage.setItem('lang', l);

		const destBtn = document.getElementById('destinationBtn');
		if (destBtn) destBtn.textContent = translations.destinationBtn[l];

		const menuItems = document.querySelectorAll('#destinationMenu li');
		menuItems.forEach((li, i) => {
			if (translations.destinationMenu[l] && translations.destinationMenu[l][i]) li.textContent = translations.destinationMenu[l][i];
		});

		// Update slides data so the existing slider shows correct language
		const slides = document.querySelectorAll('.slide');
		slides.forEach((slide, i) => {
			if (translations.heroTitle[l] && translations.heroTitle[l][i]) slide.dataset.title = translations.heroTitle[l][i];
			if (translations.heroText[l] && translations.heroText[l][i]) slide.dataset.text = translations.heroText[l][i];
		});

		const servicesTitle = document.getElementById('servicesTitle');
		if (servicesTitle) servicesTitle.textContent = translations.servicesTitle[l];

		const galleryTitle = document.getElementById('galleryTitle');
		if (galleryTitle) galleryTitle.textContent = translations.galleryTitle[l];

		const contactTitle = document.getElementById('contactTitle');
		if (contactTitle) contactTitle.textContent = translations.contactTitle[l];

		const contactText = document.getElementById('contactText');
		if (contactText) contactText.textContent = translations.contactText[l];

		document.querySelectorAll('.ads-text').forEach(a => a.textContent = translations.adsText[l]);

		// If slider's showSlide is available, refresh current slide text
		if (typeof showSlide === 'function') {
			const activeDot = document.querySelector('.dot.active');
			let idx = 0;
			if (activeDot) idx = Array.from(document.querySelectorAll('.dot')).indexOf(activeDot);
			showSlide(idx);
		}
	}

	// split buttons behavior
	function setActiveButton(selected) {
		if (btnEs) btnEs.classList.toggle('active', selected === 'es');
		if (btnEn) btnEn.classList.toggle('active', selected === 'en');
		if (btnEs) btnEs.setAttribute('aria-pressed', selected === 'es' ? 'true' : 'false');
		if (btnEn) btnEn.setAttribute('aria-pressed', selected === 'en' ? 'true' : 'false');
	}

	if (btnEs) {
		btnEs.addEventListener('click', (e) => {
			lang = 'es';
			applyLanguage(lang);
			setActiveButton(lang);
			e.stopPropagation();
		});
	}

	if (btnEn) {
		btnEn.addEventListener('click', (e) => {
			lang = 'en';
			applyLanguage(lang);
			setActiveButton(lang);
			e.stopPropagation();
		});
	}

	// apply language on load
	applyLanguage(lang);
	setActiveButton(lang);
});
