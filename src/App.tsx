import React, { useState, useEffect, useRef } from 'react';
import { Menu as MenuIcon, X, Star, Check, MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-secondary py-4 shadow-lg' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-5 flex justify-between items-center">
        <div className="font-head text-3xl font-extrabold text-white animate-[loadFade_1s_forwards_0.5s] opacity-0">
          D&D Smoked Eats
        </div>
        
        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X size={28} /> : <MenuIcon size={28} />}
        </button>

        <div className={`md:flex items-center gap-6 ${isMobileMenuOpen ? 'fixed top-0 right-0 h-screen w-64 bg-secondary flex-col justify-center shadow-2xl transition-all duration-400' : 'hidden md:flex'}`}>
          {isMobileMenuOpen && (
            <button className="absolute top-6 right-5 text-white" onClick={() => setIsMobileMenuOpen(false)}>
              <X size={28} />
            </button>
          )}
          <a href="#home" className="text-white font-bold uppercase text-sm hover:text-accent transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Home</a>
          <a href="#menu" className="text-white font-bold uppercase text-sm hover:text-accent transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Menu</a>
          <a href="#catering" className="text-white font-bold uppercase text-sm hover:text-accent transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Catering</a>
          <a href="#about" className="text-white font-bold uppercase text-sm hover:text-accent transition-colors" onClick={() => setIsMobileMenuOpen(false)}>About</a>
          <a href="#contact" className="text-white font-bold uppercase text-sm hover:text-accent transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Contact</a>
          <a href="#contact" className="hidden md:inline-block px-6 py-3 bg-primary text-white font-bold uppercase text-sm rounded hover:bg-primary-hover transition-colors" onClick={() => setIsMobileMenuOpen(false)}>Order Now</a>
        </div>
      </div>
    </nav>
  );
};

const Hero = () => (
  <section id="home" className="h-screen flex items-center justify-center relative bg-gradient-to-b from-black/80 to-[#4a1515]/90 text-center overflow-hidden">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#3a1c1c_0%,#1a1a1a_100%)] -z-10"></div>
    <div className="relative z-10 max-w-4xl px-5 animate-[loadFade_1s_forwards]">
      <h1 className="text-white font-head text-5xl md:text-7xl mb-6 relative inline-block ember-glow">
        Slow-Smoked. Local-Loved.<br />KW's Favourite BBQ.
      </h1>
      <p className="text-xl text-white/90 mb-8 font-body max-w-2xl mx-auto">
        Handcrafted smoked meats available for pickup, delivery & catering across Kitchener-Waterloo.
      </p>
      <div className="flex gap-4 justify-center flex-wrap">
        <a href="#menu" className="px-6 py-3 border-2 border-white text-white font-bold uppercase text-sm rounded hover:bg-white hover:text-secondary transition-colors">See Our Menu</a>
        <a href="#catering" className="px-6 py-3 bg-primary text-white font-bold uppercase text-sm rounded hover:bg-primary-hover transition-colors">Book Catering</a>
      </div>
    </div>
  </section>
);

const SocialProof = () => (
  <section className="bg-secondary text-white py-10 border-b-4 border-primary">
    <div className="max-w-7xl mx-auto px-5 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
      <div>
        <h3 className="text-accent text-3xl font-body mb-1">4.9</h3>
        <p className="text-sm font-bold uppercase tracking-wider">Google Rating ⭐</p>
      </div>
      <div>
        <h3 className="text-accent text-3xl font-body mb-1">500+</h3>
        <p className="text-sm font-bold uppercase tracking-wider">Happy Customers</p>
      </div>
      <div>
        <h3 className="text-accent text-3xl font-body mb-1">100%</h3>
        <p className="text-sm font-bold uppercase tracking-wider">Locally Owned</p>
      </div>
      <div>
        <h3 className="text-accent text-3xl font-body mb-1">#1</h3>
        <p className="text-sm font-bold uppercase tracking-wider">Smoked BBQ in KW</p>
      </div>
    </div>
  </section>
);

const About = () => (
  <section id="about" className="py-20 bg-bg">
    <div className="max-w-7xl mx-auto px-5 grid md:grid-cols-2 gap-12 items-center">
      <div className="css-smokehouse-container">
        <div className="css-house">
          <div className="css-chimney">
            <div className="css-smoke"></div>
            <div className="css-smoke"></div>
            <div className="css-smoke"></div>
          </div>
        </div>
      </div>
      <div>
        <h2 className="font-head text-4xl text-secondary mb-6">Fired Up & Locally Proud</h2>
        <p className="text-text-dark mb-4">
          D&D Smoked Eats was born right here in Kitchener-Waterloo — built on a passion for slow-smoked meats done the right way. Every brisket, rack of ribs, and pulled pork shoulder is seasoned with our house rub, kissed by real hardwood smoke, and cooked low and slow for up to 18 hours.
        </p>
        <p className="text-text-dark mb-6">
          We're your neighbours, your caterers, and your go-to for everything BBQ in KW.
        </p>
        <div className="font-head text-accent text-2xl italic border-l-4 border-primary pl-4 mt-6">
          "Real smoke. Real flavour. Real KW."
        </div>
      </div>
    </div>
  </section>
);

const Menu = () => {
  const [filter, setFilter] = useState('all');

  const menuItems = [
    { id: 1, category: 'mains', name: 'Smoked Brisket', price: '$22/lb', desc: 'Slow-smoked 14 hours over hickory. Tender, juicy, bark-crusted perfection.' },
    { id: 2, category: 'mains', name: 'Baby Back Ribs', price: '$28/rack', desc: 'Fall-off-the-bone pork ribs with our signature dry rub and hickory smoke.' },
    { id: 3, category: 'mains', name: 'Pulled Pork', price: '$16/lb', desc: '18-hour smoked pork shoulder, hand-pulled and sauced to order.' },
    { id: 4, category: 'mains', name: 'Smoked Chicken', price: '$18/bird', desc: 'Half or whole bird, brined overnight and smoked over applewood.' },
    { id: 5, category: 'mains', name: 'Smoked Sausage', price: '$12/link x3', desc: 'House-made beef and pork links with a snappy hardwood-smoked casing.' },
    { id: 6, category: 'mains', name: 'Burnt Ends', price: '$18/half lb', desc: 'Brisket point cubed, re-smoked and caramelized in BBQ glaze. Limited daily.' },
    { id: 7, category: 'sides', name: 'Mac & Cheese', price: '$8', desc: 'Creamy 4-cheese smoked mac, baked in the smoker until golden.' },
    { id: 8, category: 'sides', name: 'Coleslaw', price: '$5', desc: 'House-made creamy coleslaw, crisp and tangy.' },
    { id: 9, category: 'sides', name: 'Smoked Beans', price: '$6', desc: 'Slow-cooked pinto beans with brisket trimmings and brown sugar.' },
    { id: 10, category: 'platters', name: 'The KW Platter', price: '$75', desc: 'Brisket + ribs + pulled pork + 2 sides. Feeds 2-3.' },
    { id: 11, category: 'platters', name: 'The Party Pack', price: '$189', desc: '3 lbs brisket + 2 racks ribs + 2 lbs pulled pork + 4 sides. Feeds 6-8.' },
    { id: 12, category: 'platters', name: 'Catering Tray', price: 'From $120', desc: 'Choose any meat by the tray (serves 15-20).' },
  ];

  const filteredMenu = filter === 'all' ? menuItems : menuItems.filter(item => item.category === filter);

  return (
    <section id="menu" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-5">
        <h2 className="font-head text-4xl text-secondary text-center mb-10">Our Smoked Favourites</h2>
        
        <div className="flex justify-center gap-3 mb-10 flex-wrap">
          {['all', 'mains', 'sides', 'platters'].map(f => (
            <button 
              key={f}
              onClick={() => setFilter(f)}
              className={`px-5 py-2 rounded-full font-bold border-2 border-secondary transition-colors capitalize ${filter === f ? 'bg-secondary text-white' : 'bg-transparent text-secondary hover:bg-secondary hover:text-white'}`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredMenu.map(item => (
            <div key={item.id} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group">
              <div className="h-48 w-full bg-gradient-to-br from-[#4a1515] to-[#2a0808] relative flex items-center justify-center">
                <span className="text-5xl opacity-20 group-hover:scale-110 transition-transform">🔥</span>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="font-head text-xl text-secondary flex justify-between items-start mb-2">
                  {item.name} <span className="text-primary font-body text-lg">{item.price}</span>
                </h3>
                <p className="text-gray-600 text-sm mb-6 flex-grow">{item.desc}</p>
                <button 
                  className="w-full py-3 bg-gray-100 text-secondary font-bold rounded hover:bg-primary hover:text-white transition-colors"
                  onClick={() => {
                    const msgArea = document.getElementById('message') as HTMLTextAreaElement;
                    if (msgArea) {
                      msgArea.value = msgArea.value ? `${msgArea.value}\n- ${item.name} (${item.price})` : `I'd like to order:\n- ${item.name} (${item.price})`;
                      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                >
                  Add to Inquiry
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const HowToOrder = () => (
  <section className="py-16 bg-white border-y border-gray-200">
    <div className="max-w-7xl mx-auto px-5">
      <div className="flex flex-col md:flex-row justify-between gap-8 text-center">
        <div className="flex-1">
          <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">1</div>
          <h4 className="font-head text-xl text-secondary mb-2">Browse the Menu</h4>
          <p className="text-gray-600">Pick your favourite slow-smoked meats and sides.</p>
        </div>
        <div className="flex-1">
          <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">2</div>
          <h4 className="font-head text-xl text-secondary mb-2">Place Your Order</h4>
          <p className="text-gray-600">Call, text, or fill out the online form below.</p>
        </div>
        <div className="flex-1">
          <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">3</div>
          <h4 className="font-head text-xl text-secondary mb-2">Pickup or Delivery</h4>
          <p className="text-gray-600">Fresh BBQ ready for you across Kitchener-Waterloo.</p>
        </div>
      </div>
    </div>
  </section>
);

const Catering = () => (
  <section id="catering" className="py-20 bg-secondary text-white">
    <div className="max-w-7xl mx-auto px-5">
      <h2 className="font-head text-4xl text-white text-center mb-12">Feed the Whole Crew</h2>
      
      <div className="grid lg:grid-cols-3 gap-8 items-center">
        <div className="bg-[#2a2a2a] p-8 rounded-lg border border-gray-700 text-center">
          <h3 className="font-head text-2xl text-white mb-1">Backyard BBQ</h3>
          <p className="text-gray-400 mb-4">10–25 guests</p>
          <div className="text-accent text-xl font-bold mb-6">From $350</div>
          <ul className="text-left text-sm text-gray-300 space-y-3 mb-8">
            <li className="flex items-start gap-2"><Check size={16} className="text-primary mt-0.5" /> Choice of 2 meats</li>
            <li className="flex items-start gap-2"><Check size={16} className="text-primary mt-0.5" /> Choice of 2 sides</li>
            <li className="flex items-start gap-2"><Check size={16} className="text-primary mt-0.5" /> Buns & sauces included</li>
            <li className="flex items-start gap-2"><Check size={16} className="text-primary mt-0.5" /> Disposable serving ware</li>
            <li className="flex items-start gap-2"><Check size={16} className="text-primary mt-0.5" /> 48hr notice required</li>
          </ul>
          <a href="#contact" className="block w-full py-3 border-2 border-white text-white font-bold uppercase text-sm rounded hover:bg-white hover:text-secondary transition-colors">Get a Free Quote</a>
        </div>

        <div className="bg-[#333] p-8 rounded-lg border border-accent text-center relative transform lg:scale-105 shadow-2xl z-10">
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-secondary px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">Most Popular</div>
          <h3 className="font-head text-2xl text-white mb-1">The Feast</h3>
          <p className="text-gray-400 mb-4">25–75 guests</p>
          <div className="text-accent text-xl font-bold mb-6">From $850</div>
          <ul className="text-left text-sm text-gray-300 space-y-3 mb-8">
            <li className="flex items-start gap-2"><Check size={16} className="text-primary mt-0.5" /> Choice of 3 meats</li>
            <li className="flex items-start gap-2"><Check size={16} className="text-primary mt-0.5" /> Choice of 3 sides</li>
            <li className="flex items-start gap-2"><Check size={16} className="text-primary mt-0.5" /> Buns & sauces included</li>
            <li className="flex items-start gap-2"><Check size={16} className="text-primary mt-0.5" /> Serving equipment provided</li>
            <li className="flex items-start gap-2"><Check size={16} className="text-primary mt-0.5" /> Setup assistance</li>
            <li className="flex items-start gap-2"><Check size={16} className="text-primary mt-0.5" /> 72hr notice required</li>
          </ul>
          <a href="#contact" className="block w-full py-3 bg-primary text-white font-bold uppercase text-sm rounded hover:bg-primary-hover transition-colors">Get a Free Quote</a>
        </div>

        <div className="bg-[#2a2a2a] p-8 rounded-lg border border-gray-700 text-center">
          <h3 className="font-head text-2xl text-white mb-1">Full Service Event</h3>
          <p className="text-gray-400 mb-4">75+ guests</p>
          <div className="text-accent text-xl font-bold mb-6">Custom Quote</div>
          <ul className="text-left text-sm text-gray-300 space-y-3 mb-8">
            <li className="flex items-start gap-2"><Check size={16} className="text-primary mt-0.5" /> Full menu customization</li>
            <li className="flex items-start gap-2"><Check size={16} className="text-primary mt-0.5" /> On-site carving station</li>
            <li className="flex items-start gap-2"><Check size={16} className="text-primary mt-0.5" /> Professional staffing available</li>
            <li className="flex items-start gap-2"><Check size={16} className="text-primary mt-0.5" /> Dietary accommodations</li>
            <li className="flex items-start gap-2"><Check size={16} className="text-primary mt-0.5" /> Contact us for pricing details</li>
          </ul>
          <a href="#contact" className="block w-full py-3 border-2 border-white text-white font-bold uppercase text-sm rounded hover:bg-white hover:text-secondary transition-colors">Get a Free Quote</a>
        </div>
      </div>
    </div>
  </section>
);

const Gallery = () => {
  const [lightbox, setLightbox] = useState<string | null>(null);
  const labels = ["Brisket", "Baby Back Ribs", "Pulled Pork", "Smoked Sausage", "Burnt Ends", "Smoked Chicken", "Mac & Cheese", "The KW Platter", "Smoked Beans", "Catering Tray", "Bark Perfection", "The Smokehouse"];

  return (
    <section className="py-20 bg-bg">
      <div className="max-w-7xl mx-auto px-5">
        <h2 className="font-head text-4xl text-secondary text-center mb-10">Fresh Off The Smoker</h2>
        <div className="masonry-grid">
          {labels.map((label, i) => (
            <div key={i} className="masonry-item group" onClick={() => setLightbox(label)}>
              <div className={`w-full block bg-gradient-to-br from-[#1a1a1a] to-[#5a1e1e] ${i % 2 === 0 ? 'h-64' : i % 3 === 0 ? 'h-48' : 'h-72'}`}></div>
              <div className="absolute bottom-0 left-0 w-full bg-black/70 text-white p-3 text-center font-bold font-head translate-y-full group-hover:translate-y-0 transition-transform">
                {label}
              </div>
            </div>
          ))}
        </div>
        <a href="#" className="block text-center mt-8 font-bold text-primary hover:text-primary-hover">Follow us on Instagram @ddsmokdeats</a>
      </div>

      {lightbox && (
        <div className="fixed inset-0 bg-black/90 z-[2000] flex items-center justify-center" onClick={() => setLightbox(null)}>
          <button className="absolute top-6 right-8 text-white text-4xl" onClick={() => setLightbox(null)}>&times;</button>
          <div className="w-4/5 max-w-2xl h-[60vh] bg-gradient-to-br from-[#1a1a1a] to-[#5a1e1e] rounded-lg flex items-center justify-center text-white font-head text-3xl" onClick={e => e.stopPropagation()}>
            {lightbox}
          </div>
        </div>
      )}
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    { text: "The brisket is unreal. Best BBQ I've had outside of Texas — and it's right here in KW.", author: "Mike T., Kitchener" },
    { text: "We booked D&D for our company event and they absolutely crushed it. 60 people, zero complaints, everyone went back for seconds.", author: "Sarah L., Waterloo" },
    { text: "The Party Pack fed our whole family reunion. Ribs were fall-off-the-bone and the smoked mac was a hit.", author: "Dave R., Cambridge" },
    { text: "Burnt ends on a Friday? Yes please. Sold out by noon every time. Get there early!", author: "James K., Waterloo" },
    { text: "D&D catered our wedding rehearsal dinner. The smoked chicken was incredible and they were so easy to work with.", author: "Ashley M., Kitchener" }
  ];

  return (
    <section className="py-20 bg-bg overflow-hidden">
      <div className="max-w-7xl mx-auto px-5">
        <h2 className="font-head text-4xl text-secondary text-center mb-10">What KW Is Saying</h2>
        <div className="carousel-container flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory">
          {reviews.map((review, i) => (
            <div key={i} className="min-w-[300px] max-w-[350px] bg-white p-8 rounded-lg shadow-sm snap-center border-l-4 border-accent shrink-0">
              <div className="flex text-accent mb-4">
                {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
              </div>
              <p className="italic text-gray-600 mb-4">"{review.text}"</p>
              <p className="font-bold font-head text-secondary">— {review.author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ServiceArea = () => (
  <section className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-5 grid md:grid-cols-2 gap-12 items-center">
      <div className="css-map">
        <div className="pin pin-k" data-city="Kitchener"></div>
        <div className="pin pin-w" data-city="Waterloo"></div>
        <div className="pin pin-c" data-city="Cambridge"></div>
        <div className="pin pin-g" data-city="Guelph"></div>
      </div>
      <div>
        <h2 className="font-head text-4xl text-secondary mb-6">We Serve All of KW & Beyond</h2>
        <p className="text-gray-600 mb-6">Proudly serving Kitchener, Waterloo, Cambridge, and Guelph. Pickup available at our Kitchener location.</p>
        <table className="w-full border-collapse">
          <tbody>
            <tr className="border-b border-gray-200"><td className="py-3 text-gray-600">Mon – Thu</td><td className="py-3 text-right font-bold text-secondary">11am – 8pm</td></tr>
            <tr className="border-b border-gray-200"><td className="py-3 text-gray-600">Fri – Sat</td><td className="py-3 text-right font-bold text-secondary">11am – 9pm</td></tr>
            <tr className="border-b border-gray-200"><td className="py-3 text-gray-600">Sunday</td><td className="py-3 text-right font-bold text-secondary">12pm – 6pm</td></tr>
          </tbody>
        </table>
        <p className="mt-4 italic text-gray-500 text-sm">Catering available 7 days a week with 48hr notice.</p>
      </div>
    </div>
  </section>
);

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const faqs = [
    { q: "What is the minimum order for delivery?", a: "Minimum $40 for local KW delivery." },
    { q: "How far in advance should I order?", a: "24 hours for regular orders, 48–72 hours for catering." },
    { q: "Do you accommodate dietary restrictions?", a: "We offer gluten-friendly and dairy-free options. Ask us!" },
    { q: "What areas do you deliver to?", a: "Kitchener, Waterloo, Cambridge, and Guelph with conditions." },
    { q: "How is the food packaged?", a: "Vacuum-sealed or foil trays depending on order size." },
    { q: "Can I customize a catering menu?", a: "Absolutely — contact us and we'll build a custom package." },
    { q: "What payment methods do you accept?", a: "Cash, e-Transfer, Visa, Mastercard." },
    { q: "Do you offer pickup?", a: "Yes — pickup location in Kitchener, address provided at order confirmation." },
    { q: "How long does smoked meat stay fresh?", a: "3–4 days refrigerated, up to 3 months frozen." },
    { q: "Can I freeze the smoked meats?", a: "Yes! All our meats freeze beautifully. We can vacuum-seal for an extra charge." }
  ];

  return (
    <section className="py-20 bg-bg">
      <div className="max-w-3xl mx-auto px-5">
        <h2 className="font-head text-4xl text-secondary text-center mb-10">Got Questions? We've Got Answers.</h2>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded shadow-sm overflow-hidden">
              <button 
                className="w-full text-left p-5 font-head font-bold text-lg text-secondary flex justify-between items-center"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                {faq.q}
                <span className={`text-primary text-2xl transition-transform ${openIndex === i ? 'rotate-45' : ''}`}>+</span>
              </button>
              <div className={`px-5 overflow-hidden transition-all duration-300 ease-in-out ${openIndex === i ? 'max-h-40 pb-5 opacity-100' : 'max-h-0 opacity-0'}`}>
                <p className="text-gray-600">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [status, setStatus] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('success');
    setTimeout(() => setStatus(''), 5000);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <section id="contact" className="py-20 bg-secondary text-white">
      <div className="max-w-7xl mx-auto px-5 grid md:grid-cols-3 gap-12">
        <div className="md:col-span-1">
          <h2 className="font-head text-4xl text-white mb-6">Ready to Order?<br />Let's Talk BBQ.</h2>
          <div className="space-y-4 mb-8">
            <p className="flex items-center gap-3 text-lg"><Phone className="text-accent" /> <a href="tel:5195550182" className="hover:text-accent">(519) 555-0182</a></p>
            <p className="flex items-center gap-3 text-lg"><Mail className="text-accent" /> <a href="mailto:orders@ddsmokdeats.ca" className="hover:text-accent">orders@ddsmokdeats.ca</a></p>
            <p className="flex items-center gap-3 text-lg"><MapPin className="text-accent" /> Kitchener, ON</p>
          </div>
          <p className="text-gray-400 text-sm">Fill out the form to request an order or catering quote. We will get back to you to confirm details and payment.</p>
        </div>
        
        <div className="md:col-span-2">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-bold mb-2">Full Name</label>
                <input type="text" required className="w-full p-3 rounded bg-white text-secondary focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Phone Number</label>
                <input type="tel" required className="w-full p-3 rounded bg-white text-secondary focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-bold mb-2">Email Address</label>
                <input type="email" required className="w-full p-3 rounded bg-white text-secondary focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Order/Event Date</label>
                <input type="date" required className="w-full p-3 rounded bg-white text-secondary focus:outline-none focus:ring-2 focus:ring-primary" />
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-bold mb-2">Number of Guests</label>
                <select className="w-full p-3 rounded bg-white text-secondary focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>Just Me</option>
                  <option>2–5</option>
                  <option>6–15</option>
                  <option>16–30</option>
                  <option>31–75</option>
                  <option>75+</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-bold mb-2">Order Type</label>
                <select id="orderType" className="w-full p-3 rounded bg-white text-secondary focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>Pickup</option>
                  <option>Delivery</option>
                  <option>Catering — Backyard BBQ</option>
                  <option>Catering — The Feast</option>
                  <option>Catering — Full Service</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-bold mb-2">Order Details / Message</label>
              <textarea id="message" rows={4} className="w-full p-3 rounded bg-white text-secondary focus:outline-none focus:ring-2 focus:ring-primary" placeholder="What can we smoke for you?"></textarea>
            </div>
            <button type="submit" className="w-full py-4 bg-primary text-white font-bold uppercase text-lg rounded hover:bg-primary-hover transition-colors">
              Send My Order Request 🔥
            </button>
            {status === 'success' && (
              <div className="bg-green-600 text-white p-4 rounded text-center font-bold">
                ✓ Thanks! We'll get back to you within 2 hours during business hours.
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-[#111] text-gray-400 py-16 border-t border-gray-800">
    <div className="max-w-7xl mx-auto px-5">
      <div className="grid md:grid-cols-3 gap-10 mb-12">
        <div>
          <div className="font-head text-2xl text-white font-extrabold mb-3">D&D Smoked Eats</div>
          <p className="mb-3">Slow-Smoked. Local-Loved. KW's Favourite BBQ.</p>
          <p className="italic text-sm">KW's favourite slow-smoked BBQ since 2018</p>
        </div>
        <div>
          <h4 className="text-white text-lg font-bold mb-4">Quick Links</h4>
          <ul className="space-y-2">
            <li><a href="#home" className="hover:text-accent transition-colors">Home</a></li>
            <li><a href="#menu" className="hover:text-accent transition-colors">Menu</a></li>
            <li><a href="#catering" className="hover:text-accent transition-colors">Catering</a></li>
            <li><a href="#about" className="hover:text-accent transition-colors">About</a></li>
            <li><a href="#contact" className="hover:text-accent transition-colors">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white text-lg font-bold mb-4">Contact Us</h4>
          <p className="mb-2">Kitchener, ON</p>
          <p className="mb-2">(519) 555-0182</p>
          <p className="mb-4">orders@ddsmokdeats.ca</p>
          <div className="flex gap-4">
            <a href="#" className="text-white hover:text-accent transition-colors"><Facebook size={24} /></a>
            <a href="#" className="text-white hover:text-accent transition-colors"><Instagram size={24} /></a>
            <a href="#" className="text-white hover:text-accent transition-colors"><Twitter size={24} /></a>
          </div>
        </div>
      </div>
      <div className="border-t border-gray-800 pt-8 text-center flex flex-col items-center gap-4">
        <a href="#" className="text-primary font-bold hover:text-primary-hover">Enjoyed your meal? Leave us a Google Review ❤️</a>
        <p className="text-sm">&copy; {new Date().getFullYear()} D&D Smoked Eats. All rights reserved. Kitchener-Waterloo, Ontario.</p>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="font-body bg-bg text-text-dark">
      <Navbar />
      <Hero />
      <SocialProof />
      <About />
      <Menu />
      <HowToOrder />
      <Catering />
      <Gallery />
      <Testimonials />
      <ServiceArea />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}

