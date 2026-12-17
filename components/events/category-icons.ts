import {
  Baby, Bike, BookOpen, Briefcase, Cake, Camera, Clapperboard, Coffee, Disc3, Drum, Dumbbell, Flag, Gamepad2, Goal, GraduationCap,
  Guitar, HandHeart, Heart, Landmark, Laugh, Leaf, Medal, MicVocal, MoonStar, Music, Palette, Palmtree, PartyPopper, Presentation,
  Sailboat, Shirt, Sparkles, Star, Store, Swords, Tent, Theater, Ticket, Trophy, Users, Utensils, Waves, type LucideIcon,
} from 'lucide-react';
import { FALLBACK_ICON, isCategoryIcon, type CategoryIconId } from '@/lib/events/event-categories';

/**
 * Lot « Catégories » — dessin de chaque icône de la liste (lib/events/event-categories.ts). Importé par les ronds de l'accueil
 * (composant serveur : aucune icône n'alourdit la page) et par la page du super-administrateur.
 */
const ICONS: Readonly<Record<CategoryIconId, LucideIcon>> = {
  music: Music,
  'mic-vocal': MicVocal,
  guitar: Guitar,
  drum: Drum,
  'disc-3': Disc3,
  star: Star,
  'party-popper': PartyPopper,
  sparkles: Sparkles,
  cake: Cake,
  utensils: Utensils,
  coffee: Coffee,
  trophy: Trophy,
  medal: Medal,
  goal: Goal,
  dumbbell: Dumbbell,
  bike: Bike,
  swords: Swords,
  flag: Flag,
  sailboat: Sailboat,
  waves: Waves,
  palmtree: Palmtree,
  tent: Tent,
  leaf: Leaf,
  theater: Theater,
  laugh: Laugh,
  clapperboard: Clapperboard,
  palette: Palette,
  camera: Camera,
  shirt: Shirt,
  'book-open': BookOpen,
  'graduation-cap': GraduationCap,
  presentation: Presentation,
  briefcase: Briefcase,
  store: Store,
  'gamepad-2': Gamepad2,
  baby: Baby,
  users: Users,
  heart: Heart,
  'hand-heart': HandHeart,
  'moon-star': MoonStar,
  landmark: Landmark,
  ticket: Ticket,
};

/** Icône d'une catégorie ; « billet » pour un nom sorti de la liste. */
export function categoryIcon(id: string): LucideIcon {
  return ICONS[isCategoryIcon(id) ? id : FALLBACK_ICON];
}
