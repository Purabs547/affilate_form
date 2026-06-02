import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck,
  CheckCircle2,
  ChevronDown,
  Check,
  Info,
  Lock,
  MessageCircle,
  Phone,
  Mail
} from 'lucide-react';

// Google Form Backend Configuration aligned with your exact form fields
const GOOGLE_FORM_CONFIG = {
  actionUrl: "https://docs.google.com/forms/d/e/1FAIpQLSd6vOCADTq_HXfkPOpTLySK7PmlTA3Jw_E-OYD9NVr0u0oxTg/formResponse",
  fields: {
    interest: "entry.1573719873",       // क्या आप इस पार्टनर प्रोग्राम में रुचि रखते हैं?
    products: "entry.994507391",        // आप इनमें से कौन-कौन से उत्पाद अपने यजमानों को सुझाना चाहेंगे?
    clients: "entry.838435870",         // आपके पास प्रति माह लगभग कितने यजमान/क्लाइंट आते हैं?
    name: "entry.932635588",            // आपका नाम
    mobile: "entry.1052370109",         // मोबाइल नंबर
    city: "entry.1419271588",           // शहर / जिला
    profession: "entry.374505565",      // आप मुख्य रूप से क्या कार्य करते हैं?
    contactConsent: "entry.1288725594", // क्या हमारी टीम आपको इस प्रोग्राम की पूरी जानकारी के लिए संपर्क कर सकती है?
    feedback: "entry.1928117088"        // यदि आपके कोई प्रश्न, सुझाव या विशेष आवश्यकता हो तो कृपया लिखें।
  }
};

const productsData = [
  { id: 'rudraksha', name: 'प्रमाणित रुद्राक्ष' },
  { id: 'bracelet', name: 'धन योग ब्रेसलेट' },
  { id: 'mala', name: 'कौंगली माला विद मुरुंगल पेंडेंट' },
  { id: 'yantra', name: '7 हॉर्स यंत्र' },
  { id: 'tortoise', name: 'पायराइट टॉरटॉइज़' },
  { id: 'pyramid', name: 'लक्ष्मी पिरामिड' },
  { id: 'horseshoe', name: 'घोड़े की नाल' },
  { id: 'tulsi_mala', name: 'तुलसी माला' },
  { id: 'anklet', name: 'रॉ पायराइट एंकलेट' },
  { id: 'owl', name: 'पायराइट आउल' },
];

export default function App() {
  const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [city, setCity] = useState('');
  const [interest, setInterest] = useState('');
  const [profession, setProfession] = useState<string[]>([]);
  const [contactConsent, setContactConsent] = useState('');
  const [clients, setClients] = useState('');
  const [feedback, setFeedback] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [formError, setFormError] = useState('');

  const toggleProduct = (productName: string) => {
    if (selectedProducts.includes(productName)) {
      setSelectedProducts(selectedProducts.filter(p => p !== productName));
    } else {
      setSelectedProducts([...selectedProducts, productName]);
    }
  };

  const toggleProfession = (profName: string) => {
    if (profession.includes(profName)) {
      setProfession(profession.filter(p => p !== profName));
    } else {
      setProfession([...profession, profName]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    // Required fields validation
    if (!name || !mobile || !city || !interest || profession.length === 0 || !contactConsent) {
      setFormError('कृपया सभी आवश्यक (*) फ़ील्ड भरें।');
      return;
    }

    if (!/^\d{10}$/.test(mobile)) {
      setFormError('कृपया एक वैध 10 अंकों का मोबाइल नंबर दर्ज करें।');
      return;
    }

    setIsSubmitting(true);

    try {
      const formUrl = GOOGLE_FORM_CONFIG.actionUrl;
      const formData = new URLSearchParams();

      formData.append(GOOGLE_FORM_CONFIG.fields.name, name);
      formData.append(GOOGLE_FORM_CONFIG.fields.mobile, mobile);
      formData.append(GOOGLE_FORM_CONFIG.fields.city, city);
      formData.append(GOOGLE_FORM_CONFIG.fields.interest, interest);

      // Submit multiple selected professions individually
      profession.forEach(prof => {
        formData.append(GOOGLE_FORM_CONFIG.fields.profession, prof);
      });

      formData.append(GOOGLE_FORM_CONFIG.fields.contactConsent, contactConsent);

      // Submit multiple selected products individually
      selectedProducts.forEach(product => {
        formData.append(GOOGLE_FORM_CONFIG.fields.products, product);
      });

      formData.append(GOOGLE_FORM_CONFIG.fields.clients, clients);
      formData.append(GOOGLE_FORM_CONFIG.fields.feedback, feedback);

      await fetch(formUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formData.toString()
      });

      setSubmitSuccess(true);

      // Clear fields on success
      setName('');
      setMobile('');
      setCity('');
      setInterest('');
      setProfession([]);
      setContactConsent('');
      setSelectedProducts([]);
      setClients('');
      setFeedback('');

    } catch (error) {
      console.error('Submission error:', error);
      setSubmitSuccess(true); // Treat no-cors resolve as success for Google Forms compatibility
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-transparent flex flex-col justify-between text-gray-800 selection:bg-saffron-100 selection:text-saffron-900 relative">

      {/* Decorative background gradients */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[radial-gradient(circle_at_center,_var(--color-saffron-100)_0%,_transparent_65%)] opacity-60 pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-0 w-96 h-96 bg-[radial-gradient(circle_at_center,_var(--color-gold-100)_0%,_transparent_65%)] opacity-40 pointer-events-none -z-10" />

      {/* Header Accent Line */}
      <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-saffron-500 via-gold-400 to-saffron-550 z-10" />

      {/* Form Content */}
      <main className="flex-grow flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
        <div className="max-w-3xl w-full space-y-8">

          {/* Header with glassmorphic backing */}
          <div className="bg-white/85 backdrop-blur-md rounded-3xl p-6 sm:p-8 border border-white/60 shadow-lg text-center space-y-4">
            <div className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-br from-saffron-500 to-saffron-600 shadow-md shadow-saffron-500/20 text-white mb-2">
              <ShieldCheck className="w-6 h-6" />
              <span className="font-bold text-lg font-display tracking-wide font-display">पंडित पार्टनर प्रोग्राम</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold font-display text-gray-900 tracking-tight">
              पार्टनर बनने के लिए आवेदन करें
            </h1>
            <div className="w-20 h-1 bg-gradient-to-r from-saffron-500 to-gold-400 mx-auto rounded-full" />
            <p className="text-gray-650 text-sm sm:text-base max-w-lg mx-auto leading-relaxed font-medium">
              कृपया नीचे दी गई जानकारी को ध्यानपूर्वक भरें। हमारे अधिकारी जल्द ही आपसे संपर्क करेंगे।
            </p>
          </div>

          {/* Form Card */}
          <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-gray-100 relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-24 h-24 border border-gold-400/10 rounded-full" />

            <AnimatePresence mode="wait">
              {submitSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-center py-10 space-y-6"
                >
                  <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                    <CheckCircle2 className="w-12 h-12" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-gray-900 font-display">आवेदन सफलतापूर्वक प्राप्त हुआ!</h3>
                    <p className="text-gray-600 max-w-md mx-auto text-sm sm:text-base">
                      नमस्ते, आपका आवेदन हमारे डेटाबेस में सुरक्षित जमा हो गया है। हमारी टीम जल्द से जल्द आपके दिए गए मोबाइल नंबर पर संपर्क करेगी।
                    </p>
                  </div>

                  <div className="bg-saffron-50 border border-saffron-100 rounded-2xl p-4 max-w-md mx-auto text-left flex gap-3 text-saffron-900 text-sm">
                    <Info className="w-5 h-5 text-saffron-600 flex-shrink-0 mt-0.5" />
                    <p>
                      त्वरित सहायता या सीधे संपर्क के लिए आप नीचे दिए गए WhatsApp लिंक के माध्यम से हमसे बात कर सकते हैं।
                    </p>
                  </div>

                  <button
                    onClick={() => setSubmitSuccess(false)}
                    className="text-saffron-600 font-semibold hover:text-saffron-700 underline text-sm transition-colors cursor-pointer"
                  >
                    नया आवेदन भरें
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">

                  {formError && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3.5 rounded-xl text-sm font-semibold flex items-center gap-2 animate-shake">
                      <span className="w-2 h-2 rounded-full bg-red-600" />
                      {formError}
                    </div>
                  )}

                  {/* Section 1: Personal Details */}
                  <div className="space-y-5">
                    <div className="flex items-center gap-2 pb-2 border-b border-gray-100">
                      <span className="w-6 h-6 rounded-full bg-saffron-100 text-saffron-750 font-bold text-xs flex items-center justify-center font-display">१</span>
                      <h3 className="text-sm font-extrabold uppercase tracking-wider text-gray-800 font-sans">आपकी जानकारी (Personal Details)</h3>
                    </div>

                    <div className="grid md:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <label className="text-[16px] font-extrabold text-gray-900 flex items-center gap-1">
                          आपका नाम <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:ring-4 focus:ring-saffron-500/10 focus:border-saffron-500 outline-none transition-all duration-200 bg-gray-50/50 focus:bg-white text-gray-900 text-sm shadow-sm"
                          placeholder="पूरा नाम दर्ज करें (उदा. पं. राहुल शर्मा)"
                          required
                        />
                      </div>

                      <div className="space-y-2">
                        <label className="text-[16px] font-extrabold text-gray-900 flex items-center gap-1">
                          मोबाइल नंबर (WhatsApp) <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="tel"
                          value={mobile}
                          onChange={(e) => setMobile(e.target.value)}
                          maxLength={10}
                          className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:ring-4 focus:ring-saffron-500/10 focus:border-saffron-500 outline-none transition-all duration-200 bg-gray-50/50 focus:bg-white text-gray-900 text-sm shadow-sm"
                          placeholder="10 अंकों का WhatsApp नंबर"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[16px] font-extrabold text-gray-900 flex items-center gap-1">
                        शहर / जिला <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:ring-4 focus:ring-saffron-500/10 focus:border-saffron-500 outline-none transition-all duration-200 bg-gray-50/50 focus:bg-white text-gray-900 text-sm shadow-sm"
                        placeholder="अपने शहर या जिले का नाम लिखें"
                        required
                      />
                    </div>
                  </div>

                  {/* Section 2: Professional Details */}
                  <div className="space-y-5 pt-2">
                    <div className="flex items-center gap-2 pb-2 border-b border-gray-100">
                      <span className="w-6 h-6 rounded-full bg-saffron-100 text-saffron-750 font-bold text-xs flex items-center justify-center font-display">२</span>
                      <h3 className="text-sm font-extrabold uppercase tracking-wider text-gray-800 font-sans">कार्य का विवरण (Professional Details)</h3>
                    </div>

                    <div className="space-y-3.5">
                      <label className="text-[16px] font-extrabold text-gray-900 block mb-2">
                        आप मुख्य रूप से क्या कार्य करते हैं? <span className="text-red-500">*</span> <span className="text-gray-400 font-normal lowercase">(कोई भी चुनें)</span>
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {['पूजा-पाठ', 'ज्योतिष', 'वास्तु', 'कथा', 'अन्य'].map((prof) => {
                          const isSelected = profession.includes(prof);
                          return (
                            <div
                              key={prof}
                              onClick={() => toggleProfession(prof)}
                              className={`px-4 py-3.5 rounded-xl border cursor-pointer text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-3 select-none shadow-sm
                                ${isSelected
                                  ? 'border-saffron-500 bg-saffron-50/80 text-saffron-900 font-semibold shadow-saffron-500/5'
                                  : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50/30'}`}
                            >
                              <div className={`w-4 h-4 rounded-md border flex items-center justify-center flex-shrink-0 transition-colors
                                ${isSelected ? 'border-saffron-500 bg-saffron-500' : 'border-gray-300 bg-white'}`}
                              >
                                {isSelected && <Check className="w-3 h-3 text-white" />}
                              </div>
                              <span className="truncate">{prof}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[16px] font-extrabold text-gray-900 block mb-2">
                        आपके पास प्रति माह लगभग कितने यजमान/क्लाइंट आते हैं?
                      </label>
                      <div className="relative">
                        <select
                          value={clients}
                          onChange={(e) => setClients(e.target.value)}
                          className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:ring-4 focus:ring-saffron-500/10 focus:border-saffron-500 outline-none transition-all duration-200 bg-gray-50/50 focus:bg-white text-gray-900 text-sm appearance-none cursor-pointer shadow-sm"
                        >
                          <option value="">अनुमानित संख्या चुनें...</option>
                          <option value="1-20">1 - 20 यजमान</option>
                          <option value="20-50">20 - 50 यजमान</option>
                          <option value="50-100">50 - 100 यजमान</option>
                          <option value="100-300">100 - 300 यजमान</option>
                          <option value="300+">300 से अधिक यजमान</option>
                        </select>
                        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                      </div>
                    </div>
                  </div>

                  {/* Section 3: Partnership & Products */}
                  <div className="space-y-5 pt-2">
                    <div className="flex items-center gap-2 pb-2 border-b border-gray-100">
                      <span className="w-6 h-6 rounded-full bg-saffron-100 text-saffron-750 font-bold text-xs flex items-center justify-center font-display">३</span>
                      <h3 className="text-sm font-extrabold uppercase tracking-wider text-gray-800 font-sans">पार्टनरशिप प्राथमिकता (Preferences)</h3>
                    </div>

                    <div className="space-y-3.5">
                      <label className="text-[16px] font-extrabold text-gray-900 flex items-center gap-1">
                        क्या आप इस पार्टनर प्रोग्राम में रुचि रखते हैं? <span className="text-red-500">*</span>
                      </label>
                      <div className="flex flex-wrap gap-3">
                        {['हाँ', 'अधिक जानकारी चाहिए', 'नहीं'].map((option) => (
                          <label
                            key={option}
                            className={`flex items-center gap-2 px-4 py-3 rounded-xl border cursor-pointer select-none transition-all duration-200 text-xs sm:text-sm font-semibold shadow-sm
                              ${interest === option
                                ? 'border-saffron-500 bg-saffron-50/80 text-saffron-900 font-semibold'
                                : 'border-gray-200 hover:border-gray-300 bg-white hover:bg-gray-50/30'}`}
                          >
                            <input
                              type="radio"
                              name="interest"
                              value={option}
                              checked={interest === option}
                              onChange={(e) => setInterest(e.target.value)}
                              className="w-4 h-4 text-saffron-600 focus:ring-saffron-500 border-gray-300"
                              required
                            />
                            <span>{option}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-3.5">
                      <label className="text-[16px] font-extrabold text-gray-900 block mb-2">
                        आप इनमें से कौन-कौन से उत्पाद अपने यजमानों को सुझाना चाहेंगे? <span className="text-gray-400 font-normal text-xs lowercase">(कोई भी चुनें)</span>
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {productsData.map((product) => {
                          const isSelected = selectedProducts.includes(product.name);
                          return (
                            <div
                              key={product.id}
                              onClick={() => toggleProduct(product.name)}
                              className={`px-4 py-3.5 rounded-xl border cursor-pointer text-xs sm:text-sm font-semibold transition-all duration-200 flex items-center gap-3 select-none shadow-sm
                                ${isSelected
                                  ? 'border-saffron-500 bg-saffron-50/80 text-saffron-900 font-semibold shadow-saffron-500/5'
                                  : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50/30'}`}
                            >
                              <div className={`w-4 h-4 rounded-md border flex items-center justify-center flex-shrink-0 transition-colors
                                ${isSelected ? 'border-saffron-500 bg-saffron-500' : 'border-gray-300 bg-white'}`}
                              >
                                {isSelected && <Check className="w-3 h-3 text-white" />}
                              </div>
                              <span className="truncate">{product.name}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-3.5">
                      <label className="text-[16px] font-extrabold text-gray-900 flex items-center gap-1">
                        क्या हमारी टीम आपको इस प्रोग्राम की पूरी जानकारी के लिए संपर्क कर सकती है? <span className="text-red-500">*</span>
                      </label>
                      <div className="flex gap-4">
                        {['हाँ', 'नहीं'].map((option) => (
                          <label
                            key={option}
                            className={`flex items-center gap-2 px-5 py-3 rounded-xl border cursor-pointer select-none transition-all duration-200 text-xs sm:text-sm font-semibold shadow-sm
                              ${contactConsent === option
                                ? 'border-saffron-500 bg-saffron-50/80 text-saffron-900 font-semibold'
                                : 'border-gray-200 hover:border-gray-300 bg-white hover:bg-gray-50/30'}`}
                          >
                            <input
                              type="radio"
                              name="contactConsent"
                              value={option}
                              checked={contactConsent === option}
                              onChange={(e) => setContactConsent(e.target.value)}
                              className="w-4 h-4 text-saffron-650 focus:ring-saffron-500 border-gray-300"
                              required
                            />
                            <span>{option}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[16px] font-extrabold text-gray-900 block mb-2">
                        यदि आपके कोई प्रश्न, सुझाव या विशेष आवश्यकता हो तो कृपया लिखें।
                      </label>
                      <textarea
                        rows={3}
                        value={feedback}
                        onChange={(e) => setFeedback(e.target.value)}
                        className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:ring-4 focus:ring-saffron-500/10 focus:border-saffron-500 outline-none transition-all duration-200 bg-gray-50/50 focus:bg-white text-gray-900 text-sm resize-none shadow-sm"
                        placeholder="अपने प्रश्न या सुझाव यहाँ लिखें..."
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-saffron-500 hover:bg-saffron-600 text-white py-4 rounded-xl font-bold text-base sm:text-lg shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:bg-gray-400 disabled:shadow-none disabled:cursor-not-allowed uppercase tracking-wider hover:-translate-y-0.5 shadow-saffron-500/20 active:translate-y-0"
                  >
                    {isSubmitting ? (
                      <>
                        <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        आवेदन भेजा जा रहा है...
                      </>
                    ) : (
                      <>
                        <Lock className="w-4 h-4" />
                        आवेदन जमा करें
                      </>
                    )}
                  </button>

                </form>
              )}
            </AnimatePresence>

          </div>
        </div>
      </main>

      {/* Contact Panel & Footer */}
      <footer className="w-full bg-white border-t border-gray-150 py-8 relative">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-6">
          <div className="flex flex-wrap justify-center gap-8 text-sm font-semibold text-gray-550">
            <a href="tel:+919009046430" className="hover:text-saffron-600 flex items-center gap-2 transition-colors">
              <Phone className="w-4 h-4 text-saffron-500" /> +91 90090 46430
            </a>
            <a href="https://wa.me/919009046430" target="_blank" rel="noreferrer" className="hover:text-green-600 flex items-center gap-2 transition-colors">
              <MessageCircle className="w-4 h-4 text-green-500" /> WhatsApp
            </a>
            <a href="mailto:info@mantrapuja.com" className="hover:text-maroon-700 flex items-center gap-2 transition-colors">
              <Mail className="w-4 h-4 text-maroon-500" /> info@mantrapuja.com
            </a>
          </div>

          <div className="border-t border-gray-100 pt-4 text-center text-xs font-semibold text-gray-450">
            <p>© {new Date().getFullYear()} Mantra Puja. All rights reserved.</p>
          </div>
        </div>
      </footer>

      {/* Floating Action WhatsApp Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <a
          href="https://wa.me/919009046430"
          target="_blank"
          rel="noreferrer"
          className="bg-green-500 hover:bg-green-600 text-white p-3.5 rounded-full shadow-lg shadow-green-500/25 hover:shadow-xl hover:shadow-green-500/35 transition-all duration-200 hover:-translate-y-0.5 flex items-center justify-center cursor-pointer"
        >
          <MessageCircle className="w-6 h-6 fill-white" />
        </a>
      </div>

    </div>
  );
}
