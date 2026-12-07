import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bike,
  Clock3,
  Crosshair,
  Heart,
  MapPin,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Star,
  X,
} from 'lucide-react';

const categories = [
  { label: 'Όλα', emoji: '🍽️' },
  { label: 'Pizza', emoji: '🍕' },
  { label: 'Burger', emoji: '🍔' },
  { label: 'Σουβλάκι', emoji: '🥙' },
  { label: 'Μαγειρευτά', emoji: '🍲' },
  { label: 'Sushi', emoji: '🍣' },
  { label: 'Σαλάτες', emoji: '🥗' },
  { label: 'Plant based', emoji: '🌱' },
  { label: 'Ζυμαρικά', emoji: '🍝' },
  { label: 'Μεξικάνικο', emoji: '🌮' },
  { label: 'Καφές', emoji: '☕' },
  { label: 'Γλυκό', emoji: '🍰' },
];

const restaurants = [
  {
    name: 'Γιαγιά Κική', type: 'Ελληνικό · Μαγειρευτά', category: 'Μαγειρευτά',
    rating: '4.8', time: '20–30', price: '1,50€', offer: '−20% σε όλο το μενού',
    image: 'photo-1547592180-85f173990554', tag: 'Σπιτικό φαγητό',
  },
  {
    name: 'Forno Rosso', type: 'Ιταλικό · Pizza', category: 'Pizza',
    rating: '4.7', time: '25–35', price: 'Δωρεάν', offer: '1+1 σε επιλεγμένες πίτσες',
    image: 'photo-1571407970349-bc81e7e96d47', tag: 'Νέα άφιξη',
  },
  {
    name: 'Bun & Done', type: 'Burger · Αμερικάνικο', category: 'Burger',
    rating: '4.9', time: '20–30', price: '1,00€', offer: 'Combo από 9,90€',
    image: 'photo-1568901346375-23c9450c58cd', tag: 'Bestseller',
  },
  {
    name: 'Nori House', type: 'Ιαπωνικό · Sushi', category: 'Sushi',
    rating: '4.6', time: '35–45', price: '2,00€', offer: '−15% σε παραγγελίες άνω των 20€',
    image: 'photo-1579871494447-9811cf80d66c', tag: 'Φρέσκο σήμερα',
  },
  {
    name: 'Daily Grind', type: 'Καφές · Brunch', category: 'Καφές',
    rating: '4.8', time: '15–25', price: 'Δωρεάν', offer: 'Καφές + snack από 5,50€',
    image: 'photo-1495474472287-4d71bcdd2085', tag: 'Πρωινό αγαπημένο',
  },
  {
    name: 'Ζάχαρη & Κανέλα', type: 'Ζαχαροπλαστείο · Γλυκό', category: 'Γλυκό',
    rating: '4.9', time: '20–30', price: '1,00€', offer: '−10% στα γλυκά ημέρας',
    image: 'photo-1488477181946-6428a0291777', tag: 'Κάτι γλυκό;',
  },
  {
    name: 'Pasta Amore', type: 'Ιταλικό · Ζυμαρικά', category: 'Ζυμαρικά',
    rating: '4.8', time: '25–35', price: '1,50€', offer: 'Ζυμαρικά ημέρας −15%',
    image: 'photo-1473093295043-cdd812d0e601', tag: 'Φρέσκο ζυμαρικό',
  },
  {
    name: 'La Cabaña', type: 'Μεξικάνικο · Tacos', category: 'Μεξικάνικο',
    rating: '4.7', time: '20–30', price: 'Δωρεάν', offer: 'Combo tacos από 8,90€',
    image: 'photo-1551504734-5ee1c4a1479b', tag: 'Καυτερή προσφορά',
  },
  {
    name: 'Green Corner', type: 'Σαλάτες · Plant based', category: 'Plant based',
    rating: '4.9', time: '15–25', price: '1,00€', offer: 'Smoothie + bowl από 10€',
    image: 'photo-1512621776951-a57141f2eefd', tag: 'Δροσερό & υγιεινό',
  },
  {
    name: 'Fresh Bowl', type: 'Σαλάτες · Υγιεινά γεύματα', category: 'Σαλάτες',
    rating: '4.8', time: '15–25', price: '1,00€', offer: '−10% στις σαλάτες ημέρας',
    image: 'photo-1512621776951-a57141f2eefd', tag: 'Φρέσκα υλικά',
  },
  {
    name: 'Street Souvlaki', type: 'Ελληνικό · Σουβλάκι', category: 'Σουβλάκι',
    rating: '4.8', time: '15–25', price: 'Δωρεάν', offer: 'Μερίδα γύρου + μπύρα 9,50€',
    image: 'photo-1529042410759-befb1204b468', tag: 'Θεσμός της γειτονιάς',
  },
  {
    name: 'Tokyo Box', type: 'Ιαπωνικό · Bowls', category: 'Sushi',
    rating: '4.6', time: '30–40', price: '1,80€', offer: '−12% σε κάθε combo',
    image: 'photo-1547592180-85f173990554', tag: 'Wok στα κάρβουνα',
  },
  {
    name: 'Dolce Vita', type: 'Ζαχαροπλαστείο · Café', category: 'Γλυκό',
    rating: '4.7', time: '20–30', price: 'Δωρεάν', offer: 'Crepes & καφές 7,50€',
    image: 'photo-1551024506-0bccd828d307', tag: 'Γλυκό με θέα',
  },
];

const productMenus = {
  Pizza: ['Μαργαρίτα', 'Πεπερόνι', 'Τέσσερα τυριά', 'Προσούτο & ρόκα', 'BBQ κοτόπουλο', 'Χωριάτικη', 'Μανιτάρια & τρούφα', 'Σπανάκι & φέτα', 'Σαλάμι piccante', 'Vegan λαχανικών'],
  Burger: ['Classic cheeseburger', 'Double smash burger', 'Crispy chicken burger', 'BBQ bacon burger', 'Mushroom Swiss burger', 'Spicy jalapeño burger', 'Blue cheese burger', 'Chicken avocado burger', 'Bacon cheddar burger', 'Truffle parmesan burger'],
  Σουβλάκι: ['Πίτα με χοιρινό σουβλάκι', 'Πίτα με κοτόπουλο', 'Πίτα με γύρο χοιρινό', 'Πίτα με γύρο κοτόπουλο', 'Καλαμάκι χοιρινό μερίδα', 'Καλαμάκι κοτόπουλο μερίδα', 'Σκεπαστή γύρος', 'Κεμπάπ με πίτα', 'Χαλούμι σε πίτα', 'Μερίδα mix grill'],
  Μαγειρευτά: ['Μουσακάς', 'Παστίτσιο', 'Γεμιστά', 'Κοτόπουλο λεμονάτο με πατάτες', 'Μοσχάρι κοκκινιστό', 'Φασολάκια λαδερά', 'Γιουβαρλάκια', 'Σπανακόρυζο', 'Φακές σούπα', 'Μπριάμ φούρνου'],
  Sushi: ['California roll', 'Salmon avocado roll', 'Tuna maki', 'Dragon roll', 'Philadelphia roll', 'Ebi tempura roll', 'Salmon nigiri', 'Spicy tuna roll', 'Veggie maki', 'Sushi set 12 τεμαχίων'],
  Σαλάτες: ['Caesar με κοτόπουλο', 'Ελληνική χωριάτικη', 'Σαλάτα κινόα με αβοκάντο', 'Ντάκος Κρήτης', 'Σπανάκι με φράουλα', 'Τόνος με καλαμπόκι', 'Ρόκα με παρμεζάνα', 'Σαλάτα με φαλάφελ', 'Κοτόπουλο με μέλι και μουστάρδα', 'Πράσινη σαλάτα με κατσικίσιο τυρί'],
  'Plant based': ['Vegan burger με μανιτάρια', 'Φαλάφελ με χούμους', 'Vegan burrito με μαύρα φασόλια', 'Φακές με ψητά λαχανικά', 'Tofu teriyaki με ρύζι', 'Ρεβίθια κάρυ με καρύδα', 'Vegan pasta με πέστο', 'Vegan nuggets με πατάτες', 'Μανιτάρια portobello στη σχάρα', 'Smoothie bowl με φρούτα'],
  Καφές: ['Freddo espresso', 'Freddo cappuccino', 'Espresso διπλός', 'Cappuccino', 'Ελληνικός καφές', 'Φίλτρου', 'Flat white', 'Latte καραμέλα', 'Matcha latte', 'Σοκολάτα ζεστή'],
  Γλυκό: ['Cheesecake φράουλα', 'Σοκολατόπιτα', 'Προφιτερόλ', 'Τιραμισού', 'Μηλόπιτα', 'Κρέπα σοκολάτα', 'Βάφλα με πραλίνα', 'Μιλφέιγ', 'Lava cake', 'Παγωτό τρεις μπάλες'],
  Ζυμαρικά: ['Spaghetti carbonara', 'Penne arrabbiata', 'Tagliatelle alfredo', 'Lasagna bolognese', 'Ravioli ricotta', 'Pesto linguine', 'Penne quattro formaggi', 'Spaghetti aglio e olio', 'Gnocchi pomodoro', 'Fettuccine με μανιτάρια'],
  Μεξικάνικο: ['Tacos al pastor', 'Chicken burrito', 'Beef quesadilla', 'Nachos με guacamole', 'Burrito bowl', 'Tacos με γαρίδες', 'Veggie fajitas', 'Quesadilla κοτόπουλο', 'Chili con carne', 'Loaded nachos'],
};

const productPrices = {
  Pizza: 8.5,
  Burger: 7.9,
  Σουβλάκι: 3.5,
  Μαγειρευτά: 8.5,
  Sushi: 6.5,
  Σαλάτες: 6.5,
  'Plant based': 7.5,
  Καφές: 2.2,
  Ζυμαρικά: 8.2,
  Μεξικάνικο: 6.9,
  Γλυκό: 4.2,
};
const productImages = {
  Pizza: ['photo-1571407970349-bc81e7e96d47', 'photo-1513104890138-7c749659a591', 'photo-1593560708920-61dd98c46a4e', 'photo-1579751626657-72bc17010498'],
  Burger: ['photo-1568901346375-23c9450c58cd', 'photo-1550547660-d9450f859349', 'photo-1571091718767-18b5b1457add', 'photo-1561758033-d89a9ad46330'],
  Σουβλάκι: ['photo-1529042410759-befb1204b468', 'photo-1544025162-d76694265947', 'photo-1555939594-58d7cb561ad1'],
  Μαγειρευτά: ['photo-1547592180-85f173990554', 'photo-1476224203421-9ac39bcb3327', 'photo-1504674900247-0877df9cc836', 'photo-1547592166-23ac45744acd'],
  Sushi: ['photo-1579871494447-9811cf80d66c', 'photo-1579584425555-c3ce17fd4351', 'photo-1553621042-f6e147245754', 'photo-1617196034796-73dfa7b1fd56'],
  Σαλάτες: ['photo-1512621776951-a57141f2eefd', 'photo-1540420773420-3366772f4999', 'photo-1490645935967-10de6ba17061', 'photo-1546069901-ba9599a7e63c'],
  'Plant based': ['photo-1546069901-ba9599a7e63c', 'photo-1490645935967-10de6ba17061', 'photo-1540420773420-3366772f4999', 'photo-1512621776951-a57141f2eefd'],
  Ζυμαρικά: ['photo-1473093295043-cdd812d0e601', 'photo-1551183053-bf91a1d81141', 'photo-1473093226795-af9932fe5856', 'photo-1556761223-4c4282c73f77'],
  Μεξικάνικο: ['photo-1551504734-5ee1c4a1479b', 'photo-1613514785940-daed07799d9b', 'photo-1565299624946-b28f40a0ae38'],
  Καφές: ['photo-1495474472287-4d71bcdd2085', 'photo-1509042239860-f550ce710b93', 'photo-1445116572660-236099ec97a0', 'photo-1501339847302-ac426a4a7cbb'],
  Γλυκό: ['photo-1488477181946-6428a0291777', 'photo-1551024506-0bccd828d307', 'photo-1550745165-9bc0b252726f', 'photo-1563805042-7684c019e1cb', 'photo-1578985545062-69928b1d9587'],
};
const products = Object.entries(productMenus).flatMap(([category, names]) =>
  names.map((name, index) => ({
    id: `${category}-${index}`,
    name,
    category,
    price: productPrices[category] + index * 0.65,
    image: productImages[category][index % productImages[category].length],
  })),
);

const imageUrl = (id, width = 720) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

function App() {
  const [activeCategory, setActiveCategory] = useState('Όλα');
  const [search, setSearch] = useState('');
  const [address, setAddress] = useState('Κουκάκι, Αθήνα');
  const [cartItems, setCartItems] = useState([]);
  const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);
  const [favorites, setFavorites] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutStep, setCheckoutStep] = useState('cart');
  const [paymentMethod, setPaymentMethod] = useState('cash');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [deliveryNotes, setDeliveryNotes] = useState('');
  const [orderNumber, setOrderNumber] = useState('');

  const visibleRestaurants = useMemo(() => restaurants.filter((restaurant) => {
    const matchesCategory = activeCategory === 'Όλα' || restaurant.category === activeCategory;
    const query = search.trim().toLocaleLowerCase('el');
    const matchesSearch = !query || `${restaurant.name} ${restaurant.type} ${restaurant.category}`.toLocaleLowerCase('el').includes(query);
    return matchesCategory && matchesSearch;
  }), [activeCategory, search]);

  const visibleProducts = useMemo(() => products.filter((product) => {
    const matchesCategory = activeCategory === 'Όλα' || product.category === activeCategory;
    const query = search.trim().toLocaleLowerCase('el');
    const matchesSearch = !query || `${product.name} ${product.category}`.toLocaleLowerCase('el').includes(query);
    return matchesCategory && matchesSearch;
  }), [activeCategory, search]);

  const cartSubtotal = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  const addToCart = (product) => {
    setCartItems((current) => {
      const existing = current.find((item) => item.id === product.id);
      return existing
        ? current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...current, { ...product, quantity: 1 }];
    });
  };

  const updateCartQuantity = (productId, change) => {
    setCartItems((current) => current
      .map((item) => item.id === productId ? { ...item, quantity: item.quantity + change } : item)
      .filter((item) => item.quantity > 0));
  };

  const selectCategory = (category) => {
    setActiveCategory(category);
    document.getElementById('products')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const toggleFavorite = (name) => {
    setFavorites((current) => current.includes(name)
      ? current.filter((favorite) => favorite !== name)
      : [...current, name]);
  };

  const openCart = () => {
    setCheckoutStep('cart');
    setCartOpen(true);
  };

  const closeCart = () => {
    setCartOpen(false);
  };

  const submitOrder = (event) => {
    event.preventDefault();
    setOrderNumber(`ΠΤ-${String(Date.now()).slice(-6)}`);
    setCheckoutStep('success');
    setCartItems([]);
  };

  return (
    <div className="app-shell">
      <div className="announcement"><span className="announcement-dot" /> Η γειτονιά σου, τώρα πιο νόστιμη <span className="announcement-separator">·</span> Δες τι παίζει κοντά σου <ArrowRight size={14} /></div>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Στο Πιάτο, αρχική">
          <span className="brand-mark"><span /></span>
          <span>στο<span className="brand-word-accent">πιάτο</span></span>
        </a>
        <button className="location-button" type="button" onClick={() => document.getElementById('address-input')?.focus()}>
          <span className="location-icon"><MapPin size={17} /></span>
          <span className="location-copy"><small>Παράδοση σε</small><strong>{address}</strong></span>
          <span className="location-chevron">⌄</span>
        </button>
        <nav className="header-nav" aria-label="Κύρια πλοήγηση">
          <a className="nav-link active" href="#restaurants">Εστιατόρια</a>
          <a className="nav-link" href="#how-it-works">Πώς λειτουργεί</a>
        </nav>
        <div className="header-actions">
          <button className="login-button" type="button">Σύνδεση</button>
          <button className="cart-button" type="button" onClick={openCart} aria-label={`Καλάθι, ${cartCount} προϊόντα`}>
            <ShoppingBag size={18} /><span>Καλάθι</span><span className="cart-count">{cartCount}</span>
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> ΚΑΛΟ ΦΑΓΗΤΟ, ΚΑΛΗ ΔΙΑΘΕΣΗ</div>
            <h1>Το αγαπημένο σου,<br /><span>στην πόρτα σου.</span></h1>
            <p>Οι γεύσεις της γειτονιάς σου σε περιμένουν. Διάλεξε, παράγγειλε, απόλαυσε.</p>
            <form className="search-form" onSubmit={(event) => { event.preventDefault(); document.getElementById('restaurants')?.scrollIntoView({ behavior: 'smooth' }); }}>
              <label className="search-input-wrap" htmlFor="address-input"><MapPin size={18} /><input id="address-input" value={address} onChange={(event) => setAddress(event.target.value)} aria-label="Διεύθυνση παράδοσης" /><button className="locate-button" type="button" aria-label="Εντοπισμός τοποθεσίας"><Crosshair size={16} /></button></label>
              <button className="search-submit" type="submit"><Search size={17} /><span>Βρες φαγητό</span></button>
            </form>
            <div className="hero-trust"><span><Bike size={16} /> Παράδοση σε 25′</span><i /><span>Χωρίς ελάχιστη παραγγελία</span></div>
          </div>
          <div className="hero-visual" aria-label="Φρεσκομαγειρεμένο γεύμα σε τραπέζι">
            <img src={imageUrl('photo-1547592180-85f173990554', 1200)} alt="Ποικιλία από φρέσκα, πολύχρωμα πιάτα" />
            <div className="hero-image-wash" />
            <div className="floating-note"><span className="floating-note-icon">✳</span><span><strong>Φρέσκο. Τοπικό.</strong><small>Από μαγαζιά που αγαπάς.</small></span></div>
            <div className="hero-stamp"><span>GOOD</span><strong>FOOD</strong><span>GOOD MOOD</span></div>
          </div>
          <div className="hero-bottom-label">ΑΘΗΝΑ · 37°58′ Β 23°43′ Α</div>
        </section>

        <section className="category-section" aria-label="Κατηγορίες φαγητού">
          <div className="section-topline"><div><span className="section-kicker">ΤΙ ΤΡΑΒΑΕΙ Η ΟΡΕΞΗ ΣΟΥ;</span><h2>Κάτι καλό, <em>κάπου εδώ.</em></h2></div><button className="text-action" type="button" onClick={() => selectCategory('Όλα')}>Όλες οι κατηγορίες <ArrowRight size={16} /></button></div>
          <div className="category-list">
            {categories.map((category) => <button key={category.label} type="button" className={`category-item ${activeCategory === category.label ? 'selected' : ''}`} aria-pressed={activeCategory === category.label} onClick={() => selectCategory(category.label)}><span className="category-emoji">{category.emoji}</span><span>{category.label}</span></button>)}
          </div>
        </section>

        <section className="products-section" id="products" aria-label="Προϊόντα ανά κατηγορία">
          <div className="restaurant-heading">
            <div><span className="section-kicker">{activeCategory === 'Όλα' ? `${products.length} ΠΡΟΪΟΝΤΑ ΣΥΝΟΛΙΚΑ` : `${productMenus[activeCategory].length} ΠΡΟΪΟΝΤΑ ΣΤΗΝ ΚΑΤΗΓΟΡΙΑ`}</span><h2>Το μενού <em>{activeCategory === 'Όλα' ? 'της γειτονιάς' : activeCategory}</em></h2><p>{visibleProducts.length} προϊόντα διαθέσιμα</p></div>
            <div className="restaurant-tools"><label className="restaurant-search"><Search size={16} /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Ψάξε προϊόν..." aria-label="Αναζήτηση προϊόντος" />{search && <button type="button" onClick={() => setSearch('')} aria-label="Καθαρισμός αναζήτησης"><X size={15} /></button>}</label></div>
          </div>
          <div className="products-grid">
            {visibleProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image-wrap"><img src={imageUrl(product.image)} alt={product.name} loading="lazy" /></div>
                <div className="product-info">
                  <span className="product-category">{product.category}</span>
                  <h3>{product.name}</h3>
                  <div className="product-buy-row"><strong>{product.price.toFixed(2)}€</strong><button type="button" className="quick-add" onClick={() => addToCart(product)} aria-label={`Προσθήκη ${product.name} στο καλάθι`}><Plus size={16} /></button></div>
                </div>
              </article>
            ))}
          </div>
          {visibleProducts.length === 0 && <div className="empty-results"><span>🔎</span><h3>Δεν βρήκαμε προϊόντα.</h3><p>Δοκίμασε άλλη αναζήτηση ή κατηγορία.</p><button type="button" onClick={() => { setSearch(''); setActiveCategory('Όλα'); }}>Καθαρισμός φίλτρων</button></div>}
        </section>

        <section className="restaurants-section" id="restaurants">
          <div className="restaurant-heading"><div><span className="section-kicker">ΔΙΑΛΕΓΜΕΝΑ ΓΙΑ ΣΕΝΑ</span><h2>Νόστιμες <em>αφίξεις</em></h2><p>Τα αγαπημένα της γειτονιάς, ένα κλικ μακριά.</p></div><div className="restaurant-tools"><button className="filter-button" type="button" aria-label="Φίλτρα"><SlidersHorizontal size={17} /></button></div></div>
          <div className="restaurant-grid">
            {visibleRestaurants.map((restaurant) => <article className="restaurant-card" key={restaurant.name}>
              <div className="restaurant-image-wrap"><img src={imageUrl(restaurant.image)} alt={`Πιάτο από το ${restaurant.name}`} loading="lazy" /><span className="restaurant-tag">{restaurant.tag}</span><button className={`favorite-button ${favorites.includes(restaurant.name) ? 'is-favorite' : ''}`} type="button" onClick={() => toggleFavorite(restaurant.name)} aria-label={favorites.includes(restaurant.name) ? 'Αφαίρεση από αγαπημένα' : 'Προσθήκη στα αγαπημένα'}><Heart size={17} fill={favorites.includes(restaurant.name) ? 'currentColor' : 'none'} /></button><span className="offer-ribbon">{restaurant.offer}</span></div>
              <div className="restaurant-info"><div className="restaurant-title-row"><div><h3>{restaurant.name}</h3><span className="restaurant-type">{restaurant.type}</span></div><span className="rating"><Star size={14} fill="currentColor" /> {restaurant.rating}</span></div><div className="restaurant-meta"><span><Clock3 size={14} /> {restaurant.time}′</span><i /><span>{restaurant.price} μεταφορικά</span><button type="button" className="quick-add" onClick={() => addToCart(products.find((product) => product.category === restaurant.category))} aria-label={`Προσθήκη προϊόντος από ${restaurant.name}`}><Plus size={16} /></button></div></div>
            </article>)}
          </div>
          {visibleRestaurants.length === 0 && <div className="empty-results"><span>🔎</span><h3>Δεν βρήκαμε κάτι εδώ.</h3><p>Δοκίμασε άλλη αναζήτηση ή κατηγορία.</p><button type="button" onClick={() => { setSearch(''); setActiveCategory('Όλα'); }}>Καθαρισμός φίλτρων</button></div>}
          <button className="load-more" type="button">Δες όλα τα εστιατόρια <ArrowRight size={16} /></button>
        </section>

        <section className="local-banner" id="how-it-works"><div className="banner-mark">✳</div><div><span className="section-kicker">Η ΓΕΙΤΟΝΙΑ ΣΟΥ ΕΧΕΙ ΓΕΥΣΗ</span><h2>Μικρά μαγαζιά.<br /><em>Μεγάλη αγάπη.</em></h2><p>Κάθε παραγγελία στηρίζει τους ανθρώπους που κάνουν τη γειτονιά ξεχωριστή.</p></div><a href="#restaurants" className="banner-link">Ανακάλυψε τα κοντά σου <ArrowRight size={17} /></a><div className="banner-scribble">Από εδώ.<br />Με αγάπη.</div></section>
      </main>

      <footer className="site-footer"><a className="brand footer-brand" href="#top"><span className="brand-mark"><span /></span><span>στο<span className="brand-word-accent">πιάτο</span></span></a><span>Τοπικές γεύσεις, κάθε μέρα.</span><span className="footer-copy">© 2025 Στο Πιάτο</span></footer>

      {cartOpen && (
        <div className="modal-backdrop" onClick={closeCart}>
          <section className="cart-panel" role="dialog" aria-modal="true" aria-labelledby="cart-title" onClick={(event) => event.stopPropagation()}>
            <div className="cart-panel-head">
              <div>
                <span className="section-kicker">{checkoutStep === 'checkout' ? 'ΤΕΛΙΚΑ ΣΤΟΙΧΕΙΑ' : checkoutStep === 'success' ? 'Η ΠΑΡΑΓΓΕΛΙΑ ΕΓΙΝΕ' : 'ΚΑΤΙ ΝΟΣΤΙΜΟ ΞΕΚΙΝΑ'}</span>
                <h2 id="cart-title">{checkoutStep === 'checkout' ? 'Ολοκλήρωση παραγγελίας' : checkoutStep === 'success' ? 'Ευχαριστούμε!' : 'Το καλάθι σου'}</h2>
              </div>
              <button type="button" className="close-cart" onClick={closeCart} aria-label="Κλείσιμο"><X size={20} /></button>
            </div>

            {checkoutStep === 'cart' && (
              cartCount > 0 ? (
                <>
                  <div className="cart-items">
                    {cartItems.map((item) => (
                      <div className="cart-item" key={item.id}>
                        <img className="cart-item-image" src={imageUrl(item.image, 120)} alt="" />
                        <div className="cart-item-copy"><strong>{item.name}</strong><small>{item.category} · {item.price.toFixed(2)}€</small></div>
                        <div className="quantity-control"><button type="button" onClick={() => updateCartQuantity(item.id, -1)} aria-label={`Αφαίρεση ${item.name}`}><Minus size={14} /></button><span>{item.quantity}</span><button type="button" onClick={() => updateCartQuantity(item.id, 1)} aria-label={`Προσθήκη ${item.name}`}><Plus size={14} /></button></div>
                      </div>
                    ))}
                  </div>
                  <div className="cart-summary"><span>Υποσύνολο</span><strong>{cartSubtotal.toFixed(2)}€</strong></div>
                  <button className="checkout-button" type="button" onClick={() => setCheckoutStep('checkout')}>Συνέχεια στην παραγγελία <ArrowRight size={17} /></button>
                </>
              ) : (
                <div className="empty-cart"><span>🛍️</span><h3>Το καλάθι είναι άδειο</h3><p>Βρες κάτι νόστιμο στη γειτονιά σου.</p><button type="button" onClick={closeCart}>Βρες φαγητό</button></div>
              )
            )}

            {checkoutStep === 'checkout' && (
              <form className="checkout-form" onSubmit={submitOrder}>
                <label><span>Ονοματεπώνυμο</span><input value={customerName} onChange={(event) => setCustomerName(event.target.value)} required placeholder="Πώς σε λένε;" /></label>
                <label><span>Τηλέφωνο</span><input value={phone} onChange={(event) => setPhone(event.target.value)} required type="tel" placeholder="69..." /></label>
                <label><span>Διεύθυνση παράδοσης</span><input value={address} onChange={(event) => setAddress(event.target.value)} required /></label>
                <label><span>Σημειώσεις (προαιρετικό)</span><textarea value={deliveryNotes} onChange={(event) => setDeliveryNotes(event.target.value)} placeholder="Όροφος, κουδούνι, οδηγίες..." /></label>
                <fieldset className="payment-options">
                  <legend>Τρόπος πληρωμής</legend>
                  <label className={paymentMethod === 'cash' ? 'selected' : ''}><input type="radio" name="payment" value="cash" checked={paymentMethod === 'cash'} onChange={() => setPaymentMethod('cash')} /><span>💵 Μετρητά</span></label>
                  <label className={paymentMethod === 'card' ? 'selected' : ''}><input type="radio" name="payment" value="card" checked={paymentMethod === 'card'} onChange={() => setPaymentMethod('card')} /><span>💳 Κάρτα</span></label>
                </fieldset>
                {paymentMethod === 'card' && <p className="demo-payment-note">Αυτό είναι demo. Δεν θα γίνει πραγματική χρέωση ή αποθήκευση στοιχείων κάρτας.</p>}
                <div className="checkout-actions"><button type="button" className="back-button" onClick={() => setCheckoutStep('cart')}>Πίσω</button><button className="checkout-button" type="submit">Ολοκλήρωση παραγγελίας <ArrowRight size={17} /></button></div>
              </form>
            )}

            {checkoutStep === 'success' && (
              <div className="order-success"><span>✓</span><h3>Η παραγγελία καταχωρήθηκε</h3><p>Αριθμός παραγγελίας: <strong>{orderNumber}</strong></p><p>Θα ενημερωθείς στο τηλέφωνο που έδωσες.</p><button type="button" onClick={closeCart}>Κλείσιμο</button></div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}

export default App;