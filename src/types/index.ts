import type { LANGUAGES, NAV_LINKS } from '@/constants';
import type { TranslationsType } from '@/contexts/audio-context';
import type { LucideIcon } from 'lucide-react';
import { type CSSProperties, type ReactNode } from 'react';

type NavLinkType = typeof NAV_LINKS;
type LanguageType = typeof LANGUAGES;

type CardType = {
	title: string;
	desc: string;
	to: string;
	image: string;
	icon: LucideIcon;
	action?: string;
	audioTranslations?: TranslationsType;
};

type ThemeType = 'light' | 'dark' | 'system';

type ThemeContextValueType = {
	theme: ThemeType;
	isDarkMode: boolean;
	cycleTheme: () => void;
};

type TreeStyleType = CSSProperties & {
	'--tree-rotation': string;
};

type ButtonVariantType = 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';

type ButtonSizeType = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'icon';

type ButtonRadiusType = 'md' | 'lg' | 'full';

type AnimalType = {
	name: string;
	image: string;
	about: string;
	lookFor: string;
	bestTime: string;
};

type HabitatType = {
	id: string;
	title: string;
	intro: string;
	animals: AnimalType[];
};

type TreeType = {
	name: string;
	image: string;
	about: string;
	leaves: string;
	bark: string;
};

type TreeGroupType = {
	id: string;
	title: string;
	intro: string;
	// "Needles" for evergreens, "Leaves" for the rest
	leafLabel: string;
	trees: TreeType[];
};

type CareItemType = {
	icon: LucideIcon;
	title: string;
	text: string;
};

type TeamRoleType = {
	icon: LucideIcon;
	role: string;
	name?: string;
	about: string;
};

type LegalSectionType = { title: string; paragraphs: string[] };

type ActivityLayoutProps = {
	title: string;
	description: string;
	children: ReactNode;
};

type LegalPageProps = {
	kind: 'privacy' | 'accessibility';
};

export type {
	ActivityLayoutProps,
	AnimalType,
	ButtonRadiusType,
	ButtonSizeType,
	ButtonVariantType,
	CardType,
	CareItemType,
	HabitatType,
	LanguageType,
	LegalPageProps,
	LegalSectionType,
	NavLinkType,
	TeamRoleType,
	ThemeContextValueType,
	ThemeType,
	TreeGroupType,
	TreeStyleType,
	TreeType,
};
