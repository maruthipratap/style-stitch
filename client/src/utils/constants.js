export const CATEGORIES = [
  { value: 'men', label: 'Men' },
  { value: 'women', label: 'Women' },
  { value: 'unisex', label: 'Unisex' },
  { value: 'kids', label: 'Kids' },
  { value: 'accessories', label: 'Accessories' },
];

export const SUBCATEGORIES = [
  'tops', 'bottoms', 'dresses', 'outerwear', 'activewear',
  'formal', 'casual', 'shoes', 'bags', 'jewelry',
  'watches', 'sunglasses', 'hats', 'scarves', 'other',
];

export const GARMENT_TYPES = [
  { value: 'top', label: 'Top' },
  { value: 'bottom', label: 'Bottom' },
  { value: 'dress', label: 'Dress' },
  { value: 'outerwear', label: 'Outerwear' },
  { value: 'fullbody', label: 'Full Body' },
  { value: 'accessory', label: 'Accessory' },
  { value: 'footwear', label: 'Footwear' },
];

export const STYLE_TYPES = [
  { value: 'classic', label: '🎩 Classic', description: 'Timeless, elegant pieces' },
  { value: 'bohemian', label: '🌸 Bohemian', description: 'Free-spirited, flowy' },
  { value: 'streetwear', label: '🔥 Streetwear', description: 'Urban, edgy looks' },
  { value: 'minimalist', label: '✨ Minimalist', description: 'Clean, simple lines' },
  { value: 'glamorous', label: '💎 Glamorous', description: 'Bold, show-stopping' },
  { value: 'sporty', label: '⚡ Sporty', description: 'Athletic, active style' },
  { value: 'vintage', label: '🎬 Vintage', description: 'Retro-inspired fashion' },
];

export const SUBSCRIPTION_TIERS = {
  free: { name: 'Free', credits: 5, price: 0 },
  pro: { name: 'Pro', credits: 50, price: 499 },
  unlimited: { name: 'Unlimited', credits: Infinity, price: 999 },
};

export const QUIZ_QUESTIONS = [
  {
    id: 'style',
    question: 'What best describes your fashion vibe?',
    options: STYLE_TYPES,
  },
  {
    id: 'colors',
    question: 'Which color palette speaks to you?',
    options: [
      { value: 'neutrals', label: '🤎 Earthy Neutrals' },
      { value: 'pastels', label: '🩷 Soft Pastels' },
      { value: 'bold', label: '🔴 Bold & Vibrant' },
      { value: 'monochrome', label: '⬛ Monochrome' },
      { value: 'jewel', label: '💜 Jewel Tones' },
    ],
  },
  {
    id: 'fit',
    question: 'What fit do you prefer?',
    options: [
      { value: 'slim', label: '👔 Slim & Tailored' },
      { value: 'regular', label: '👕 Regular & Comfortable' },
      { value: 'oversized', label: '🧥 Oversized & Relaxed' },
    ],
  },
  {
    id: 'occasion',
    question: 'Where do you dress up most?',
    options: [
      { value: 'office', label: '💼 Office & Work' },
      { value: 'casual', label: '☕ Casual Outings' },
      { value: 'party', label: '🎉 Parties & Events' },
      { value: 'gym', label: '🏋️ Gym & Sports' },
      { value: 'all', label: '🌟 All of the Above' },
    ],
  },
];
