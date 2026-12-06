import { useTheme, useTranslation } from '@/contexts';
import { Moon, Sun, SunMoon } from 'lucide-react';
import { motion } from 'motion/react';

const ThemeToggle = () => {
	const { cycleTheme, isDarkMode, theme } = useTheme();
	const { t, textLanguage } = useTranslation();

	const themeAction = theme === 'system' ? 'lightTheme' : theme === 'light' ? 'darkTheme' : 'systemTheme';

	return (
		<motion.button type='button' onClick={cycleTheme} aria-label={t(themeAction)} lang={textLanguage(themeAction)} data-cy='theme-toggle' className='btn btn-primary btn-icon min-h-10' whileTap={{ scale: 0.9 }}>
			<motion.span animate={{ rotate: theme === 'system' ? 0 : isDarkMode ? 0 : 360 }} transition={{ duration: 0.3 }}>
				{theme === 'system' ? <SunMoon aria-hidden='true' className='size-5 shrink-0' /> : isDarkMode ? <Moon aria-hidden='true' className='size-5 shrink-0' /> : <Sun aria-hidden='true' className='size-5 shrink-0' />}
			</motion.span>
		</motion.button>
	);
};

export { ThemeToggle };
