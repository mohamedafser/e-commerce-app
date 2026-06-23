import React, { useState } from "react";

const Footer = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    console.log("Subscribing:", email);
    // Add logic here
    setEmail("");
  };

  const footerLinks = {
    company: ["About Us", "Sustainability", "Careers", "Blog"],
    support: ["Shipping Policy", "Returns", "Contact Us", "FAQs"],
    legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
  };

  return (
    <footer className="bg-surface-container-low dark:bg-surface-dim pt-20 pb-12">
      <div className="max-w-[1280px] mx-auto px-4 md:px-12">
        {/* 1. Newsletter Section */}
        <div className="bg-primary rounded-3xl p-10 md:p-16 mb-20 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-md text-white">
            <h3 className="text-3xl font-bold mb-2">Join the Elite Club</h3>
            <p className="opacity-80">
              Be the first to receive exclusive invitations to collection
              launches and artisanal stories.
            </p>
          </div>
          <form
            onSubmit={handleSubscribe}
            className="flex w-full md:w-auto gap-2"
          >
            <input
              className="bg-white/10 border border-white/20 rounded-full px-6 py-3 text-white placeholder:text-white/60 focus:ring-2 focus:ring-white/40 w-full md:w-80 outline-none transition-all"
              placeholder="Enter your email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <button
              type="submit"
              className="bg-white text-primary px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-all active:scale-95 whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        </div>

        {/* 2. Main Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
          {/* Brand Column */}
          <div className="col-span-1">
            <a
              className="text-2xl font-bold text-on-surface dark:text-white mb-6 block uppercase tracking-tight"
              href="#"
            >
              LUXE
            </a>
            <p className="text-on-surface-variant mb-6 pr-4">
              Redefining the premium marketplace experience through curation,
              quality, and exceptional service.
            </p>
            <div className="flex gap-4">
              {["share", "public", "rss_feed"].map((icon) => (
                <a
                  key={icon}
                  href="#"
                  className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center hover:bg-primary hover:text-white transition-all"
                >
                  <span className="material-symbols-outlined text-xl">
                    {icon}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Dynamic Columns */}
          <div>
            <h4 className="font-bold text-on-surface mb-6 uppercase text-sm tracking-wider">
              Company
            </h4>
            <ul className="space-y-4">
              {footerLinks.company.map((link) => (
                <li key={link}>
                  <a
                    className="text-on-surface-variant hover:text-primary transition-colors text-base"
                    href="#"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-on-surface mb-6 uppercase text-sm tracking-wider">
              Support
            </h4>
            <ul className="space-y-4">
              {footerLinks.support.map((link) => (
                <li key={link}>
                  <a
                    className="text-on-surface-variant hover:text-primary transition-colors text-base"
                    href="#"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-on-surface mb-6 uppercase text-sm tracking-wider">
              Legal
            </h4>
            <ul className="space-y-4">
              {footerLinks.legal.map((link) => (
                <li key={link}>
                  <a
                    className="text-on-surface-variant hover:text-primary transition-colors text-base"
                    href="#"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 3. Bottom Bar */}
        <div className="border-t border-outline-variant pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-on-surface-variant">
            © 2024 LUXE Marketplace. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span
              className="material-symbols-outlined text-on-surface-variant cursor-help"
              title="Visa"
            >
              credit_card
            </span>
            <span
              className="material-symbols-outlined text-on-surface-variant cursor-help"
              title="Apple Pay"
            >
              account_balance_wallet
            </span>
            <span
              className="material-symbols-outlined text-on-surface-variant cursor-help"
              title="Crypto"
            >
              currency_bitcoin
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

const MobileBottomNav = () => {
  const navItems = [
    { icon: "home", label: "Home", active: true },
    { icon: "storefront", label: "Shop", active: false },
    { icon: "grid_view", label: "Categories", active: false },
    { icon: "article", label: "Blog", active: false },
    { icon: "shopping_cart", label: "Cart", active: false },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 py-2 bg-surface dark:bg-inverse-surface shadow-[0px_-4px_10px_rgba(0,0,0,0.05)] md:hidden z-50">
      {navItems.map((item) => (
        <a
          key={item.label}
          href="#"
          className={`flex flex-col items-center justify-center px-3 py-1 rounded-xl transition-all duration-200 ${
            item.active
              ? "bg-primary-container dark:bg-primary text-on-primary-container dark:text-white scale-95"
              : "text-on-surface-variant dark:text-outline-variant active:bg-surface-variant"
          }`}
        >
          <span className="material-symbols-outlined">{item.icon}</span>
          <span className="text-[10px] font-medium">{item.label}</span>
        </a>
      ))}
    </nav>
  );
};

export { MobileBottomNav };
