import { LANGUAGES, NAV_LINKS } from '@/constants';
import type { TranslationsType } from '@/contexts/audio-context';
import type { LucideIcon } from 'lucide-react';
import { type CSSProperties } from 'react';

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

export type { ButtonRadiusType, ButtonSizeType, ButtonVariantType, CardType, LanguageType, NavLinkType, ThemeContextValueType, ThemeType, TreeStyleType };
