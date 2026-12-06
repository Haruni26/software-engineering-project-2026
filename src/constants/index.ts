const NAV_LINKS = [
	{ to: '/', label: 'home' },
	{ to: '/explore', label: 'explore' },
	{ to: '/animals', label: 'animals' },
	{ to: '/trees', label: 'trees' },
	{ to: '/visit', label: 'visit' },
	{ to: '/kids', label: 'kids' },
	{ to: '/about', label: 'about' },
] as const;

const LANGUAGES = [
	{ label: 'English', code: 'en' },
	{ label: 'Français', code: 'fr' },
] as const;

export { LANGUAGES, NAV_LINKS };
