import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  Coins, 
  Truck, 
  HeadphonesIcon, 
  CheckCircle2, 
  Star, 
  ShoppingBag,
  ArrowRight,
  MessageCircle,
  Phone,
  Mail,
  ChevronRight,
  Check
} from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const products = [
  { name: '7 मुखी रुद्राक्ष', icon: <Star className="w-6 h-6 text-saffron-500" /> },
  { name: 'धन योग ब्रेसलेट', icon: <Star className="w-6 h-6 text-saffron-500" /> },
  { name: 'कौंगली माला विद मुरुंगल पेंडेंट', icon: <Star className="w-6 h-6 text-saffron-500" /> },
  { name: '7 हॉर्स यंत्र', icon: <Star className="w-6 h-6 text-saffron-500" /> },
  { name: 'पायराइट टॉरटॉइज़', icon: <Star className="w-6 h-6 text-saffron-500" /> },
  { name: 'लक्ष्मी पिरामिड', icon: <Star className="w-6 h-6 text-saffron-500" /> },
  { name: 'घोड़े की नाल', icon: <Star className="w-6 h-6 text-saffron-500" /> },
  { name: 'तुलसी माला', icon: <Star className="w-6 h-6 text-saffron-500" /> },
  { name: 'रॉ पायराइट एंकलेट', icon: <Star className="w-6 h-6 text-saffron-500" /> },
  { name: 'पायराइट आउल', icon: <Star className="w-6 h-6 text-saffron-500" /> },
];

function App() {
  const [selectedProducts, setSelectedProducts] = useState([]);

  const toggleProduct = (product) => {
    if (selectedProducts.includes(product)) {
      setSelectedProducts(selectedProducts.filter(p => p !== product));
    } else {
      setSelectedProducts([...selectedProducts, product]);
    }
  };

  const scrollToForm = () => {
    document.getElementById('application-form').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans selection:bg-saffron-200 selection:text-saffron-900">
      
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-saffron-500 p-2 rounded-lg">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900">पंडित पार्टनर</span>
          </div>
          <button 
            onClick={scrollToForm}
            className="hidden md:inline-flex bg-maroon-700 hover:bg-maroon-800 text-white px-6 py-2 rounded-full font-medium transition-colors items-center gap-2"
          >
            अभी आवेदन करें <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-saffron-50 to-white -z-10" />
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-30 -z-10" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div 
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center max-w-3xl mx-auto"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-saffron-100 text-saffron-700 font-medium mb-6 text-sm">
              <Star className="w-4 h-4 fill-current" />
              विश्वसनीय एवं प्रामाणिक
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              <span className="text-maroon-700">पंडित पार्टनर प्रोग्राम</span> से जुड़ें
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-lg md:text-xl text-gray-600 mb-10 leading-relaxed">
              अपने यजमानों को प्रमाणिक धार्मिक उत्पाद सुझाएं और हर सफल बिक्री पर आकर्षक कमीशन प्राप्त करें।
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button onClick={scrollToForm} className="w-full sm:w-auto bg-saffron-500 hover:bg-saffron-600 text-white px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all flex items-center justify-center gap-2">
                अभी आवेदन करें <ArrowRight className="w-5 h-5" />
              </button>
            </motion.div>

            <motion.div variants={fadeInUp} className="mt-12 pt-8 border-t border-gray-200/60 flex flex-wrap justify-center gap-6 md:gap-12 text-sm font-medium text-gray-500">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-green-500" /> Trusted by Pandits
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-blue-500" /> Secure Payments
              </div>
              <div className="flex items-center gap-2">
                <HeadphonesIcon className="w-5 h-5 text-purple-500" /> Dedicated Support
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">क्यों जुड़ें हमारे साथ?</h2>
            <div className="w-24 h-1 bg-saffron-500 mx-auto rounded-full" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { title: 'आकर्षक कमीशन', desc: 'हर बिक्री पर बेहतरीन मार्जिन प्राप्त करें।', icon: <Coins /> },
              { title: 'समय पर भुगतान', desc: 'बिना किसी देरी के आपके बैंक खाते में भुगतान।', icon: <CheckCircle2 /> },
              { title: 'सम्पूर्ण डिलीवरी व्यवस्था', desc: 'पैकेजिंग और शिपिंग की पूरी जिम्मेदारी हमारी।', icon: <Truck /> },
              { title: 'ग्राहक सहायता', desc: 'आपके और ग्राहकों के लिए समर्पित सपोर्ट टीम।', icon: <HeadphonesIcon /> },
              { title: 'बिना निवेश के शुरुआत', desc: 'शून्य निवेश के साथ अपना व्यवसाय बढ़ाएं।', icon: <ShoppingBag /> },
              { title: 'विश्वसनीय धार्मिक उत्पाद', desc: '100% प्रामाणिक और सिद्ध उत्पाद।', icon: <ShieldCheck /> }
            ].map((benefit, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:border-saffron-200 hover:shadow-lg transition-all group"
              >
                <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center text-saffron-500 mb-6 group-hover:scale-110 group-hover:bg-saffron-50 transition-all">
                  {React.cloneElement(benefit.icon, { className: 'w-7 h-7' })}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-24 bg-gray-900 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">उपलब्ध उत्पाद</h2>
            <div className="w-24 h-1 bg-gold-400 mx-auto rounded-full" />
            <p className="mt-6 text-gray-400 max-w-2xl mx-auto text-lg">
              हम आपके यजमानों के लिए केवल सर्वोच्च गुणवत्ता और सिद्ध उत्पाद ही उपलब्ध कराते हैं।
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
            {products.map((product, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.05 }}
                className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 hover:border-gold-400/50 rounded-xl p-4 flex flex-col items-center text-center group cursor-pointer hover:bg-gray-800 transition-all"
              >
                <div className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  {product.icon}
                </div>
                <h3 className="font-medium text-gray-200 text-sm md:text-base group-hover:text-gold-400 transition-colors">
                  {product.name}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it Works Section */}
      <section className="py-24 bg-saffron-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">यह कैसे काम करता है?</h2>
            <div className="w-24 h-1 bg-saffron-500 mx-auto rounded-full" />
          </div>

          <div className="relative">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-saffron-200 -translate-y-1/2 z-0" />
            <div className="grid md:grid-cols-4 gap-8 relative z-10">
              {[
                { step: '1', title: 'आवेदन करें', desc: 'नीचे दिए गए फॉर्म को भरकर पार्टनर प्रोग्राम के लिए आवेदन करें।' },
                { step: '2', title: 'सत्यापन', desc: 'हमारी टीम आपके विवरण की जांच कर आपसे संपर्क करेगी।' },
                { step: '3', title: 'पार्टनर बनें', desc: 'सत्यापन के बाद आपको पार्टनर डैशबोर्ड का एक्सेस मिलेगा।' },
                { step: '4', title: 'कमीशन कमाएं', desc: 'उत्पाद सुझाएं और हर बिक्री पर आकर्षक कमीशन पाएं।' },
              ].map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex flex-col items-center text-center"
                >
                  <div className="w-16 h-16 bg-white border-4 border-saffron-100 rounded-full flex items-center justify-center text-xl font-bold text-saffron-600 shadow-md mb-6 relative">
                    {item.step}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-maroon-700 rounded-3xl overflow-hidden shadow-2xl">
            <div className="grid lg:grid-cols-2">
              <div className="p-10 md:p-16 flex flex-col justify-center">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">हमारा उद्देश्य</h2>
                <p className="text-maroon-100 text-lg leading-relaxed mb-8">
                  "हम पंडितों और भक्तों के बीच प्रमाणिक धार्मिक उत्पादों को सरल और विश्वसनीय तरीके से उपलब्ध कराने का प्रयास कर रहे हैं।"
                </p>
                <ul className="space-y-4">
                  {[
                    'Transparent Process (पारदर्शी प्रक्रिया)',
                    'Verified Products (सत्यापित उत्पाद)',
                    'Dedicated Support Team (समर्पित सहायता)'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-white font-medium">
                      <CheckCircle2 className="text-gold-400 w-6 h-6 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-maroon-800 p-10 md:p-16 flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')] opacity-10" />
                <div className="relative z-10 w-48 h-48 md:w-64 md:h-64 bg-gold-400/20 rounded-full flex items-center justify-center backdrop-blur-sm border border-gold-400/30">
                  <ShieldCheck className="w-24 h-24 md:w-32 md:h-32 text-gold-400" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Application Form Section */}
      <section id="application-form" className="py-24 bg-gray-50 scroll-mt-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">पार्टनर बनने के लिए आवेदन करें</h2>
            <div className="w-24 h-1 bg-saffron-500 mx-auto rounded-full" />
            <p className="mt-4 text-gray-600">कृपया नीचे दिए गए फॉर्म को भरें, हमारी टीम जल्द ही आपसे संपर्क करेगी।</p>
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-3xl p-6 md:p-10 shadow-xl border border-gray-100"
          >
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">आपका नाम *</label>
                  <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-saffron-500 focus:border-saffron-500 outline-none transition-all bg-gray-50 focus:bg-white" placeholder="पूरा नाम दर्ज करें" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-gray-700">मोबाइल नंबर *</label>
                  <input type="tel" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-saffron-500 focus:border-saffron-500 outline-none transition-all bg-gray-50 focus:bg-white" placeholder="10 अंकों का मोबाइल नंबर" required />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">शहर / जिला *</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-saffron-500 focus:border-saffron-500 outline-none transition-all bg-gray-50 focus:bg-white" placeholder="अपने शहर या जिले का नाम दर्ज करें" required />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">आप क्या कार्य करते हैं? *</label>
                <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-saffron-500 focus:border-saffron-500 outline-none transition-all bg-gray-50 focus:bg-white" required>
                  <option value="" disabled selected>चुनें...</option>
                  <option value="पूजा-पाठ">पूजा-पाठ</option>
                  <option value="ज्योतिष">ज्योतिष</option>
                  <option value="वास्तु">वास्तु</option>
                  <option value="कथा">कथा</option>
                  <option value="अन्य">अन्य</option>
                </select>
              </div>

              <div className="space-y-3">
                <label className="text-sm font-semibold text-gray-700">क्या आप धार्मिक उत्पाद सुझाते हैं? *</label>
                <div className="flex gap-4">
                  {['हाँ', 'कभी-कभी', 'नहीं'].map((option) => (
                    <label key={option} className="flex items-center gap-2 cursor-pointer">
                      <input type="radio" name="recommends" value={option} className="w-4 h-4 text-saffron-500 focus:ring-saffron-500 border-gray-300" required />
                      <span className="text-gray-700">{option}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-sm font-semibold text-gray-700">आप किन उत्पादों को सुझाना चाहेंगे? (कोई भी चुनें)</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {products.map((product, idx) => (
                    <div 
                      key={idx} 
                      onClick={() => toggleProduct(product.name)}
                      className={`px-3 py-2 rounded-lg border cursor-pointer text-sm font-medium transition-all flex items-center gap-2
                        ${selectedProducts.includes(product.name) 
                          ? 'border-saffron-500 bg-saffron-50 text-saffron-700' 
                          : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'}`}
                    >
                      <div className={`w-4 h-4 rounded-full border flex items-center justify-center
                        ${selectedProducts.includes(product.name) ? 'border-saffron-500 bg-saffron-500' : 'border-gray-300'}`}
                      >
                        {selectedProducts.includes(product.name) && <Check className="w-3 h-3 text-white" />}
                      </div>
                      <span className="truncate">{product.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">प्रति माह कितने यजमान/क्लाइंट आते हैं?</label>
                <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-saffron-500 focus:border-saffron-500 outline-none transition-all bg-gray-50 focus:bg-white">
                  <option value="" disabled selected>अनुमानित संख्या चुनें...</option>
                  <option value="0-10">0 - 10</option>
                  <option value="11-50">11 - 50</option>
                  <option value="51-100">51 - 100</option>
                  <option value="100+">100 से अधिक</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-gray-700">कोई प्रश्न या सुझाव (वैकल्पिक)</label>
                <textarea rows="3" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-saffron-500 focus:border-saffron-500 outline-none transition-all bg-gray-50 focus:bg-white resize-none" placeholder="यदि कोई बात कहना चाहते हैं..."></textarea>
              </div>

              <button type="submit" className="w-full bg-saffron-500 hover:bg-saffron-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg hover:shadow-xl transition-all">
                आवेदन जमा करें
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">संपर्क करें</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center p-6 rounded-2xl bg-gray-50 border border-gray-100">
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center mb-4">
                <Phone className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">कॉल करें</h3>
              <p className="text-gray-600">+91 XXXXX XXXXX</p>
            </div>
            
            <div className="flex flex-col items-center p-6 rounded-2xl bg-green-50 border border-green-100">
              <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
                <MessageCircle className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">WhatsApp</h3>
              <p className="text-gray-600">+91 XXXXX XXXXX</p>
            </div>
            
            <div className="flex flex-col items-center p-6 rounded-2xl bg-red-50 border border-red-100">
              <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-4">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">ईमेल</h3>
              <p className="text-gray-600">partner@example.com</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-6 h-6 text-saffron-500" />
              <span className="text-xl font-bold text-white">पंडित पार्टनर</span>
            </div>
            
            <div className="flex gap-6 text-sm">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
            </div>
            
            <p className="text-sm">© {new Date().getFullYear()} Pandit Partner Program. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-4 z-50">
        <a 
          href="https://wa.me/91XXXXXXXXXX" 
          target="_blank"
          rel="noreferrer"
          className="bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 flex items-center justify-center group"
        >
          <MessageCircle className="w-6 h-6" />
          <span className="absolute right-full mr-4 bg-gray-900 text-white text-xs font-bold px-3 py-1.5 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            WhatsApp पर बात करें
          </span>
        </a>
      </div>

      {/* Sticky Mobile CTA */}
      <div className="md:hidden fixed bottom-0 left-0 w-full p-4 bg-white border-t border-gray-200 z-40 pb-6 shadow-[0_-10px_20px_rgba(0,0,0,0.05)]">
        <button onClick={scrollToForm} className="w-full bg-saffron-500 text-white py-3.5 rounded-xl font-bold shadow-lg flex justify-center items-center gap-2">
          अभी आवेदन करें <ArrowRight className="w-5 h-5" />
        </button>
      </div>
      
    </div>
  );
}

export default App;
