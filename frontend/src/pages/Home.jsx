import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from "react-toastify";

const BASE_URL = import.meta.env.VITE_BASE_URL;

const products = [
  {
    id: 1,
    image: "https://laptopvoyager.com/wp-content/uploads/2025/08/laptop-charging-guide.webp",
    name: "Laptop Charging Guide",
    rating: { stars: 4.9, count: 250 },
    priceCents: 6200000,
    category: "Electronics",
    description: "Laptop charging with USB-C cable on a workspace desk."
  },

  {
    id: 2,
    image: "https://melaleucaawards.com/wp-content/uploads/2023/08/melaleuca-products.png",
    name: "Melaleuca Products Collection",
    rating: { stars: 3.9, count: 75 },
    priceCents: 80000,
    category: " Health & Wellness",
    description: "Collection of Melaleuca wellness, household, and personal care products."
  },

  {
    id: 3,
    image: "https://www.bellobello.my/wp-content/uploads/2022/08/boldlipessentials-2.jpg",
    name: " Bold Lip Essentials Set",
    rating: { stars: 4.8, count: 82 },
    priceCents: 125000,
    category: " Beauty & Personal Care",
    description: "Lip makeup essentials set for creating bold and vibrant lip looks."
  },

  {
    id: 4,
    image: "https://png.pngtree.com/png-clipart/20241024/original/pngtree-geset-of-luxury-beauty-cosmetic-makeup-bdifferent-png-image_16480004.png",
    name: " Luxury Beauty Cosmetics Collection",
    rating: { stars: 4.2, count: 260 },
    priceCents: 185000,
    category: "Beauty & Personal Care",
    description: "Premium collection of luxury makeup and beauty products."
  },

  {
    id: 5,
    image: "https://img.freepik.com/premium-photo/modern-beautiful-chair-set-with-different-poses-color-isolated_832510-6614.jpg",
    name: "Modern Chair Set Collection",
    rating: { stars: 4.6, count: 80},
    priceCents: 3800000,
    category: " Furniture",
    description: "Modern chair set showcasing contemporary furniture design."
  },

  {
    id: 6,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYV4WUqcTeUaKMdEHuwPh81xnx1ZhopVCh2A&s",
    name: "iphone",
    rating: { stars: 5, count: 180 },
    priceCents: 11000000,
    category: "Photography & Videography",
    description: "An online e-commerce platform for browsing and purchasing iPhones easily and securely."
  },

  {
    id: 7,
    image: "https://m.media-amazon.com/images/I/41xJambIv2L._SX522_.jpg",
    name: "Doll Toy",
    rating: { stars: 5, count: 95 },
    priceCents: 120000,
    category: "Toys & Games",
    description: "Children’s doll toy for imaginative play and gifting."
  },

  {
    id: 8,
    image: "https://www.lapcare.com/cdn/shop/files/1_6122ca29-5373-4c4f-97c2-0728ea368fc1.webp?v=1757326029&width=700",
    name: "Wireless Headphones",
    rating: { stars: 4.6, count: 190 },
    priceCents: 620000,
    category: "Electronics",
    description: "Wireless over-ear headphones in a clean flat lay product photo"
  },

  {
    id: 9,
    image: "https://ponds.in/cdn/shop/articles/5_Must-Have_Products_for_Winter_Skin_Care.png?v=1738835375",
    name: "Winter Skin Care Must-Haves Guide",
    rating: { stars: 4.5, count: 65 },
    priceCents: 50000,
    category: " Beauty & Personal Care",
    description: "Winter skincare routine guide covering essential products for healthy, hydrated skin."
  },

  {
    id: 10,
    image: "https://tiimg.tistatic.com/fp/1/008/220/short-sleeve-printed-stylish-fancy-round-neck-cotton-t-shirt-for-girls-363.jpg",
    name: "Stylish Printed Round Neck Cotton T-Shirt for Girls",
    rating: { stars: 4.9, count: 500 },
    priceCents: 50000,
    category: "Women's Clothing → T-Shirts → Casual Wear",
    description: "Comfortable printed cotton round-neck T-shirt for girls with a trendy casual style."
  },

  {
    id: 11,
    image: "https://images.meesho.com/images/products/592286659/g2ca9_512.jpg",
    name: "Printed Georgette Lace Arco Saree with Blouse",
    rating: { stars: 4.7, count: 320 },
    priceCents: 12000,
    category: "Women's Ethnic Wear → Sarees",
    description: "Elegant printed georgette saree with lace border and matching blouse, perfect for party wear."
  },

  {
    id: 12,
    image: "https://www.oyegifts.com/cdn/shop/files/naming-personalised-rose-bouquet.jpg?v=1773750902",
    name: "Red Roses Bouquet",
    rating: { stars: 5, count: 420 },
    priceCents: 120000,
    category: "Flower Bouquet / Gifts & Flowers",
    description: "Elegant bouquet of 12 fresh red roses with green fillers and premium wrapping, ideal for expressing love and care."
  },

  {
    id: 13,
    image: "https://5.imimg.com/data5/SELLER/Default/2023/11/357686482/PP/KN/BW/86953051/new-party-wear-designer-lehenga-choli-500x500.jpeg",
    name: "Designer Party Wear Lehenga Choli",
    rating: { stars: 4.8, count: 200 },
    priceCents: 500000,
    category: "Women's Fashion → Ethnic Wear → Lehenga Choli",
    description: "Elegant designer lehenga choli with intricate detailing, perfect for weddings, parties, and festive celebrations."
  },

  {
    id: 14,
    image: "https://uniquefans.in/wp-content/uploads/2023/02/petal-rose-gold-with-copper-ornament-finish-1.jpg",
    name: "Petal Rose Gold Ceiling Fan",
    rating: { stars: 4.9, count: 310 },
    priceCents: 850000,
    category: "Home Appliances → Ceiling Fans",
    description: "Stylish rose gold ceiling fan with a decorative petal design, offering efficient cooling and elegant home décor."
  },

  {
    id: 15,
    image: "https://d1pdzcnm6xgxlz.cloudfront.net/bottoms/8905875609889-18.JPG",
    name: "Men's Casual Denim Jeans",
    rating: { stars:3.9, count: 420 },
    priceCents: 140000,
    category: "Men's Fashion → Clothing → Jeans",
    description: "Classic men's denim jeans with a comfortable fit and durable fabric for everyday casual wear."
  },

  {
    id: 16,
    image: "https://cdn.shopify.com/s/files/1/0057/8938/4802/files/AD_311_Pro.jpg?v=1716880848&width=400",
    name: "boAt Airdopes 311 Pro",
    rating: { stars: 4.3, count: 85 },
    priceCents: 280000,
    category: "Electronics → Audio Accessories → True Wireless Earbuds",
    description: "Wireless Bluetooth earbuds with powerful sound, long battery life, and a comfortable fit for everyday use."
  },

  {
    id: 17,
    image: "https://kolzsticks.github.io/Free-Ecommerce-Products-Api/main/images/products/bluetooth-speaker.jpg",
    name: "Portable Bluetooth Speaker",
    rating: { stars: 4.7, count: 180 },
    priceCents: 350000,
    category: "Electronics",
    description: "Portable speaker with deep bass and clear sound quality."
  },

  {
    id: 18,
    image: "https://img.freepik.com/premium-photo/jewellery-mockup-with-white-background_1077802-351124.jpg",
    name: "Elegant Gold Necklace Set",
    rating: { stars: 4.8, count: 225 },
    priceCents: 98000,
    category: "Jewelry & Accessories → Necklaces",
    description: "Elegant gold necklace set with a refined design, perfect for special occasions and festive wear."
  },

  {
    id: 19,
    image: "https://i.pinimg.com/474x/bd/b3/54/bdb3543a1e1dba8ceb79c492b18d8e84.jpg",
    name: "Luxury Analog Wrist Watch",
    rating: { stars: 5, count: 95},
    priceCents: 16000,
    category: "Fashion Accessories → Watches",
    description: "Elegant analog wrist watch with a premium design and accurate timekeeping for everyday style."
  },

  {
    id: 20,
    image: "https://static.vecteezy.com/system/resources/thumbnails/027/941/507/small/interior-of-laundry-room-with-contemporary-washing-machine-design-space-included-free-photo.jpg",
    name: "Front Load Washing Machine",
    rating: { stars: 4.6, count: 70},
    priceCents: 600000,
    category: "Home Appliances → Washing Machines",
    description: "Efficient front-load washing machine with advanced wash programs and a modern, space-saving design."
  },

  {
    id: 21,
    image: "https://m.media-amazon.com/images/I/7132pwSlspL._AC_UF350,350_QL80_.jpg",
    name: "Refrigerator",
    rating: { stars: 4.5, count: 150 },
    priceCents: 1000000,
    category: "Home Appliances → Refrigerators",
    description: "Energy-efficient double-door refrigerator with spacious storage and advanced cooling technology for everyday use."
  },

  {
    id: 22,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ0lScKOutfZJWmleoiLV7By5xiC3KZnPRZvQ&s",
    name: "Stethoscope",
    rating: { stars: 4.8, count: 95 },
    priceCents: 69000,
    category: "Medical Equipment → Diagnostic Instruments",
    description: "Professional stethoscope for accurate monitoring of heart, lung, and other body sounds."
  },

  {
    id: 23,
    image: "https://rukmini1.flixcart.com/image/1500/1500/xif0q/outdoor-lamp/o/e/5/7-2-4-led-6-watt-drum-light-cylinder-light-spot-wall-ceiling-original-imahhfmw3xzyxq8v.jpeg?q=70",
    name: "LED Outdoor Wall Cylinder Light",
    rating: { stars: 4.7, count: 210 },
    priceCents: 250000,
    category: "Home & Garden → Lighting → Outdoor Wall Lights",
    description: "Modern LED cylinder wall light for stylish, energy-efficient outdoor illumination."
  },

  {
    id: 24,
    image: "https://img.freepik.com/premium-photo/flat-screen-tv-with-mountain-landscape-it_1101522-344.jpg?semt=ais_hybrid&w=740&q=80",
    name: "Smart LED Television",
    rating: { stars: 4.6, count: 130 },
    priceCents: 1300000,
    category: "Electronics → Televisions → Smart TVs",
    description: "Smart LED TV with stunning picture quality, internet connectivity, and immersive entertainment features."
  },

  {
    id: 25,
    image: "https://img.magnific.com/free-photo/3d-rendering-beautiful-luxury-bedroom-suite-hotel-with-working-table_105762-2154.jpg?semt=ais_hybrid&w=740&q=80",
    name: "Luxury Bedroom Furniture Set",
    rating: { stars: 4.4, count: 90 },
    priceCents: 570000,
    category: "Home & Furniture → Bedroom Furniture",
    description: "Elegant luxury bedroom furniture set designed for comfort, style, and modern living."
  },

  {
    id: 26,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRlTCDSLocXuZc11XGIL1K5ddB104bcvgR7hQ&s",
    name: "Bangles",
    rating: { stars: 4.3, count: 85 },
    priceCents: 48000,
    category: "Jewelry & Accessories → Bangles & Bracelets",
    description: "Elegant gold-plated bangles with a traditional design, perfect for festive and special occasions."
  },

  {
    id: 27,
    image: "https://www.campusshoes.com/cdn/shop/files/LEVEL_LEVEL_WHT-L.GRY_07_831c7a2c-ff1b-4011-9268-b11f984219c6.webp?v=1757580207",
    name: "Casual Sports Shoes",
    rating: { stars: 4.6, count: 105 },
    priceCents: 85000,
    category: "Footwear → Shoes",
    description:"Lightweight and comfortable sports shoes with a stylish design for daily wear and active lifestyles."
  },

  {
    id: 28,
    image: "https://rukminim3.flixcart.com/image/824/972/xif0q/shopsy-backpack/p/w/q/-enriched-2-original-imahfzh6fdkt9w7x.jpeg?q=60&crop=false",
    name: "Stylish College Bag",
    rating: { stars: 4.5, count: 200 },
    priceCents: 26000,
    category: "Bags & Luggage → Bag",
    description: "Spacious and stylish college backpack with multiple compartments for everyday convenience."
  },

  {
    id: 29,
    image: "https://5.imimg.com/data5/ECOM/Default/2022/7/CJ/RI/IM/76470558/img-3144-500x500.jpg",
    name: "Soft Teddy Bears",
    rating: { stars: 4.9, count: 150 },
    priceCents: 65000,
    category: "Toys & Games → Soft Toys",
    description: "Soft and adorable teddy bear made from plush fabric, perfect for gifting and cuddling."
  },

  {
    id: 30,
    image: "https://media.istockphoto.com/id/453186515/vector/computer-case-with-monitor-keyboard-and-mouse.jpg?s=612x612&w=0&k=20&c=YjfM_PKYCKt5Ay4L4FqrC2fqh02w3zPUk3O3vpxog20=",
    name: "Desktop Computer Set",
    rating: { stars: 4.2, count: 70 },
    priceCents: 1300000,
    category: "Electronics → Computers & Accessories → Desktop Computers",
    description: "Complete desktop computer set with monitor, keyboard, and mouse for work, study, and entertainment."
  }
]

const Home = () => {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCart = async () => {
      const token = localStorage.getItem("token");
      if (!token) return; 
      try {
        const response = await axios.get(`${BASE_URL}/cart`, {
          headers: { Authorization: token }
        });
        if (response.data && response.data.items) {
          setCart(response.data.items);
        }
      } catch (e) {
        console.error("Error fetching cart from DB:", e);
      }
    };
    fetchCart();
  }, []);

  const addToCart = async (product) => {
    const token = localStorage.getItem("token");
    if (!token) {
      toast.warning("Please login to add items to cart.");

      navigate("/");
      return;
    }
    try {
      const response = await axios.post(`${BASE_URL}/cart/add`, {
        productId: product.id,
        name: product.name,
        priceCents: product.priceCents,
        category: product.category,
        image: product.image,
        description: product.description
      }, {
        headers: { Authorization: token }
      });
      
      if (response.data && response.data.items) {
        setCart(response.data.items);
        toast.success(`${product.name} added to cart`);
      }
    } catch (e) {
      console.error("Error adding to cart DB:", e);
     toast.error("Failed to add item to cart. Please try again.");
    }
  };

  const getCartTotalCount = () => {
    return cart.reduce((acc, item) => acc + item.quantity, 0);
  };

  return (
    <div>
    <main className="home-page">
      <header className="home-navbar">
        <div className="store-brand">Trends</div>

        <div className="navbar-search">
          <input type="search" placeholder="Search products..." />
          <button type="button">Search</button>
        </div>

        <div className="navbar-actions">
          <button 
            type="button" 
            className="nav-link logout-btn"
            onClick={() => navigate("/logout")}
            style={{ cursor: "pointer", border: "none", background: "transparent" }}
          >
            Logout
          </button>
          <div 
            className="cart-badge"
            onClick={() => navigate("/cart")}
            style={{ cursor: "pointer" }}
          >
            🛒<span>{getCartTotalCount()}</span>
          </div>
        </div>
      </header>

      <section className="home-hero">
        
      </section>


    <section className="product-section">
    <div className="section-header">
        <h2>Products</h2>

        <button type="button" id='products' className="view-all-button">
        View products
        </button>
    </div>

    <div id='products' className="product-grid">

        {products.map((product) => (

        <article key={product.id} className="product-card">

            <div className="product-media">

            <div className="product-image">
                <img
                src={product.image}
                alt={product.name}
                />
            </div>

            <div className="product-badge">
                ⭐ {product.rating.stars}
            </div>

            </div>

            <div className="product-content">

            <h3>{product.name}</h3>

            <p>{product.description}</p>

            <div className="product-footer">

                <span className="product-price">
                ₹{product.priceCents / 100}
                </span>

                <button
                type="button"
                className="add-button"
                onClick={() => addToCart(product)}
                >
                Add to cart
                </button>

            </div>

            </div>

        </article>

        ))}

    </div>
    </section>
    


    </main>
    <footer>
        <div>
          <p>ABOUT</p>
        <ul>
            <li><a href="#">Contact US</a></li>
            <li><a href="#">About US</a></li>
            <li><a href="#">Trends Stories</a></li>
            <li><a href="#">Contact US</a></li>
            <li><a href="#">Corporate information</a></li>
        </ul>
        </div>

        <div>
          <p>OTHER COMPANIES</p>
          <ul>
              <li><a href="#">Flipkart</a></li>
              <li><a href="#">Amazon</a></li>
              <li><a href="#">Shopsy</a></li>
          </ul>
        </div>

       <div>
         <p>Help</p>
        <ul>
            <li><a href="#">Payment</a></li>
            <li><a href="#">Returns</a></li>
            <li><a href="#">Shipping</a></li>
           
        </ul>
       </div>

       
       <div>
         <p>CONTACT HELP</p>
        <ul>
            <li><a href="#">aishwaryachinagundi5@gmail.com</a></li>
              <li><a href="#">sanjanahipparagi800@gmail.com</a></li>
            <li><a href="#">8792049378</a></li>
            <li><a href="#">6366126819</a></li>
        </ul>
       </div>
       <div>
        <div className="images">
          <img src="https://www.svgrepo.com/show/75820/linkedin.svg" alt="linkedIn" />
          <img src="https://www.svgrepo.com/show/13639/instagram.svg" alt="instagram" />
          <img src="https://www.svgrepo.com/show/13677/twitter.svg" alt="twitter" />
          <img src="https://www.svgrepo.com/show/13671/youtube.svg" alt="youtube" />
        </div>
       </div>
    </footer>
    </div>
  );
};

export default Home;