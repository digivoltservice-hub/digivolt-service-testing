document.addEventListener('DOMContentLoaded', () => {
    // Inject Navbar
    const navbarHTML = `
    <nav>
        <div class="container nav-content">
            <a href="index.html" class="logo">
                <i data-lucide="zap" class="logo-icon"></i>
                <span class="logo-text">DIGI<span>VOLT</span></span>
            </a>
            <ul class="nav-links">
                <li><a href="index.html">Home</a></li>
                <li><a href="about.html">About</a></li>
                <li><a href="services.html">Services</a></li>
                <li><a href="portfolio.html">Portfolio</a></li>
                <li><a href="testimonials.html">Testimonials</a></li>
                <li><a href="blog.html">Blog</a></li>
                <li><a href="contact.html">Contact</a></li>
            </ul>
            <div class="nav-cta">
                <a href="contact.html" class="btn btn-primary">Free Consultation</a>
            </div>
        </div>
    </nav>
    `;
    const navbarPlaceholder = document.getElementById('navbar-placeholder');
    if (navbarPlaceholder) {
        navbarPlaceholder.innerHTML = navbarHTML;
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }

    // Inject Footer
    const footerHTML = `
    <footer>
        <div class="container footer-content">
            <div class="footer-grid">
                <div class="footer-brand">
                    <a href="index.html" class="logo">
                        <i data-lucide="zap" class="logo-icon"></i>
                        <span>DIGIVOLT</span>
                    </a>
                    <p>Elevating small businesses through cutting-edge digital marketing strategies.</p>
                </div>
                <div class="footer-links-group">
                    <h4>Company</h4>
                    <ul>
                        <li><a href="about.html">About Us</a></li>
                        <li><a href="services.html">Our Services</a></li>
                        <li><a href="portfolio.html">Portfolio</a></li>
                    </ul>
                </div>
                <div class="footer-links-group">
                    <h4>Legal</h4>
                    <ul>
                        <li><a href="#">Privacy Policy</a></li>
                        <li><a href="#">Terms of Service</a></li>
                    </ul>
                </div>
                <div class="footer-links-group">
                    <h4>Contact</h4>
                    <ul>
                        <li><a href="mailto:digivolt.service@gmail.com">digivolt.service@gmail.com</a></li>
                        <li><a href="https://wa.me/919893093634">WhatsApp Us</a></li>
                    </ul>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2026 Digivolt – The Best Digital Services. All rights reserved.</p>
            </div>
        </div>
    </footer>
    `;
    const footerPlaceholder = document.getElementById('footer-placeholder');
    if (footerPlaceholder) {
        footerPlaceholder.innerHTML = footerHTML;
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }

    // Fade-in animations on scroll
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-visible');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.card, section h2, .hero-content').forEach(el => {
        el.classList.add('fade-in-hidden');
        observer.observe(el);
    });
});
