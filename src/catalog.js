import './style.css'

const WHATSAPP_NUMBER = '923101300510'

const products = [
  {
    id: 1,
    name: 'Customized First Year Frame',
    shortName: 'First Year Frame',
    originalPrice: 'PKR 1,800',
    sellingPrice: 'PKR 1,400',
    saving: 'Save PKR 400',
    icon: '🎓',
    description: 'Make your first year memories unforgettable! Fully customized with your pictures and style.',
    features: ['Fully customized design', 'Choose your own pictures and style', 'Personalized according to your choice', 'Size: 10 × 12 inches'],
    images: ['/pictures/1/a.jpeg','/pictures/1/b.jpeg','/pictures/1/c.jpeg','/pictures/1/d.jfif']
  },
  {
    id: 2,
    name: 'Personalized Eyes Locket',
    shortName: 'Eyes Locket',
    originalPrice: 'PKR 1,200',
    sellingPrice: 'PKR 750',
    saving: 'Save PKR 450',
    icon: '👀',
    description: 'Keep your special memories close to your heart with a unique customized eyes photo design.',
    features: ['Customized eyes photo design', 'Beautiful and unique look', 'Comes with an elegant gift box', 'Perfect for gifting someone special'],
    images: ['/pictures/2/e.jpeg','/pictures/2/f.jpeg','/pictures/2/g.jpeg','/pictures/2/h.jpg']
  },
  {
    id: 3,
    name: 'Premium Customized Name Shawls',
    shortName: 'Name Shawls',
    originalPrice: 'PKR 2,900',
    sellingPrice: 'PKR 2,400',
    saving: 'Save PKR 500',
    icon: '✨',
    description: 'Add a personal touch to your style with beautifully embroidered name shawls.',
    features: ['Premium quality fabric', 'Beautiful traditional border', 'Customized name embroidery', 'Multiple elegant colours', 'Perfect for gifting and personal use'],
    images: ['/pictures/3/i.jpg','/pictures/3/j.jpeg','/pictures/3/k.jpeg','/pictures/3/l.jpeg']
  },
  {
    id: 4,
    name: "Personalized Men's Wallet & Keychain Gift Set",
    shortName: 'Wallet & Keychain Set',
    originalPrice: 'PKR 1,600',
    sellingPrice: 'PKR 1,200',
    saving: 'Save PKR 400',
    icon: '🎁',
    description: 'Make every gift memorable with a stylish personalized wallet and matching keychain.',
    features: ['Premium stylish wallet', 'Personalized name printing', 'Matching customized keychain', 'Elegant gift box packaging', 'Multiple colours available'],
    images: ['/pictures/4/m.jpeg','/pictures/4/n.jpeg','/pictures/4/o.jpeg','/pictures/4/p.png']
  },
  {
    id: 5,
    name: 'Customized Photo & Personalized Mugs',
    shortName: 'Personalized Mugs',
    originalPrice: 'PKR 1,400',
    sellingPrice: 'PKR 900',
    saving: 'Save PKR 500',
    icon: '☕',
    description: 'Turn your favourite memories into something you can enjoy every day.',
    features: ['Personalized birthday mugs', 'Birthday calendar mugs', 'Couple photo mugs', 'Customized name mugs', 'Anniversary & special date mugs', 'Memory photo mugs'],
    images: ['/pictures/5/q.jpeg','/pictures/5/r.jpeg','/pictures/5/t.jpeg','/pictures/5/U.jpg']
  },
  {
    id: 6,
    name: 'Personalized Name Necklaces',
    shortName: 'Name Necklaces',
    originalPrice: 'PKR 1,200',
    sellingPrice: 'PKR 1,000',
    saving: 'Save PKR 200',
    icon: '✨',
    description: 'Wear your name or someone special’s name with our beautiful customized necklaces.',
    features: ['Custom name necklaces', 'Arabic name necklaces', 'English name necklaces', 'Personalized date necklaces', 'Gold & silver finish options'],
    images: ['/pictures/6/v.jpeg','/pictures/6/w.jpeg','/pictures/6/x.jpeg','/pictures/6/y.jpeg']
  }
]

const whatsappLink = (product) => {
  const message = encodeURIComponent(`Hello! I want to order ${product.name}. Selling price: ${product.sellingPrice}. Please share details.`)
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${message}`
}

const productCard = (product) => `
  <article class="product-card" data-product-id="${product.id}">
    <div class="product-media">
      <span class="discount">${product.saving}</span>
      <div class="card-carousel" aria-label="${product.name} photo carousel">
        ${product.images.map((image, index) => `
          <button class="card-image product-open" type="button" data-product-id="${product.id}" aria-label="View ${product.name} photo ${index + 1}">
            <img src="${image}" alt="${product.name} photo ${index + 1}" loading="lazy">
          </button>`).join('')}
      </div>
    </div>
    <div class="product-info">
      <span class="product-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3l2.2 4.7L19 10l-4.8 2.3L12 17l-2.2-4.7L5 10l4.8-2.3L12 3z"/></svg></span>
      <h3>${product.name}</h3>
      <p>${product.description}</p>
      <div class="price-row"><span class="old-price">${product.originalPrice}</span><strong>${product.sellingPrice}</strong></div>
      <div class="card-actions">
        <a class="order-btn" href="${whatsappLink(product)}" target="_blank" rel="noopener" aria-label="Order ${product.name} on WhatsApp">
          <span>Order Now on WhatsApp</span>
          <svg class="whatsapp-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 11.7a8.3 8.3 0 0 1-12.3 7.2L4 20l1.2-4a8.3 8.3 0 1 1 15.3-4.3z"/><path d="M8.7 8.2c.2-.4.4-.4.7-.4h.5c.2 0 .4 0 .5.4l.8 1.9c.1.3 0 .5-.2.7l-.6.7c-.2.2-.1.4 0 .6.7 1.3 1.7 2.3 3 3 .2.1.4.2.6 0l.8-1c.2-.2.4-.3.7-.1l1.8.9c.3.1.5.2.5.5 0 .2-.1 1.1-.7 1.6-.6.5-1.4.7-2.3.5-1.2-.3-2.8-1.1-4.2-2.5-1.2-1.2-2-2.6-2.3-3.7-.3-1.2.1-2.4.4-3.1z"/></svg>
        </a>
      </div>
    </div>
  </article>`

document.querySelector('#app').innerHTML = `
  <div class="ambient" aria-hidden="true"><span></span><span></span><span></span></div>
  <header class="header">
    <a class="brand" href="#home" aria-label="DO Collections home"><span class="brand-mark">D</span><span>DO COLLECTIONS</span></a>
    <nav class="desktop-nav" aria-label="Main navigation"><a class="active" href="#home">Home</a><a href="#shop">Shop</a><a href="#about">About</a><a href="#contact">Account</a><a href="#contact">Contact</a></nav>
    <a class="cart" href="https://wa.me/${WHATSAPP_NUMBER}?text=Hello!%20I%20want%20to%20place%20an%20order." target="_blank" rel="noopener" aria-label="Open WhatsApp order"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6L20.5 9H6.2M10 20h.01M17 20h.01"/></svg></a>
  </header>

  <main>
    <section class="hero-section" id="home">
      <div class="hero-copy">
        <span class="eyebrow">CUSTOMIZED GIFTS • PERSONALIZED ACCESSORIES</span>
        <h1>Make It Personal <em>❤️</em></h1>
        <h2>Gifts Made Special, Just for You!</h2>
        <p>Thoughtful customized gifts, personalized accessories and beautiful memories made just the way you love.</p>
        <a class="hero-button" href="#shop">Explore gifts <span>→</span></a>
      </div>
      <div class="hero-art"><div class="hero-circle"></div><img src="/pictures/1/a.jpeg" alt="Customized personalized gift"><div class="hero-badge"><strong>6</strong><span>special<br>collections</span></div></div>
    </section>

    <section class="trust-strip" aria-label="Store benefits"><div><b>♡</b><span><strong>Made personal</strong><small>Customised for you</small></span></div><div><b>🎁</b><span><strong>Gift ready</strong><small>Beautiful packaging</small></span></div><div><b>✓</b><span><strong>WhatsApp order</strong><small>Quick assistance</small></span></div></section>

    <section class="shop" id="shop">
      <div class="shop-heading"><span class="eyebrow">OUR COLLECTION</span><h2>Something special for every moment</h2></div>
      <div class="carousel product-grid">${products.map(productCard).join('')}</div>
    </section>

    <section class="about-section" id="about"><span class="eyebrow">OUR STORY</span><h2>Customized Gifts • Personalized Accessories • Beautiful Memories</h2><p>DO Collections creates meaningful products that turn names, dates and favourite moments into gifts worth remembering.</p></section>
  </main>

  <footer id="contact"><div class="footer-brand"><div class="brand"><span class="brand-mark">D</span><span>DO COLLECTIONS</span></div><p>Make every day feel special.</p></div><div class="footer-links"><a href="#home">Home</a><a href="#shop">Shop</a><a href="#about">About</a></div><a class="whatsapp-footer" href="https://wa.me/${WHATSAPP_NUMBER}?text=Hello!%20I%20want%20to%20know%20more%20about%20your%20products." target="_blank" rel="noopener">Chat with us <span>↗</span></a></footer>
  <nav class="mobile-nav" aria-label="Mobile navigation"><a class="active" href="#home"><span>⌂</span>Home</a><a href="#shop"><span>◇</span>Shop</a><a href="#about"><span>♡</span>About</a><a href="#contact"><span>♙</span>Account</a><a href="#contact"><span>◎</span>Contact</a></nav>
  <div class="modal" id="productModal" aria-hidden="true" role="dialog" aria-modal="true"><div class="modal-backdrop" data-close-modal></div><div class="modal-panel"><button class="modal-close" type="button" data-close-modal aria-label="Close">×</button><div id="modalContent"></div></div></div>`

const modal = document.querySelector('#productModal')
const modalContent = document.querySelector('#modalContent')

function openProduct(productId) {
  const product = products.find(item => item.id === Number(productId))
  if (!product) return
  modalContent.innerHTML = `
    <div class="modal-gallery"><div class="modal-main"><img id="modalMainImage" src="${product.images[0]}" alt="${product.name}"></div><div class="modal-thumbs">${product.images.map((image, index) => `<button type="button" data-modal-image="${image}" class="${index === 0 ? 'active' : ''}" aria-label="View photo ${index + 1}"><img src="${image}" alt="${product.name} photo ${index + 1}"></button>`).join('')}</div></div>
    <div class="modal-details"><span class="eyebrow">PERSONALIZED GIFT • ${product.icon}</span><h2>${product.name}</h2><p class="modal-description">${product.description}</p><ul>${product.features.map(feature => `<li>${feature}</li>`).join('')}</ul><div class="modal-price"><span class="old-price">${product.originalPrice}</span><strong>${product.sellingPrice}</strong><span class="saving-badge">${product.saving}</span></div><a class="modal-order" href="${whatsappLink(product)}" target="_blank" rel="noopener">Order on WhatsApp <span>↗</span></a></div>`
  modal.classList.add('open')
  modal.setAttribute('aria-hidden', 'false')
  document.body.classList.add('modal-open')
}

function closeProduct() {
  modal.classList.remove('open')
  modal.setAttribute('aria-hidden', 'true')
  document.body.classList.remove('modal-open')
}

document.addEventListener('click', (event) => {
  const productButton = event.target.closest('.product-open')
  if (productButton) openProduct(productButton.dataset.productId)

  const thumb = event.target.closest('[data-modal-image]')
  if (thumb) {
    document.querySelector('#modalMainImage').src = thumb.dataset.modalImage
    document.querySelectorAll('[data-modal-image]').forEach(button => button.classList.remove('active'))
    thumb.classList.add('active')
  }

  if (event.target.closest('[data-close-modal]')) closeProduct()

  const navLink = event.target.closest('.mobile-nav a')
  if (navLink) {
    document.querySelectorAll('.mobile-nav a').forEach(link => link.classList.remove('active'))
    navLink.classList.add('active')
  }
})

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeProduct()
})
