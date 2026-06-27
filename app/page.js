"use client";

import { useState, useMemo } from "react";
import styles from "./page.module.css";

const categories = ["Coffee", "Tea", "Dessert"];

const menuData = {
  Coffee: [
    {
      title: "Irish coffee",
      desc: "Fragrant black coffee with Jameson Irish whiskey and whipped milk",
      price: 7.0,
      img: "https://images.unsplash.com/photo-1514066558159-fc8c737ef259?w=500&q=80",
    },
    {
      title: "Kahlua coffee",
      desc: "Classic coffee with milk and Kahlua liqueur under a cap of frothed milk",
      price: 7.0,
      img: "https://images.unsplash.com/photo-1561882468-9110e03e0f78?w=500&q=80",
    },
    {
      title: "Honey raf",
      desc: "Espresso with frothed milk, cream and aromatic honey",
      price: 5.5,
      img: "https://avatars.mds.yandex.net/get-shedevrum/16965930/img_82481631b58811f0b173ba517be75906/orig",
    },
    {
      title: "Ice cappuccino",
      desc: "Cappuccino with soft thick foam in summer version with ice",
      price: 5.0,
      img: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=500&q=80",
    },
    {
      title: "Espresso",
      desc: "Classic black coffee",
      price: 4.5,
      img: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=500&q=80",
    },
    {
      title: "Latte",
      desc: "Espresso coffee with the addition of steamed milk and dense milk foam",
      price: 5.5,
      img: "https://images.unsplash.com/photo-1561047029-3000c68339ca?w=500&q=80",
    },
    {
      title: "Latte macchiato",
      desc: "Espresso with frothed milk and chocolate",
      price: 5.5,
      img: "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?w=500&q=80",
    },
    {
      title: "Coffee with cognac",
      desc: "Fragrant black coffee with cognac and whipped cream",
      price: 6.5,
      img: "https://images.unsplash.com/photo-1442550528053-c431ecb55509?w=500&q=80",
    },
  ],
  Tea: [
    {
      title: "Moroccan",
      desc: "Fragrant black tea with the addition of tangerine, cinnamon, honey, lemon and mint",
      price: 4.5,
      img: "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?w=500&q=80",
    },
    {
      title: "Green tea",
      desc: "Light and delicate green tea with jasmine notes",
      price: 4.0,
      img: "https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=500&q=80",
    },
    {
      title: "Earl Grey",
      desc: "Classic black tea with bergamot oil",
      price: 4.0,
      img: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=500&q=80",
    },
    {
      title: "Berry tea",
      desc: "Fruity blend with raspberry, currant and hibiscus",
      price: 4.5,
      img: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?w=500&q=80",
    },
  ],
  Dessert: [
    {
      title: "Cheesecake",
      desc: "Creamy New York style cheesecake with berry topping",
      price: 6.0,
      img: "https://images.unsplash.com/photo-1567171466295-4afa63d45416?w=500&q=80",
    },
    {
      title: "Chocolate fondant",
      desc: "Warm chocolate cake with a melting center",
      price: 6.5,
      img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=500&q=80",
    },
    {
      title: "Tiramisu",
      desc: "Classic Italian dessert with mascarpone and coffee",
      price: 6.0,
      img: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&q=80",
    },
    {
      title: "Croissant",
      desc: "Buttery, flaky French pastry baked fresh daily",
      price: 3.5,
      img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=500&q=80",
    },
  ],
};

export default function CoffeeHousePage() {
  const [activeTab, setActiveTab] = useState("Coffee");
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [toast, setToast] = useState(null);

  const items = menuData[activeTab];

  const total = useMemo(
    () => cart.reduce((sum, item) => sum + item.price, 0),
    [cart]
  );


  function addToCart(item) {
    setCart((prev) => [...prev, item]);
    setToast(`${item.title} added to cart`);
    setTimeout(() => setToast(null), 1800);
  }

  function removeFromCart(index) {
    setCart((prev) => prev.filter((_, i) => i !== index));
  }

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={styles.logo}>
          <span className={styles.logoIcon}></span>
          <span> MR coffee house</span>
        </div>
        <nav className={styles.nav}>
          <a href="#">Favorite coffee</a>
          <a href="#">About</a>
          <a href="#">Mobile app</a>
          <a href="#">Contact us</a>
        </nav>
        <button className={styles.cartBtn} onClick={() => setShowCart(true)}>
          🛒 {cart.length > 0 && <span className={styles.cartBadge}>{cart.length}</span>}
        </button>
      </header>

      <main className={styles.main}>
        <h1 className={styles.title}>
          Behind each of our cups <br />
          hides an <span className={styles.italic}>amazing surprise</span>
        </h1>

        <div className={styles.tabs}>
          {categories.map((cat) => (
            <button
              key={cat}
              className={`${styles.tab} ${activeTab === cat ? styles.tabActive : ""}`}
              onClick={() => setActiveTab(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className={styles.grid} key={activeTab}>
          {items.map((item, idx) => (
            <div
              className={styles.card}
              key={item.title}
              style={{ animationDelay: `${idx * 0.05}s` }}
            >
              <div
                className={styles.cardImage}
                style={{ backgroundImage: `url(${item.img})` }}
              >
                <button
                  className={styles.addBtn}
                  onClick={() => addToCart(item)}
                  aria-label="Add to cart"
                >
                  +
                </button>
              </div>
              <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.cardDesc}>{item.desc}</p>
                <span className={styles.cardPrice}>${item.price.toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>

        <footer className={styles.footer}>
          <div className={styles.footerLeft}>
            <h2>
              Sip, Savor, Smile. <br />
              <span className={styles.italic}>It&apos;s coffee time!</span>
            </h2>
            <div className={styles.socials}>
              <span>↻</span>
              <span>◎</span>
              <span>f</span>
            </div>
          </div>
          <div className={styles.footerRight}>
            <h4>Contact us</h4>
            <p>📍 8558 Green Rd., LA</p>
            <p>📞 +1 (803) 555-0123</p>
            <p>🕐 Mon-Sat: 9:00 AM - 23:00 PM</p>
          </div>
        </footer>
      </main>


      {showCart && (
        <div className={styles.overlay} onClick={() => setShowCart(false)}>
          <div className={styles.cartPanel} onClick={(e) => e.stopPropagation()}>
            <div className={styles.cartHeader}>
              <h3>Your order</h3>
              <button className={styles.closeBtn} onClick={() => setShowCart(false)}>
                ✕
              </button>
            </div>
            {cart.length === 0 ? (
              <p className={styles.emptyCart}>Cart is empty. Add something tasty!</p>
            ) : (
              <>
                <div className={styles.cartItems}>
                  {cart.map((item, i) => (
                    <div className={styles.cartItem} key={i}>
                      <div
                        className={styles.cartThumb}
                        style={{ backgroundImage: `url(${item.img})` }}
                      />
                      <div className={styles.cartItemInfo}>
                        <span>{item.title}</span>
                        <span className={styles.cartItemPrice}>
                          ${item.price.toFixed(2)}
                        </span>
                      </div>
                      <button
                        className={styles.removeBtn}
                        onClick={() => removeFromCart(i)}
                      >
                        ✕
                      </button>
                    </div>
                  ))}
                </div>
                <div className={styles.cartTotal}>
                  <span>Total</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <button className={styles.checkoutBtn}>Checkout</button>
              </>
            )}
          </div>
        </div>
      )}

      {toast && <div className={styles.toast}>{toast}</div>}
    </div>
  );
}
