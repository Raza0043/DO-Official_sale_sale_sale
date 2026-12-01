import './style.css'

const WHATSAPP_NUMBER = '923001234567' // Replace with your WhatsApp number

const categories = [
  { title: 'Fashion Finds', icon: '✦', items: [
    ['Classic Linen Shirt', 'Rs. 2,499', 'Rs. 1,799', '30%', 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=700&q=80'],
    ['Summer Midi Dress', 'Rs. 3,899', 'Rs. 2,799', '28%', 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=700&q=80'],
    ['Streetwear Hoodie', 'Rs. 4,299', 'Rs. 3,299', '23%', 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=700&q=80'],
    ['Premium Denim', 'Rs. 3,499', 'Rs. 2,499', '29%', 'https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=700&q=80'],
    ['Everyday Sneakers', 'Rs. 5,299', 'Rs. 3,999', '25%', 'https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=700&q=80']
  ]},
  { title: 'Beauty & Glow', icon: '♡', items: [
    ['Glow Face Serum', 'Rs. 1,899', 'Rs. 1,299', '32%', 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=700&q=80'],
    ['Nude Lip Set', 'Rs. 1,499', 'Rs. 999', '33%', 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=700&q=80'],
    ['Silk Skin Cream', 'Rs. 2,299', 'Rs. 1,699', '26%', 'https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=700&q=80'],
    ['Luxury Perfume', 'Rs. 5,499', 'Rs. 4,099', '25%', 'https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&w=700&q=80'],
    ['Rose Gold Makeup Kit', 'Rs. 3,799', 'Rs. 2,699', '29%', 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=700&q=80']
  ]},
  { title: 'Tech Essentials', icon: '⚡', items: [
    ['Wireless Earbuds', 'Rs. 6,499', 'Rs. 4,799', '26%', 'https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?auto=format&fit=crop&w=700&q=80'],
    ['Smart Watch', 'Rs. 8,999', 'Rs. 6,799', '24%', 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80'],
    ['Pocket Speaker', 'Rs. 3,999', 'Rs. 2,899', '28%', 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=80'],
    ['Fast Charger', 'Rs. 2,499', 'Rs. 1,499', '40%', 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=700&q=80'],
    ['Phone Stand', 'Rs. 1,299', 'Rs. 799', '38%', 'https://images.unsplash.com/photo-1585790050230-5dd28404ccb9?auto=format&fit=crop&w=700&q=80']
  ]},
  { title: 'Home & Living', icon: '⌂', items: [
    ['Velvet Cushion', 'Rs. 1,799', 'Rs. 1,199', '33%', 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e6?auto=format&fit=crop&w=700&q=80'],
    ['Aroma Diffuser', 'Rs. 3,499', 'Rs. 2,499', '29%', 'https://images.unsplash.com/photo-1602928321679-560bb453f046?auto=format&fit=crop&w=700&q=80'],
    ['Table Lamp', 'Rs. 4,299', 'Rs. 3,099', '28%', 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=700&q=80'],
    ['Soft Throw Blanket', 'Rs. 2,799', 'Rs. 1,999', '29%', 'https://images.unsplash.com/photo-1583845112203-29329902332e?auto=format&fit=crop&w=700&q=80'],
    ['Ceramic Vase', 'Rs. 2,299', 'Rs. 1,599', '30%', 'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&w=700&q=80']
  ]},
  { title: 'Jewellery Box', icon: '◇', items: [
    ['Gold Drop Earrings', 'Rs. 2,999', 'Rs. 1,999', '33%', 'https://images.unsplash.com/photo-1535633302704-7d8b9c6b1c57?auto=format&fit=crop&w=700&q=80'],
    ['Pearl Bracelet', 'Rs. 2,499', 'Rs. 1,799', '28%', 'https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=700&q=80'],
    ['Layered Necklace', 'Rs. 3,299', 'Rs. 2,299', '30%', 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=700&q=80'],
    ['Statement Ring', 'Rs. 1,799', 'Rs. 1,299', '28%', 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=700&q=80'],
    ['Crystal Anklet', 'Rs. 1,499', 'Rs. 999', '33%', 'https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=700&q=80']
  ]},
  { title: 'Sports & Fitness', icon: '◎', items: [
    ['Yoga Mat', 'Rs. 3,499', 'Rs. 2,499', '29%', 'https://images.unsplash.com/photo-1599447292180-45fd84092ef4?auto=format&fit=crop&w=700&q=80'],
    ['Gym Bottle', 'Rs. 1,299', 'Rs. 899', '31%', 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=700&q=80'],
    ['Resistance Bands', 'Rs. 2,099', 'Rs. 1,399', '33%', 'https://images.unsplash.com/photo-1598289431512-b97b0917affc?auto=format&fit=crop&w=700&q=80'],
    ['Dumbbell Set', 'Rs. 7,499', 'Rs. 5,999', '20%', 'https://images.unsplash.com/photo-1586401100295-7a8096fd231a?auto=format&fit=crop&w=700&q=80'],
    ['Running Shorts', 'Rs. 2,299', 'Rs. 1,599', '30%', 'https://images.unsplash.com/photo-1566241142559-40e1dab266c6?auto=format&fit=crop&w=700&q=80']
  ]},
  { title: 'Bags & Accessories', icon: '▱', items: [
    ['Tote Bag', 'Rs. 3,499', 'Rs. 2,499', '29%', 'https://images.unsplash.com/photo-1594223274512-ad4803739b7c?auto=format&fit=crop&w=700&q=80'],
    ['Mini Crossbody', 'Rs. 2,799', 'Rs. 1,999', '29%', 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=80'],
    ['Travel Backpack', 'Rs. 5,499', 'Rs. 4,099', '25%', 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=80'],
    ['Leather Wallet', 'Rs. 2,299', 'Rs. 1,599', '30%', 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=700&q=80'],
    ['Classic Sunglasses', 'Rs. 2,699', 'Rs. 1,899', '30%', 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=700&q=80']
  ]},
  { title: 'Kitchen & Dining', icon: '♨', items: [
    ['Smart Kettle', 'Rs. 4,499', 'Rs. 3,299', '27%', 'https://images.unsplash.com/photo-1594213114663-d94db9badead?auto=format&fit=crop&w=700&q=80'],
    ['Coffee Mug Set', 'Rs. 2,199', 'Rs. 1,499', '32%', 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=700&q=80'],
    ['Dinnerware Set', 'Rs. 6,499', 'Rs. 4,799', '26%', 'https://images.unsplash.com/photo-1603199506016-b9a33bdb3b9a?auto=format&fit=crop&w=700&q=80'],
    ['Glass Storage Jars', 'Rs. 2,899', 'Rs. 1,999', '31%', 'https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?auto=format&fit=crop&w=700&q=80'],
    ['Wooden Chopping Board', 'Rs. 1,899', 'Rs. 1,299', '32%', 'https://images.unsplash.com/photo-1590794056226-79ef3a8147e1?auto=format&fit=crop&w=700&q=80']
  ]},
  { title: 'Kids & Toys', icon: '☻', items: [
    ['Soft Teddy Bear', 'Rs. 2,499', 'Rs. 1,699', '32%', 'https://images.unsplash.com/photo-1559454403-b8fb88521f57?auto=format&fit=crop&w=700&q=80'],
    ['Wooden Puzzle', 'Rs. 1,799', 'Rs. 1,299', '28%', 'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=700&q=80'],
    ['Kids Backpack', 'Rs. 3,299', 'Rs. 2,399', '27%', 'https://images.unsplash.com/photo-1577613000179-e3fa1b3d9d0a?auto=format&fit=crop&w=700&q=80'],
    ['Building Blocks', 'Rs. 2,899', 'Rs. 1,999', '31%', 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=700&q=80'],
    ['Remote Car', 'Rs. 4,499', 'Rs. 3,499', '22%', 'https://images.unsplash.com/photo-1594734415578-00fc954fb1b9?auto=format&fit=crop&w=700&q=80']
  ]},
  { title: 'Daily Essentials', icon: '●', items: [
    ['Reusable Bottle', 'Rs. 1,499', 'Rs. 999', '33%', 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=700&q=80'],
    ['Canvas Tote', 'Rs. 1,299', 'Rs. 899', '31%', 'https://images.unsplash.com/photo-1597633543939-2c1d3e1e4f6f?auto=format&fit=crop&w=700&q=80'],
    ['Compact Umbrella', 'Rs. 1,899', 'Rs. 1,299', '32%', 'https://images.unsplash.com/photo-1515150144380-bca9f1650ed9?auto=format&fit=crop&w=700&q=80'],
    ['Desk Organizer', 'Rs. 2,499', 'Rs. 1,699', '32%', 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=700&q=80'],
    ['Travel Pouch', 'Rs. 1,699', 'Rs. 1,199', '29%', 'https://images.unsplash.com/photo-1559563458-527698bf5295?auto=format&fit=crop&w=700&q=80']
  ]}
]

const productCard = ([name, oldPrice, price, discount, image]) => `
  <article class="product-card">
    <div class="product-media">
      <span class="discount">-${discount}</span>
      <img src="${image}" alt="${name}" loading="lazy">
    </div>
    <div class="product-info">
      <h3>${name}</h3>
      <div class="price-row"><span class="old-price">${oldPrice}</span><strong>${price}</strong></div>
      <button class="order-btn" type="button" data-product="${name}" data-price="${price}">
        <span>Buy on WhatsApp</span><span aria-hidden="true">↗</span>
      </button>
    </div>
  </article>`

document.querySelector('#app').innerHTML = `
  <div class="ambient" aria-hidden="true"><span></span><span></span><span></span></div>
  <header class="header">
    <a class="brand" href="#home" aria-label="Velora home"><span class="brand-mark">V</span><span>VELORA</span></a>
    <nav class="desktop-nav" aria-label="Main navigation">
      <a class="active" href="#home">Home</a><a href="#shop">Shop</a><a href="#about">About</a><a href="#contact">Contact</a>
    </nav>
    <a class="cart" href="https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Velora!%20I%20want%20to%20place%20an%20order." target="_blank" rel="noopener" aria-label="Open WhatsApp cart">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6L20.5 9H6.2M10 20h.01M17 20h.01"/></svg>
      <span id="cartCount">0</span>
    </a>
  </header>

  <main>
    <section class="hero-section" id="home">
      <div class="hero-copy">
        <span class="eyebrow">NEW SEASON • 2026</span>
        <h1>Little joys,<br><em>beautifully found.</em></h1>
        <p>Discover everyday favorites, handpicked for a more colorful life.</p>
        <a class="hero-button" href="#shop">Shop the collection <span>→</span></a>
      </div>
      <div class="hero-art">
        <div class="hero-circle"></div>
        <img src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85" alt="Curated fashion collection">
        <div class="hero-badge"><strong>40%</strong><span>OFF<br>selected</span></div>
      </div>
    </section>

    <section class="trust-strip" aria-label="Store benefits">
      <div><b>↯</b><span><strong>Fast delivery</strong><small>Across Pakistan</small></span></div>
      <div><b>◇</b><span><strong>Easy returns</strong><small>7-day guarantee</small></span></div>
      <div><b>✓</b><span><strong>Secure payment</strong><small>Shop with confidence</small></span></div>
    </section>

    <section class="shop" id="shop">
      ${categories.map((category, index) => `
        <section class="category-section">
          <div class="section-heading">
            <div><span class="category-icon">${category.icon}</span><h2>${category.title}</h2></div>
            <div class="carousel-controls"><button type="button" data-scroll="prev" data-index="${index}" aria-label="Previous ${category.title} items">←</button><button type="button" data-scroll="next" data-index="${index}" aria-label="Next ${category.title} items">→</button></div>
          </div>
          <div class="carousel" id="carousel-${index}">${category.items.map(productCard).join('')}</div>
        </section>`).join('')}
    </section>

    <section class="about-section" id="about">
      <span class="eyebrow">OUR STORY</span><h2>Thoughtful finds for everyday moments.</h2>
      <p>Velora brings trending, practical and joyful products together in one delightful shopping experience.</p>
    </section>
  </main>

  <footer id="contact">
    <div class="footer-brand"><div class="brand"><span class="brand-mark">V</span><span>VELORA</span></div><p>Make every day feel special.</p></div>
    <div class="footer-links"><a href="#home">Home</a><a href="#shop">Shop</a><a href="#about">About</a></div>
    <a class="whatsapp-footer" href="https://wa.me/${WHATSAPP_NUMBER}?text=Hello%20Velora!" target="_blank" rel="noopener">Chat with us <span>↗</span></a>
  </footer>

  <nav class="mobile-nav" aria-label="Mobile navigation">
    <a class="active" href="#home"><span>⌂</span>Home</a><a href="#shop"><span>◇</span>Shop</a><a href="#about"><span>♡</span>About</a><a href="#contact"><span>◎</span>Contact</a>
  </nav>`

let cartCount = 0

document.addEventListener('click', (event) => {
  const orderButton = event.target.closest('.order-btn')
  if (orderButton) {
    cartCount += 1
    document.querySelector('#cartCount').textContent = cartCount
    const name = orderButton.dataset.product
    const price = orderButton.dataset.price
    const message = encodeURIComponent(`Hello Velora! I would like to order ${name} (${price}). Please share availability and delivery details.`)
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank', 'noopener,noreferrer')
  }

  const control = event.target.closest('[data-scroll]')
  if (control) {
    const carousel = document.querySelector(`#carousel-${control.dataset.index}`)
    const direction = control.dataset.scroll === 'next' ? 1 : -1
    carousel.scrollBy({ left: direction * (carousel.clientWidth * 0.72), behavior: 'smooth' })
  }

  const navLink = event.target.closest('.mobile-nav a')
  if (navLink) {
    document.querySelectorAll('.mobile-nav a').forEach(link => link.classList.remove('active'))
    navLink.classList.add('active')
  }
})
