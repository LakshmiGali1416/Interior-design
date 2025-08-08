import React from 'react';
import './Services.css';

const services = [
  {
    title: 'Interior Design',
    desc: 'Creative & functional designs for your home.',
    details: 'We offer space planning, 3D visualization, and full turnkey solutions tailored to your taste.',
    icon: '🛋️',
  },
  {
    title: '3D Visualization',
    desc: 'See your space before it’s built.',
    details: 'Photorealistic renders that help you finalize colors, furniture, and lighting before implementation.',
    icon: '🎨',
  },
  {
    title: 'Home Renovation',
    desc: 'Upgrade your living experience.',
    details: 'From flooring to smart home installations — we handle it all with precision.',
    icon: '🏠',
  },
  {
    title: 'Custom Furniture',
    desc: 'Unique designs for your space.',
    details: 'Bespoke furniture crafted to fit your style and functionality needs.',
    icon: '🪑',
  },
  {
    title: 'Kitchen Design',
    desc: 'Functional and stylish kitchens.',
    details: 'Modular designs with premium finishes, smart storage, and ergonomic layouts.',
    icon: '🍳',
  },
  {
    title: 'Bathroom Makeover',
    desc: 'Luxury and comfort in every detail.',
    details: 'Modern fittings, space optimization, and waterproofing solutions.',
    icon: '🛁',
  },
  {
    title: 'Lighting Design',
    desc: 'Perfect ambience for every room.',
    details: 'Layered lighting plans to enhance mood and aesthetics.',
    icon: '💡',
  },
  {
    title: 'Wall Treatments',
    desc: 'Transform plain walls into art.',
    details: 'Wallpaper, textured finishes, and accent wall concepts.',
    icon: '🖼️',
  },
  {
    title: 'Flooring Solutions',
    desc: 'Strong, stylish, and durable flooring.',
    details: 'Wood, vinyl, tile, and marble options for every budget.',
    icon: '🪵',
  },
  {
    title: 'Space Planning',
    desc: 'Make the most of every square foot.',
    details: 'Efficient layouts for both small apartments and large homes.',
    icon: '📐',
  },
  {
    title: 'Outdoor Spaces',
    desc: 'Beautiful gardens and patios.',
    details: 'Landscape design, seating arrangements, and water features.',
    icon: '🌳',
  },
  {
    title: 'Smart Home Integration',
    desc: 'Technology meets comfort.',
    details: 'Automated lighting, security, and climate control systems.',
    icon: '📱',
  },
  {
    title: 'Commercial Interiors',
    desc: 'Workspaces that inspire productivity.',
    details: 'Office, retail, and hospitality design solutions.',
    icon: '🏢',
  },
  {
    title: 'Children’s Room Design',
    desc: 'Fun and functional spaces for kids.',
    details: 'Themed interiors with storage, safety, and creativity.',
    icon: '🧸',
  },
  {
    title: 'Color Consultation',
    desc: 'Pick the perfect palette.',
    details: 'Color psychology and trend analysis for your interiors.',
    icon: '🎨',
  },
  {
    title: 'Ceiling Design',
    desc: 'Elevate your interiors.',
    details: 'False ceilings, wooden beams, and creative lighting.',
    icon: '🏛️',
  },
  {
    title: 'Furniture Restoration',
    desc: 'Give old furniture a new life.',
    details: 'Refinishing, reupholstery, and vintage preservation.',
    icon: '🪙',
  },
  {
    title: 'Minimalist Design',
    desc: 'Less is more.',
    details: 'Clean lines, clutter-free layouts, and calming tones.',
    icon: '⚪',
  },
  {
    title: 'Luxury Interiors',
    desc: 'Opulence meets comfort.',
    details: 'Premium materials, designer pieces, and bespoke decor.',
    icon: '💎',
  },
  {
    title: 'Rustic Design',
    desc: 'Warm and earthy vibes.',
    details: 'Natural wood, stone textures, and cozy ambience.',
    icon: '🏕️',
  },
  {
    title: 'Eco-Friendly Design',
    desc: 'Sustainable and stylish.',
    details: 'Recycled materials, energy-efficient solutions, and indoor plants.',
    icon: '🌱',
  },
  {
    title: 'Industrial Design',
    desc: 'Urban chic for modern spaces.',
    details: 'Exposed brick, metal accents, and open layouts.',
    icon: '🏭',
  },
  {
    title: 'Bohemian Interiors',
    desc: 'Free-spirited decor.',
    details: 'Colorful patterns, eclectic furniture, and cozy textures.',
    icon: '🌺',
  },
  {
    title: 'Home Office Design',
    desc: 'Productivity at home.',
    details: 'Ergonomic furniture, tech setup, and aesthetic workspaces.',
    icon: '💻',
  },
  {
    title: 'Entryway Styling',
    desc: 'First impressions that last.',
    details: 'Storage solutions, decor accents, and lighting.',
    icon: '🚪',
  },
  {
    title: 'Pet-Friendly Interiors',
    desc: 'For your furry friends.',
    details: 'Scratch-resistant furniture, cozy corners, and play zones.',
    icon: '🐾',
  },
  {
    title: 'Event Styling',
    desc: 'Spaces for special moments.',
    details: 'Wedding, party, and festival decor services.',
    icon: '🎉',
  },
  {
    title: 'Seasonal Makeover',
    desc: 'Refresh your space every season.',
    details: 'Themes for summer, winter, and festive seasons.',
    icon: '🍂',
  },
  {
    title: 'Storage Solutions',
    desc: 'Smart and stylish storage.',
    details: 'Built-in units, modular wardrobes, and under-bed drawers.',
    icon: '📦',
  },
  {
    title: 'Art & Decor Selection',
    desc: 'The finishing touches.',
    details: 'Curating artwork, sculptures, and accessories.',
    icon: '🖌️',
  },
  {
    title: 'Home Staging',
    desc: 'Boost property appeal.',
    details: 'Professional staging to impress buyers and tenants.',
    icon: '🏡',
  },
  {
    title: 'Hospitality Interiors',
    desc: 'Designing comfort for guests.',
    details: 'Hotels, resorts, and Airbnbs with memorable interiors.',
    icon: '🏨',
  },
  {
    title: 'Showroom Design',
    desc: 'Highlight your products.',
    details: 'Creative layouts and lighting for retail displays.',
    icon: '🛍️',
  },
  {
    title: 'Vintage Styling',
    desc: 'Nostalgia in every corner.',
    details: 'Retro decor, antique finds, and classic patterns.',
    icon: '📻',
  },
  {
  title: 'Landscape Design',
  desc: 'Beautiful outdoor spaces for relaxation.',
  details: 'From garden layouts to water features, we design landscapes that blend beauty with functionality.',
  icon: '🌿',
},
{
  title: 'Wall Art & Decor',
  desc: 'Add personality to your interiors.',
  details: 'Custom murals, paintings, and decorative pieces that reflect your taste and style.',
  icon: '🖼️',
}
];

const Services = () => {
  return (
    <section className="services-section">
      <h2 className="services-main-heading">My Services</h2>
      <p className="services-subtitle">
        Transforming your space into something beautiful and functional.
      </p>

      <div className="services-grid">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="card-inner">
              <div className="card-front">
                <span className="service-icon">{service.icon}</span>
                <h3>{service.title}</h3>
                <p>{service.desc}</p>
              </div>
              <div className="card-back">
                <h3>{service.title}</h3>
                <p>{service.details}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
