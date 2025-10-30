import styles from './page.module.css'

export default function Home() {
  return (
    <main className={styles.main}>
      <nav className={styles.nav}>
        <div className={styles.navContainer}>
          <div className={styles.logo}>Premier Catering</div>
          <ul className={styles.navLinks}>
            <li><a href="#services">Services</a></li>
            <li><a href="#menu">Menu</a></li>
            <li><a href="#gallery">Gallery</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </nav>

      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1>Exceptional Catering for Unforgettable Events</h1>
          <p>From intimate gatherings to grand celebrations, we bring culinary excellence to your special occasions</p>
          <a href="#contact" className={styles.ctaButton}>Get a Quote</a>
        </div>
      </section>

      <section id="services" className={styles.services}>
        <div className={styles.container}>
          <h2>Our Services</h2>
          <div className={styles.serviceGrid}>
            <div className={styles.serviceCard}>
              <div className={styles.icon}>🎉</div>
              <h3>Corporate Events</h3>
              <p>Professional catering for meetings, conferences, and corporate celebrations</p>
            </div>
            <div className={styles.serviceCard}>
              <div className={styles.icon}>💍</div>
              <h3>Weddings</h3>
              <p>Elegant dining experiences for your special day with customizable menus</p>
            </div>
            <div className={styles.serviceCard}>
              <div className={styles.icon}>🎂</div>
              <h3>Private Parties</h3>
              <p>Tailored catering solutions for birthdays, anniversaries, and social gatherings</p>
            </div>
            <div className={styles.serviceCard}>
              <div className={styles.icon}>🍽️</div>
              <h3>Buffet Service</h3>
              <p>Self-service buffets with a wide variety of dishes for large groups</p>
            </div>
          </div>
        </div>
      </section>

      <section id="menu" className={styles.menu}>
        <div className={styles.container}>
          <h2>Sample Menu</h2>
          <div className={styles.menuGrid}>
            <div className={styles.menuCategory}>
              <h3>Appetizers</h3>
              <ul>
                <li>Bruschetta with Fresh Tomatoes</li>
                <li>Stuffed Mushrooms</li>
                <li>Shrimp Cocktail</li>
                <li>Caprese Skewers</li>
                <li>Spinach Artichoke Dip</li>
              </ul>
            </div>
            <div className={styles.menuCategory}>
              <h3>Main Courses</h3>
              <ul>
                <li>Grilled Salmon with Lemon Butter</li>
                <li>Prime Rib with Au Jus</li>
                <li>Chicken Marsala</li>
                <li>Vegetarian Lasagna</li>
                <li>Herb-Roasted Turkey</li>
              </ul>
            </div>
            <div className={styles.menuCategory}>
              <h3>Sides</h3>
              <ul>
                <li>Roasted Seasonal Vegetables</li>
                <li>Garlic Mashed Potatoes</li>
                <li>Caesar Salad</li>
                <li>Wild Rice Pilaf</li>
                <li>Fresh Fruit Platter</li>
              </ul>
            </div>
            <div className={styles.menuCategory}>
              <h3>Desserts</h3>
              <ul>
                <li>Chocolate Mousse</li>
                <li>Tiramisu</li>
                <li>Fresh Fruit Tart</li>
                <li>Cheesecake Assortment</li>
                <li>Mini Pastries</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="gallery" className={styles.gallery}>
        <div className={styles.container}>
          <h2>Our Work</h2>
          <div className={styles.galleryGrid}>
            <div className={styles.galleryItem} style={{backgroundColor: '#e8d5c4'}}>
              <span>Elegant Table Settings</span>
            </div>
            <div className={styles.galleryItem} style={{backgroundColor: '#d4b5a0'}}>
              <span>Gourmet Presentations</span>
            </div>
            <div className={styles.galleryItem} style={{backgroundColor: '#c4a894'}}>
              <span>Buffet Arrangements</span>
            </div>
            <div className={styles.galleryItem} style={{backgroundColor: '#b89a88'}}>
              <span>Dessert Displays</span>
            </div>
            <div className={styles.galleryItem} style={{backgroundColor: '#a88d7c'}}>
              <span>Wedding Receptions</span>
            </div>
            <div className={styles.galleryItem} style={{backgroundColor: '#988070'}}>
              <span>Corporate Events</span>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className={styles.contact}>
        <div className={styles.container}>
          <h2>Contact Us</h2>
          <div className={styles.contactContent}>
            <div className={styles.contactInfo}>
              <h3>Get in Touch</h3>
              <p><strong>Phone:</strong> (555) 123-4567</p>
              <p><strong>Email:</strong> info@premiercatering.com</p>
              <p><strong>Address:</strong> 123 Culinary Lane, Foodie City, FC 12345</p>
              <p><strong>Hours:</strong> Mon-Fri 9AM-6PM</p>
            </div>
            <form className={styles.contactForm}>
              <input type="text" placeholder="Your Name" required />
              <input type="email" placeholder="Your Email" required />
              <input type="tel" placeholder="Your Phone" required />
              <input type="date" placeholder="Event Date" required />
              <input type="number" placeholder="Number of Guests" required />
              <textarea placeholder="Tell us about your event" rows={5} required></textarea>
              <button type="submit" className={styles.submitButton}>Request Quote</button>
            </form>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.container}>
          <p>&copy; 2024 Premier Catering Services. All rights reserved.</p>
          <p>Creating memorable dining experiences for every occasion</p>
        </div>
      </footer>
    </main>
  )
}
