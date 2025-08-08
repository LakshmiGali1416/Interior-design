import React, { useEffect, useState } from "react";
import "./Gallery.css";

const images = [
  {
    url: "https://chiedesign.in/wp-content/uploads/2022/05/Luxury-Interior-Design-Living-Room-1080x675.jpg",
    title: "Luxury Living Room",
    description: `A luxurious living room design with premium interiors and elegant lighting.
    A cornerstone of luxury living room interior design is investing in high-quality materials. This practice ensures the durability of furniture and furnishings and contributes to the aesthetic appeal of the room thanks to the luxurious look and feel of such textiles and materials`
  },
  {
    url: "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    title: "Modern Lounge",
    description: `A modern lounge setup with minimalistic decor and warm tones.Modern living room design focuses on minimalism, clean lines, and functional furniture, often using a neutral color palette with pops of color through accents.
     Key elements include open floor plans, natural light, and the use of materials like metal, glass, and wood.` 
  },
  {
    url: "https://mccoymart.com/post/wp-content/uploads/best-interior-design-ideas-for-a-living-room-FI1.jpg",
    title: "Elegant Space",
    description:`An elegant space that combines comfort with style.Elegant space, in the context of interior design, refers to a space that is both visually pleasing and functional, often incorporating elements of luxury,
     sophistication, and timeless design. It's about creating a harmonious environment that exudes a sense of refinement and comfort, achieved through thoughtful selection of materials, colors, textures, and furnishings.`
  },
  {
    url: "https://images.pexels.com/photos/271805/pexels-photo-271805.jpeg",
    title: "Cozy Bedroom",
    description: `A warm and inviting bedroom space with soft lighting and wooden textures.Creating a cozy bedroom is all about incorporating elements that make the space feel warm, inviting, and restful. Whether you're 
    looking for a complete makeover or just a few small changes, the right combination of decor, textiles, and lighting can transform your bedroom into a comfortable retreat.`
  },
  {
    url: "https://images.pexels.com/photos/1082355/pexels-photo-1082355.jpeg",
    title: "Classic Kitchen",
    description: `A kitchen design that blends classic charm with modern convenience.Classic kitchen design is all about creating a timeless look that stands the test of time. Homeowners love the traditional materials used, 
    such as wood, marble, and stone, as they add a sense of warmth and character to the space.`
  },
  {
    url: "https://images.pexels.com/photos/259580/pexels-photo-259580.jpeg",
    title: "Open Dining",
    description: `A spacious dining area with elegant wooden furniture."Open dining" in a restaurant setting typically means a more relaxed and flexible approach to seating and dining times. It often refers to the absence of 
    traditional fixed seating arrangements or specific dining times, allowing guests to be seated as tables become available. This contrasts with the more formal, 
    fixed-seating arrangements common in some restaurants, where guests are assigned specific tables and dining times. `
  },
  {
    url: "https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg",
    title: "Minimalist Workspace",
    description: `A clean and functional workspace for creative thinking.In today’s fast-paced world, where distractions abound and chaos seems to reign, the concept of a minimalist workspace has gained significant traction. 
    But what does it really mean? A minimalist workspace is, at its core, a design approach that emphasizes simplicity, functionality, and a clutter-free environment. By stripping away unnecessary items and distractions, this style fosters productivity and mental clarity.`
  },
  {
    url: "https://images.pexels.com/photos/276724/pexels-photo-276724.jpeg",
    title: "Luxury Bathroom",
    description: `A modern bathroom with a luxurious marble finish.The most classic idea of luxury bathrooms includes bright white ceramics and gold faucets. The association of the bathroom with cleanliness becomes a style guideline here. Luxury bathrooms with marble wall 
    or floor tiles also fall into this category.`
  },
  {
    url: "https://images.pexels.com/photos/1571461/pexels-photo-1571461.jpeg",
    title: "Urban Apartment",
    description: `A stylish city apartment with contemporary design elements.Urban apartments are a popular housing choice in India due to their convenience, security, and lifestyle amenities. They offer a blend of modern living and community, often with features like fitness 
    centers, eco-friendly designs, and gated community security, according to a blog post from SOBHA Limited. Living in an urban apartment provides access to public transport, infrastructure, and a range of amenities, making daily life easier and more enjoyable. `
  },
  {
    url: "https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg",
    title: "Chic Hallway",
    description: `A well-lit hallway with elegant decor and soft tones.A "chic hallway" combines style and functionality, making a great first impression while providing practical storage and organization solutions. Key elements include a welcoming color palette, stylish storage, and decorative touches like art or mirrors`
  },
  {
    url: "https://images.pexels.com/photos/279719/pexels-photo-279719.jpeg",
    title: "Scandinavian Living Room",
    description: `A bright Scandinavian-inspired living space with cozy seating.Scandinavian style is a minimalist and functional design approach that emphasizes simplicity, clean lines, and natural materials.`
  },
  {
    url: "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg",
    title: "Luxury Bedroom",
    description: `A premium bedroom setup with plush bedding and soft lighting.A luxurious bedroom is characterized by high-quality materials, thoughtful design, and a focus on comfort and style. Key elements include 
    a sophisticated color palette, statement lighting, plush bedding, and elegant furniture`
  },
  {
    url: "https://images.pexels.com/photos/1571468/pexels-photo-1571468.jpeg",
    title: "Rustic Living Space",
    description: `A rustic yet modern space with wooden beams and stone walls.A rustic living space embodies a warm, cozy, and natural aesthetic, often featuring elements like exposed wood, stone, and a focus on natural materials and textures. It's characterized by a relaxed and comfortable atmosphere, achieved through the use of natural materials, earthy colors, and textured fabrics. `
  },
  {
    url: "https://images.pexels.com/photos/280216/pexels-photo-280216.jpeg",
    title: "Bright Kitchen",
    description: `A vibrant kitchen with white cabinets and colorful decor.It depends on its size. Here's the standard lumens per foot recommendation: For kitchens and dining rooms: 30-40 lumens per square foot (3,000 - 4,000 lumens per 100 square feet) For kitchen work areas: 70-80 lumens per square foot (7,000-8,000 lumens per 100 square feet)`
  },
  {
    url: "https://images.pexels.com/photos/1457841/pexels-photo-1457841.jpeg",
    title: "Elegant Dining",
    description: `An intimate dining setup with warm tones and soft lighting.Elegant dining experiences can be achieved through thoughtful design and attention to detail, encompassing everything from the ambiance and decor to the table setting and overall atmosphere. Here's a guide to creating an elegant dining space.`
  },
  {
    url: "https://images.pexels.com/photos/186077/pexels-photo-186077.jpeg",
    title: "Contemporary Office",
    description: "A sleek home office with modern furniture and decor."
  },
  {
    url: "https://images.pexels.com/photos/275484/pexels-photo-275484.jpeg",
    title: "Luxury Hall",
    description: `An opulent hallway with marble flooring and golden accents.Luxury hall content typically refers to high-quality, elegant, and sophisticated interior design and decor elements that create a sense of opulence and grandeur. This can include luxurious materials like marble, rich fabrics, statement lighting, and carefully curated furnishings.`
  },
  {
    url: "https://images.pexels.com/photos/534151/pexels-photo-534151.jpeg",
    title: "Outdoor Patio",
    description: `A relaxing outdoor patio with cozy seating and greenery.An outdoor patio is a paved area adjacent to a home, often used for dining or recreation. It can be enhanced with various elements like furniture, shade structures, lighting, and plants to create a comfortable and inviting space. `
  },
  {
    url: "https://images.pexels.com/photos/1571462/pexels-photo-1571462.jpeg",
    title: "Artistic Space",
    description: `A creative and artistic living space with bold wall designs.Artistic space, an element of art, refers to the area within and around art objects. It encompasses both the positive space (the area occupied by the subject) and negative space (the empty area surrounding the subject). Artists use space to create depth, perspective, and visual impact in their work. `
  },
  {
    url: "https://images.pexels.com/photos/534172/pexels-photo-534172.jpeg",
    title: "Modern Kitchen",
    description: `A sleek kitchen with minimal design and advanced appliances.Modern kitchen cabinetry is all about clean lines and simplicity. Inset doors, frameless designs, and flat-panel cabinets contribute to a sleek and seamless look. Mid-century modern cabinet pulls in brass, stainless steel, or matte black offer the perfect finishing touch.`
  },
  {
    url: "https://images.pexels.com/photos/210604/pexels-photo-210604.jpeg",
    title: "Kids Room",
    description: `A playful and colorful kids' bedroom with functional storage.A child's room should be a fun, safe, and functional space that fosters creativity and development. Essentials include a comfortable bed, storage solutions, a designated play area, and potentially a study space. Decorate with colors and themes that reflect the child's interests, and prioritize durable, kid-friendly furniture and decor. `
  },
  {
    url: "https://images.pexels.com/photos/1571465/pexels-photo-1571465.jpeg",
    title: "Soft Living Space",
    description: `A living room with plush furniture and soft color tones.Soft living space content focuses on creating a comfortable, relaxing, and inviting atmosphere within a living area. This involves incorporating elements like soft colors, comfortable seating, ambient lighting, and personal touches to foster a sense of coziness and well-being. `
  },
  {
    url: "https://images.pexels.com/photos/276528/pexels-photo-276528.jpeg",
    title: "Grand Staircase",
    description: `A dramatic staircase with an elegant chandelier.The "Grand Staircase" typically refers to the Grand Staircase-Escalante National Monument in Utah, a vast area characterized by its unique geological formations and rich paleontological history. This area is known for its series of colorful, step-like sedimentary rock formations that span millions of years of Earth's history. `
  },
  {
    url: "https://assets.architecturaldigest.in/photos/60083486274aca243711bdde/16:9/w_2560%2Cc_limit/Cover-1366x768.jpg",
    title: "Designer Kitchen",
    description: `A luxury kitchen with a central island and high-end finishes.A designer kitchen focuses on creating a stylish and functional space, often incorporating high-end materials, unique layouts, and personalized details. Key elements include statement islands, custom cabinetry, and thoughtful storage solutions. Luxury kitchens may feature a mix of materials like natural stone, handmade tile, and mixed finishes on hardware to create a curated, warm feel. `
  },
  {
    url: "https://images.pexels.com/photos/280232/pexels-photo-280232.jpeg",
    title: "Coastal Living",
    description: `A beach-inspired living room with light blue accents.Coastal living content encompasses interior design, home styles, and lifestyle aspects associated with coastal environments. It often involves light and airy spaces, natural materials, and a color palette inspired by the sea and shore. Modern coastal design also incorporates sleek lines and contrasting materials. `
  },
  {
    url: "https://images.kreatecube.com/usefull/vendor/39948/Gallery/17910.jpg",
    title: "Modern Bedroom",
    description: `A bedroom with clean lines and neutral colors for a calming vibe.A modern bedroom emphasizes clean lines, a neutral color palette, and functional design. It incorporates minimalist principles, natural light, and materials like light wood, linen, and cotton. Elements like statement walls, multi-functional furniture, and biophilic design are also trending. `
  },
  {
    url: "https://www.oberoihotels.com/-/media/oberoi-hotels/website-images/the-oberoi-new-delhi/room-and-suites/room-and-suite-gallery-1448x814/luxury-suites/tond-luxury-suite-living-area-1448x814.jpg",
    title: "Luxury Suite",
    description: `A premium suite with a panoramic view and chic interiors.A luxury suite in a hotel typically offers more space and upscale amenities compared to standard rooms. These suites often include a separate living area, a larger bathroom, and may even feature a kitchenette or dining space.`
  },
  {
    url: "https://sp-ao.shortpixel.ai/client/to_auto,q_lossless,ret_img,w_850,h_550/https://www.orientbell.com/blog/wp-content/uploads/2024/10/850x550-Pix-1-3.jpg",
    title: "Stylish Terrace",
    description: `An open terrace with stylish furniture and mood lighting.A stylish terrace can be achieved by incorporating elements that combine comfort, aesthetics, and functionality. This can include comfortable seating, stylish furniture, lush greenery, effective lighting, and unique focal points. Modern designs often prioritize clean lines, minimalist decor, and a focus on practicality. 
`
  },
  {
    url: "https://images.pexels.com/photos/279646/pexels-photo-279646.jpeg",
    title: "Home Library",
    description: `A cozy library corner with warm lighting and wooden shelves.A home library can contain a variety of content beyond just books. It can include books (fiction, non-fiction, etc.), periodicals, newspapers, manuscripts, films, maps, prints, documents, and even various media formats like CDs, DVDs, and audiobooks. Personal touches like artwork, decorative items, and comfortable seating can also be included to create a cozy and inviting space. `
  },
  {
    url: "https://archello.s3.eu-central-1.amazonaws.com/images/2022/05/26/modenese-luxury-interiors-classic-sitting-room-design-housing-archello.1653586897.0511.jpg",
    title: "Classic Living Room",
    description: `A traditional living room with timeless furniture and decor.a traditional living room might include a neutral color scheme; a sofa with matching end tables and table lamps; and a classic fireplace with a framed landscape painting or an antique gilded mirror over the mantel.`
  },
  
  {
    url: "https://images.pexels.com/photos/534214/pexels-photo-534214.jpeg",
    title: "Nature View Balcony",
    description: `A balcony with a stunning natural view and cozy seating.A Nature View Balcony typically refers to an outdoor space, often an extension of a building, that offers views of natural scenery. This can include anything from lush greenery and mountains to oceans or forests. `
  },
  {
    url: "https://images.pexels.com/photos/1571463/pexels-photo-1571463.jpeg",
    title: "Art Deco Lounge",
    description: `A lounge with bold colors and art deco furniture.An Art Deco lounge, inspired by the 1920s and 30s design movement, typically features a blend of geometric patterns, luxurious materials, and a sense of glamour. Key elements include symmetrical designs, rich colors like gold, silver, and deep 
    jewel tones, and the use of materials such as chrome, glass, and lacquered wood`
  }
];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("favorites")) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("favorites", JSON.stringify(favorites));
    } catch {}
  }, [favorites]);

  const addToFavorites = (image) => {
    if (favorites.some((f) => f.url === image.url)) {
      alert("This image is already in your favorites.");
      return;
    }
    setFavorites((prev) => [...prev, image]);
    alert(`${image.title} added to Favorites!`);
  };

  const isFavorited = (image) => favorites.some((f) => f.url === image.url);

  return (
    <section className="gallery-section">
      <div className="gallery-header">
        <h2 className="gallery-title">✨ Our Interior Design Gallery</h2>
        <p className="gallery-subtitle">
          Explore our handpicked collection of elegant and modern designs.
        </p>
      </div>

      <div className="gallery-grid">
        {images.map((image, idx) => (
          <div key={idx} className="gallery-item">
            <img
              src={image.url}
              alt={image.title}
              onError={(e) => {
                e.target.style.opacity = 0.6;
                e.target.alt = "Image not available";
              }}
            />
            <div className="gallery-buttons">
              <button
                className="fav-btn"
                onClick={() => addToFavorites(image)}
                disabled={isFavorited(image)}
              >
                {isFavorited(image) ? "✓ Added" : "❤️ Add to Favorites"}
              </button>
              <button
                className="details-btn"
                onClick={() => setSelectedImage(image)}
              >
                ℹ More Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {selectedImage && (
        <div className="modal-overlay" onClick={() => setSelectedImage(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h3>{selectedImage.title}</h3>
            <img src={selectedImage.url} alt={selectedImage.title} />
            <p>{selectedImage.description}</p>
            <button onClick={() => setSelectedImage(null)}>Close</button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;
