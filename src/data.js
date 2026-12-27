// Prices transcribed from the studio's price menu.
export const serviceGroups = [
  {
    title: 'The base',
    items: [
      {
        title: 'Basic polish',
        description: 'All 10 natural nails, in one colour.',
        price: '₹350',
      },
      {
        title: 'Builder gel overlay',
        description: 'Optional add-on to basic polish, for all 10 natural nails.',
        price: '+₹150',
      },
    ],
  },
  {
    title: 'Nail art',
    items: [
      {
        title: 'Basic, single-colour',
        description: 'Dots, stripes, simple French tips, Chrome Finish.',
        price: '₹35 / nail',
      },
      {
        title: 'Complex, Multi-colour',
        description: 'Cat-eye effect, Flowers, Glitters Marbles, 3D-Art, Isolated Chrome',
        price: '₹55 / nail',
      },
      {
        title: 'Rhinestones',
        description: 'Charged per nail that receives rhinestones.',
        price: '₹40 / nail',
      }
    ],
  },
  {
    title: 'Extensions',
    note: 'Plain finish included.',
    items: [
      {
        title: 'Gel extensions',
        description: '',
        price: '₹1,000',
      },
      {
        title: 'Soft gel extensions',
        description: '',
        price: '₹1,200',
      },
    ],
  },
  {
    title: 'Press On',
    note: '',
    items: [
      {
        title: 'Custom Sizing',
        description: '',
        price: '₹450',
      },
      {
        title: 'Solid Color + 2 Accent Nails',
        description: '',
        price: '₹499',
      },
      {
        title: 'Solid Color + Simple French',
        description: '',
        price: '₹550',
      },
      {
        title: 'Application',
        description: '',
        price: '₹150',
      },
    ],
  },
]

export const services = serviceGroups.flatMap((group) => group.items)

// Gallery photos live in /public/gallery.
export const gallery = [
  { name: 'Red and rhinestone', image: '/gallery/nailimg1.webp' },
  { name: 'Pastel rainbow', image: '/gallery/nailimg2.webp' },
  { name: 'Pink floral', image: '/gallery/nailimg3.webp' },
  { name: 'Colour-pop', image: '/gallery/Hero1.webp' },
]
