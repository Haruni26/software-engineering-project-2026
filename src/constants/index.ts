import RedSpruceImage from '@/assets/img/trees/red-spruce.webp';
import BalsamFirImage from '@/assets/img/trees/balsam-fir.webp';
import EasternHemlockImage from '@/assets/img/trees/eastern-hemlock.webp';
import EasternWhitePineImage from '@/assets/img/trees/eastern-white-pine.webp';
import RedMapleImage from '@/assets/img/trees/red-maple.webp';
import YellowBirchImage from '@/assets/img/trees/yellow-birch.webp';
import WhiteBirchImage from '@/assets/img/trees/white-birch.webp';
import TamarackImage from '@/assets/img/trees/tamarack.webp';
import AnimalsImage from '@/assets/img/animals.webp';
import BarredOwlImage from '@/assets/img/animals/barred-owl.webp';
import BlackBearImage from '@/assets/img/animals/black-bear.webp';
import KidsZoneImage from '@/assets/img/kids-zone.webp';
import NatureMatchingImage from '@/assets/img/nature-matching.webp';
import PileatedWoodpeckerImage from '@/assets/img/animals/pileated-woodpecker.webp';
import RaccoonImage from '@/assets/img/raccoon.webp';
import RedSquirrelImage from '@/assets/img/animals/red-squirrel.webp';
import RiverOtterImage from '@/assets/img/animals/river-otter.webp';
import SnowshoeHareImage from '@/assets/img/animals/snowshoe-hare.webp';
import SpringPeeperImage from '@/assets/img/animals/spring-peeper.webp';
import TrailsImage from '@/assets/img/trails.webp';
import TreesImage from '@/assets/img/trees.webp';
import WhiteTailedDeerImage from '@/assets/img/animals/white-tailed-deer.webp';
import WoodTurtleImage from '@/assets/img/animals/wood-turtle.webp';
import type { CardType, CareItemType, HabitatType, LegalSectionType, TeamRoleType, TreeGroupType } from '@/types';
import { Backpack, Binoculars, Compass, Droplets, Footprints, HeartHandshake, Leaf, Map, MapPin, PawPrint, Puzzle, TreePine, Trees, Users, Waves } from 'lucide-react';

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

const PAGE_SHELL = 'w-full max-w-340 mx-auto px-4 sm:px-6 lg:px-8';
const SECTION_PANEL = 'grid gap-8 rounded-4xl bg-sage-100 p-6 dark:bg-forest-600 sm:p-8 lg:gap-10 lg:p-10';
const SECTION_CARD_GRID = 'grid gap-4 sm:grid-cols-2 lg:grid-cols-3';
const SECTION_CTA = 'flex flex-col gap-6 rounded-4xl bg-forest-800 p-6 text-cream-50 dark:bg-forest-950 sm:p-8 md:flex-row md:items-center md:justify-between lg:p-10';

const ANIMAL_HABITATS: HabitatType[] = [
	{
		id: 'in-the-trees',
		title: 'In the trees',
		intro: 'Look up and listen. Trunks, branches, and hollow trees give birds and squirrels food, shelter, and a place to nest.',
		animals: [
			{
				name: 'Barred owl',
				image: BarredOwlImage,
				about: 'Listen for a call that sounds like “who cooks for you?” Barred owls nest in hollow trees, so old trees with cavities matter to them.',
				lookFor: 'A round face, dark eyes, and brown-and-white streaks on the chest.',
				bestTime: 'Dusk and after dark.',
			},
			{
				name: 'Pileated woodpecker',
				image: PileatedWoodpeckerImage,
				about: 'Among the largest woodpeckers in North America, it chisels rectangular holes in dead and dying trees to reach ants and beetle larvae. Other animals move into those holes later.',
				lookFor: 'A bright red crest, a loud ringing call, and fresh wood chips at the base of a tree.',
				bestTime: 'Daytime, especially in the morning.',
			},
			{
				name: 'Red squirrel',
				image: RedSquirrelImage,
				about: 'Red squirrels stash spruce and pine cones in piles called middens and scold anyone who gets too close. Those caches feed them through winter.',
				lookFor: 'A small reddish-brown squirrel and heaps of cone scales at the base of a tree.',
				bestTime: 'Daytime, all year. They don’t hibernate.',
			},
		],
	},
	{
		id: 'on-the-forest-floor',
		title: 'On the forest floor',
		intro: 'Trails, fallen logs, and berry patches are busy places, mostly at the edges of the day.',
		animals: [
			{
				name: 'White-tailed deer',
				image: WhiteTailedDeerImage,
				about: 'Deer browse on twigs, buds, and leaves, and follow the same trails again and again. A fawn resting alone in the grass in early summer isn’t abandoned. Its mother is usually nearby.',
				lookFor: 'Tracks shaped like two pointed halves, and a white tail flashing as they bound away.',
				bestTime: 'Dawn and dusk.',
			},
			{
				name: 'Black bear',
				image: BlackBearImage,
				about: 'The black bear is the only bear in Nova Scotia. It eats berries, plants, insects, and whatever else it can find, and spends the coldest part of winter in a den.',
				lookFor: 'Claw marks on tree bark and logs that have been rolled over.',
				bestTime: 'Early morning and evening from spring to fall. Sightings are rare.',
			},
			{
				name: 'Snowshoe hare',
				image: SnowshoeHareImage,
				about: 'Big hind feet help the snowshoe hare move on snow, and its coat turns from brown to white in winter so it blends in.',
				lookFor: 'Long, oval hind-foot tracks in the snow and thickets of young trees where it hides.',
				bestTime: 'Dusk, night, and dawn.',
			},
		],
	},
	{
		id: 'at-the-waters-edge',
		title: 'At the water’s edge',
		intro: 'Streams, ponds, and wet ground attract animals that need clean water to feed and breed.',
		animals: [
			{
				name: 'River otter',
				image: RiverOtterImage,
				about: 'Otters hunt fish, frogs, and other small water animals, and they slide down muddy or snowy banks. Clean water is what keeps them here.',
				lookFor: 'A long, dark, sleek body, a thick tail, and slide marks on the bank.',
				bestTime: 'Early morning and evening.',
			},
			{
				name: 'Wood turtle',
				image: WoodTurtleImage,
				about: 'Wood turtles are a species at risk. They spend much of the year in clear streams and wander the nearby forest in summer. If you find one, give it space and keep dogs away.',
				lookFor: 'A bumpy, ridged shell and orange or yellow skin on the neck and legs.',
				bestTime: 'Warm days from spring to early fall.',
			},
			{
				name: 'Spring peeper',
				image: SpringPeeperImage,
				about: 'This tiny frog is much easier to hear than to see. In spring, males call from wetlands and pond edges, and a whole group sounds like sleigh bells.',
				lookFor: 'A small tan frog with a darker X on its back.',
				bestTime: 'Spring evenings, once the ice is off the ponds.',
			},
		],
	},
];

const WILDLIFE_VISITOR_TIPS = [
	{
		title: 'Give them space',
		text: 'Watch from a distance and let animals move on their own. If you see a bear, stay calm, back away slowly, and don’t run.',
	},
	{
		title: 'Never feed wildlife',
		text: 'Human food can make animals sick and teaches them to look for people.',
	},
	{
		title: 'Keep dogs on a leash',
		text: 'Dogs can frighten wildlife, disturb nests, and get into trouble with animals like porcupines and bears.',
	},
	{
		title: 'Stay on the trail',
		text: 'Marked trails keep nests, dens, and young plants from being trampled.',
	},
];

const TREE_GROUPS: TreeGroupType[] = [
  {
    id: "evergreens",
    title: "Evergreens",
    intro:
      "These trees stay green all year, so they’re the ones that stand out on a winter walk. Check the needles first, then the bark.",
    leafLabel: "Needles",
    trees: [
      {
        name: "Red spruce",
        image: RedSpruceImage,
        about:
          "Red spruce is Nova Scotia’s provincial tree and a backbone of the Acadian forest. Trees can stand for centuries.",
        leaves:
          "Short, stiff, and four-sided, so you can roll one between your fingers.",
        bark: "Reddish-brown to grey, breaking into thin scales.",
      },
      {
        name: "Balsam fir",
        image: BalsamFirImage,
        about:
          "The classic Christmas-tree smell comes from balsam fir. Its cones stand upright on the branches instead of hanging down.",
        leaves: "Flat, soft, and blunt, with two pale stripes underneath.",
        bark: "Smooth and grey on young trees, with small resin blisters you can feel.",
      },
      {
        name: "Eastern hemlock",
        image: EasternHemlockImage,
        about:
          "Hemlocks grow well in deep shade and can live for centuries. Their dense branches shelter birds and other animals in winter.",
        leaves: "Very short and flat, with two white stripes underneath.",
        bark: "Brown to grey, with deep ridges on older trees.",
      },
      {
        name: "Eastern white pine",
        image: EasternWhitePineImage,
        about:
          "White pines can grow taller than the trees around them, so they often poke up above the canopy.",
        leaves: "Long, soft, and bundled in groups of five.",
        bark: "Smooth and greenish on young trees, deeply furrowed on old ones.",
      },
    ],
  },
  {
    id: "changing-leaves",
    title: "Trees that drop their leaves",
    intro:
      "These trees change with the seasons. Look at leaf shape in summer, colour in fall, and bark once the branches are bare.",
    leafLabel: "Leaves",
    trees: [
      {
        name: "Red maple",
        image: RedMapleImage,
        about:
          "One of the first trees to show colour each year, with red flowers in spring and bright red leaves in fall. It grows in both wet and dry soil.",
        leaves: "Three main lobes with toothed edges and pale undersides.",
        bark: "Smooth and grey when young, dark and ridged with age.",
      },
      {
        name: "Yellow birch",
        image: YellowBirchImage,
        about:
          "Snap a fallen twig and sniff it: yellow birch smells like wintergreen. Young trees often start out growing on old stumps and logs.",
        leaves: "Oval with a pointed tip and sharply toothed edges.",
        bark: "Shiny yellow-bronze, curling off in thin strips.",
      },
      {
        name: "White birch",
        image: WhiteBirchImage,
        about:
          "Also called paper birch. It grows back quickly after a forest is cleared or disturbed, so it is often one of the first trees to return.",
        leaves: "Oval to triangular, with double-toothed edges.",
        bark: "Bright white and peeling in papery sheets. Please leave it on the tree.",
      },
      {
        name: "Tamarack",
        image: TamarackImage,
        about:
          "A conifer that turns gold in fall and then drops its needles. Look for it in wet ground, like bogs and swamp edges.",
        leaves: "Soft needles in tufts along short, stubby twigs.",
        bark: "Reddish-brown and flaky.",
      },
    ],
  },
];

const TREE_SEASONS = [
  {
    title: "Spring",
    text: "Buds swell, and red maple flowers give the treetops a red haze before the leaves open.",
  },
  {
    title: "Summer",
    text: "Full canopies shade the trail, and leaf shapes are at their easiest to compare.",
  },
  {
    title: "Fall",
    text: "Red maples turn bright red, birches turn yellow, and tamaracks go gold before dropping their needles.",
  },
  {
    title: "Winter",
    text: "Evergreens stay green against bare branches, and bark patterns are easy to see.",
  },
];

const CARE_ITEMS: CareItemType[] = [
  {
    title: "The forest",
    icon: Trees,
    text: "Red spruce, balsam fir, hemlock, and birch make up an Acadian forest. Old trees and fallen logs stay where they are, because they feed and shelter other living things.",
  },
  {
    title: "Streams and wetlands",
    icon: Droplets,
    text: "Clean water moves through the woodland on its way to the bay. Wetlands filter and store it, and they are home to frogs, turtles, and otters.",
  },
  {
    title: "Wildlife",
    icon: PawPrint,
    text: "From owls to deer, animals need room to feed, nest, and travel. Protecting large, connected areas of habitat gives them that room.",
  },
  {
    title: "Visitors",
    icon: Footprints,
    text: "Families, visitors, and learners are welcome on the trails. We want everyone to leave knowing a little more about the woodland than when they arrived.",
  },
];

// TODO: add a name for each role once the team is confirmed
const TEAM_ROLES: TeamRoleType[] = [
  {
    role: "Land steward",
    icon: Leaf,
    about:
      "Keeps an eye on the health of the forest, streams, and wildlife, and decides where and how the land is cared for.",
  },
  {
    role: "Trail and visitor services",
    icon: MapPin,
    about:
      "Looks after the trails and signs, and is the friendly face for anyone planning or taking a visit.",
  },
  {
    role: "Education and programs",
    icon: Compass,
    about:
      "Plans school visits, guided walks, and the activities for kids, and turns what we learn about the woodland into stories.",
  },
  {
    role: "Volunteer coordinator",
    icon: Users,
    about:
      "Organizes trail days, clean-ups, and planting, and helps neighbours find a way to pitch in.",
  },
];

const FEATURE_CARDS: CardType[] = [
	{
		title: 'Animals',
		icon: Binoculars,
		desc: 'Meet the animals that live here.',
		audioTranslations: { fr: 'Animaux. Rencontrez les animaux qui vivent ici.' },
		to: '/animals',
		image: AnimalsImage,
	},
	{
		title: 'Trees',
		icon: TreePine,
		desc: 'Learn about our talking trees!',
		audioTranslations: { fr: 'Arbres. Découvrez nos arbres parlants !' },
		to: '/trees',
		image: TreesImage,
	},
	{
		title: 'Trails',
		icon: Footprints,
		desc: 'See the trails and plan a visit.',
		audioTranslations: { fr: 'Sentiers. Découvrez les sentiers et planifiez votre visite.' },
		to: '/visit',
		image: TrailsImage,
	},
	{
		title: 'Kids Zone',
		icon: Compass,
		desc: 'Games, stories and fun facts!',
		audioTranslations: { fr: 'Coin des enfants. Des jeux, des histoires et des faits amusants !' },
		to: '/kids',
		image: KidsZoneImage,
	},
];

const KIDS_CARDS: CardType[] = [
	{
		title: 'Talking Trees',
		icon: TreePine,
		desc: 'Listen to trees and learn fun facts!',
		audioTranslations: { fr: 'Arbres parlants. Écoutez les arbres et découvrez des faits amusants !' },
		to: '/kids/talking-trees',
		image: TreesImage,
	},
	{
		title: 'Animal Quiz',
		icon: Binoculars,
		desc: 'Test your animal knowledge!',
		audioTranslations: { fr: 'Quiz sur les animaux. Testez vos connaissances sur les animaux !' },
		to: '/kids/animal-quiz',
		image: RaccoonImage,
	},
	{
		title: 'Nature Matching',
		icon: Puzzle,
		desc: 'Match the leaves, animals and more!',
		audioTranslations: { fr: 'Jeu d’association dans la nature. Associez les feuilles, les animaux et bien plus encore !' },
		to: '/kids/nature-matching',
		image: NatureMatchingImage,
	},
	{
		title: 'Explore the Map',
		icon: Map,
		desc: 'Find the trails and landmarks!',
		audioTranslations: { fr: 'Explorez la carte. Trouvez les sentiers et les points de repère !' },
		to: '/visit',
		image: TrailsImage,
	},
];

const EXPLORE_PATHS: CardType[] = [
	{ title: 'Meet the wildlife', desc: 'Discover the birds, mammals, and amphibians that make this woodland their home.', image: AnimalsImage, to: '/animals', icon: Binoculars, action: 'Explore animals' },
	{ title: 'Know the trees', desc: 'Learn to spot familiar trees by their leaves, needles, and bark.', image: TreesImage, to: '/trees', icon: Leaf, action: 'Explore trees' },
	{ title: 'Get ready to visit', desc: 'Find simple ways to prepare for a thoughtful day outdoors.', image: TrailsImage, to: '/visit', icon: Footprints, action: 'Plan a visit' },
];

const EXPLORE_HABITATS = [
	{
		title: 'Yellow birch forest',
		description: 'Look for shiny, bronze bark that curls in thin strips. Compare it with the bright, papery bark of a white birch.',
		icon: Trees,
	},
	{
		title: 'Forest floor',
		description: 'Watch for animal tracks and fallen logs from the trail. Logs and leaf litter give small woodland creatures places to shelter.',
		icon: Leaf,
	},
	{
		title: 'Streams & wetlands',
		description: 'Pause and listen for frogs near the water’s edge. Wetlands hold and filter water and give wildlife places to feed and breed.',
		icon: Droplets,
	},
];

const CONSERVATION_HABITATS = [
	{ title: 'Yellow birch forest', desc: 'Yellow birch can take root on old stumps and logs. Leaving fallen wood in place helps new trees grow and gives small animals shelter.', icon: Trees, to: '/trees', action: 'Explore trees' },
	{ title: 'Streams and wetlands', desc: 'Wetlands slow and store water. Along the water’s edge, frogs, wood turtles, and river otters find food and shelter.', icon: Droplets, to: '/animals', action: 'Explore animals' },
	{ title: 'Space for wildlife', desc: 'Connected habitats let animals move between places to feed, rest, and raise their young. Watch from a distance so wildlife has room to move.', icon: PawPrint, to: '/explore', action: 'Explore the Forest' },
];

const VISIT_ESSENTIALS = [
	{ title: 'Before you go', text: 'Check current access information before travelling. Bring water, dress for the weather, and choose footwear suited to uneven ground.', icon: Backpack },
	{ title: 'On the trail', text: 'Stay on marked paths, take your litter home, and leave plants, bark, and fallen logs where you find them.', icon: MapPin },
	{ title: 'Share the space', text: 'Watch wildlife from a distance, keep dogs on a leash, and give other visitors room to enjoy the quiet.', icon: HeartHandshake },
];

const PRIVACY_SECTIONS: LegalSectionType[] = [
	{ title: 'Information you choose to share', paragraphs: ['The demo contact form validates your message in the browser. It does not send or store your message.'] },
	{ title: 'Preferences on your device', paragraphs: ['Your browser stores your selected language and theme in local storage. You can clear these preferences through your browser settings. The audio controls use your browser’s speech features when available.'] },
	{ title: 'Website delivery and images', paragraphs: ['The service that hosts the website may process technical information, such as your IP address and request details, to deliver pages and protect the service. Some images load from Unsplash, so your browser may connect to that provider when displaying them.'] },
	{ title: 'Questions about privacy', paragraphs: ['If you have a question about how the site handles information, use the Contact page. This notice describes the features currently implemented on the website and will be updated if those features change.'] },
];

const ACCESSIBILITY_SECTIONS: LegalSectionType[] = [
	{ title: 'Using the website', paragraphs: ['The site includes keyboard accessible navigation, labelled form fields, text alternatives for meaningful images, and a language selector for English and French. You can use your browser’s zoom and accessibility settings to adjust how the site appears.'] },
	{ title: 'Audio and motion', paragraphs: ['Audio buttons offer an optional way to listen to selected content. Text remains available on the page. Some visual effects respond to reduced motion preferences where supported.'] },
	{ title: 'Feedback and assistance', paragraphs: ['If you encounter a barrier or need information in another format, please describe the page and the problem using the Contact page. We will use your feedback to improve the experience.'] },
];

const KIDS_ACTIVITIES = [
	{ title: 'Talking Trees', icon: TreePine, text: 'Listen to a tree and find out why it matters to the forest.', to: '/kids/talking-trees', image: TreesImage, action: 'Listen to the trees' },
	{ title: 'Nature Matching', icon: Puzzle, text: 'Match each living thing with a clue about its home.', to: '/kids/nature-matching', image: NatureMatchingImage, action: 'Play matching' },
	{ title: 'Animal Quiz', icon: Binoculars, text: 'Test what you know about woodland animals.', to: '/kids/animal-quiz', image: RaccoonImage, action: 'Take the quiz' },
];

const TREE_STORIES = [
	{ name: 'Red maple', image: RedMapleImage, story: 'Hello! I am a red maple. My leaves turn bright red in fall. Birds rest in my branches, and my leaves help make the air cleaner.', fr: 'Bonjour ! Je suis un érable rouge. Mes feuilles deviennent rouge vif en automne. Les oiseaux se reposent dans mes branches et mes feuilles aident à purifier l’air.' },
	{ name: 'Balsam fir', image: BalsamFirImage, story: 'Hello! I am a balsam fir. My soft needles stay green in winter. My thick branches give birds a sheltered place to rest.', fr: 'Bonjour ! Je suis un sapin baumier. Mes aiguilles souples restent vertes en hiver. Mes branches épaisses offrent un abri aux oiseaux.' },
	{ name: 'White birch', image: WhiteBirchImage, story: 'Hello! I am a white birch. My bright bark stands out in the forest. Please leave my bark where it is so I can stay healthy.', fr: 'Bonjour ! Je suis un bouleau à papier. Mon écorce claire se remarque dans la forêt. Laissez mon écorce en place pour que je reste en bonne santé.' },
];

const NATURE_PAIRS = [
	{ animal: 'Barred owl', home: 'Hollow tree', image: BarredOwlImage },
	{ animal: 'River otter', home: 'Stream', image: RiverOtterImage },
	{ animal: 'Snowshoe hare', home: 'Forest floor', image: SnowshoeHareImage },
	{ animal: 'Spring peeper', home: 'Wetland', image: SpringPeeperImage },
];

const SHUFFLED_HOMES = [
	{ name: 'Wetland', icon: Droplets },
	{ name: 'Hollow tree', icon: TreePine },
	{ name: 'Forest floor', icon: Leaf },
	{ name: 'Stream', icon: Waves },
];

const ANIMAL_QUIZ_QUESTIONS = [
	{ prompt: 'Which animal has a bright red crest?', choices: ['Pileated woodpecker', 'River otter', 'Snowshoe hare'], answer: 0 },
	{ prompt: 'Which animal needs clean streams?', choices: ['Red squirrel', 'River otter', 'Barred owl'], answer: 1 },
	{ prompt: 'Which animal turns white in winter?', choices: ['Black bear', 'Wood turtle', 'Snowshoe hare'], answer: 2 },
];

const FOOTER_LINKS = {
	Explore: [
		{ label: 'Explore the Forest', href: '/explore' },
		{ label: 'Meet the Animals', href: '/animals' },
		{ label: 'Discover the Trees', href: '/trees' },
		{ label: 'Trails & Maps', href: '/visit' },
	],
	Discover: [
		{ label: 'Kids Zone', href: '/kids' },
		{ label: 'Talking Trees', href: '/kids/talking-trees' },
		{ label: 'Nature Matching', href: '/kids/nature-matching' },
		{ label: 'Animal Quiz', href: '/kids/animal-quiz' },
	],
	Information: [
		{ label: 'About the Area', href: '/about' },
		{ label: 'Plan Your Visit', href: '/visit' },
		{ label: 'Conservation', href: '/conservation' },
		{ label: 'Accessibility', href: '/legal/accessibility' },
	],
};

export {
	ACCESSIBILITY_SECTIONS,
	ANIMAL_HABITATS,
	ANIMAL_QUIZ_QUESTIONS,
	CARE_ITEMS,
	CONSERVATION_HABITATS,
	EXPLORE_HABITATS,
	EXPLORE_PATHS,
	FEATURE_CARDS,
	FOOTER_LINKS,
	KIDS_ACTIVITIES,
	KIDS_CARDS,
	LANGUAGES,
	NATURE_PAIRS,
	NAV_LINKS,
	PAGE_SHELL,
	SECTION_CARD_GRID,
	SECTION_CTA,
	SECTION_PANEL,
	PRIVACY_SECTIONS,
	SHUFFLED_HOMES,
	TEAM_ROLES,
	TREE_GROUPS,
	TREE_SEASONS,
	TREE_STORIES,
	VISIT_ESSENTIALS,
	WILDLIFE_VISITOR_TIPS,
};
