export const ranges = [
  {
    id: 'knitted', title: 'Knitted Range', eyebrow: 'Knitted apparel',
    intro: 'Comfort-led knitted uniforms for everyday school life, sports and active use.',
    categories: [
      'T-Shirts & Polo Shirts', 'Sports Uniforms', 'Tracksuits', 'House Uniforms',
      'Knitted Skirts & Trousers'
    ]
  },
  {
    id: 'woven', title: 'Woven & Other Uniforms', eyebrow: 'Woven apparel',
    intro: 'A complete selection of woven school and institutional uniform essentials.',
    categories: [
      'Shirts', 'Bottoms', 'Pinafores', 'Salwar & Churidar', 'Blazers',
      'Waistcoats', 'Lab Coats', 'Ties & Belts', 'Sweaters & Winter Wear',
      'Customised School Uniforms'
    ]
  }
];

export const slugify = (value) => value.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

// Starter catalogue examples. Replace these with actual Ridhvick product photos in the admin panel.
export const demoProducts = [
  { id: 'demo-1', name: 'Classic Polo Uniform', range: 'knitted', category: 'T-Shirts & Polo Shirts', description: 'Customisable knitted polo shirts for schools and institutions.', image_url: 'https://images.unsplash.com/photo-1627225924765-552d49cf47ad?auto=format&fit=crop&w=900&q=85', active: true },
  { id: 'demo-2', name: 'Performance Sports Set', range: 'knitted', category: 'Sports Uniforms', description: 'Comfortable sportswear for training, events and activity.', image_url: 'https://images.unsplash.com/photo-1523398002811-999ca8dec234?auto=format&fit=crop&w=900&q=85', active: true },
  { id: 'demo-3', name: 'School Tracksuit', range: 'knitted', category: 'Tracksuits', description: 'Coordinated tracksuits for school teams and activities.', image_url: 'https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?auto=format&fit=crop&w=900&q=85', active: true },
  { id: 'demo-4', name: 'House Colour Polo', range: 'knitted', category: 'House Uniforms', description: 'House-colour knitted uniforms with custom school branding.', image_url: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=900&q=85', active: true },
  { id: 'demo-5', name: 'Knitted Bottoms', range: 'knitted', category: 'Knitted Skirts & Trousers', description: 'Flexible knitted skirts and trousers for school uniforms.', image_url: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=85', active: true },
  { id: 'demo-6', name: 'Formal Uniform Shirt', range: 'woven', category: 'Shirts', description: 'Smart woven shirts for boys and girls.', image_url: 'https://images.unsplash.com/photo-1598033129183-c4f50c736f10?auto=format&fit=crop&w=900&q=85', active: true },
  { id: 'demo-7', name: 'Woven Uniform Bottoms', range: 'woven', category: 'Bottoms', description: 'School trousers, skirts and other woven bottoms.', image_url: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=900&q=85', active: true },
  { id: 'demo-8', name: 'School Blazer', range: 'woven', category: 'Blazers', description: 'Tailored formal blazers for institutional uniforms.', image_url: 'https://images.unsplash.com/photo-1592878904946-b3cd8ae243d0?auto=format&fit=crop&w=900&q=85', active: true }
];
