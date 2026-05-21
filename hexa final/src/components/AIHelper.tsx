import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, Sparkles } from 'lucide-react';

interface Message {
  from: 'bot' | 'user';
  text: string;
}

const quickReplies = ['Pricing?', 'Services?', 'Booking info?', 'Contact details?', 'Tech stack?', 'Timeline?'];

// Comprehensive knowledge base
const knowledge: Array<{ keywords: string[]; response: string }> = [
  // Pricing
  {
    keywords: ['price', 'pricing', 'cost', 'how much', 'rate', 'budget', 'affordable', 'expensive', 'cheap', 'investment', 'fee', 'charge', 'quote'],
    response: '💰 Our pricing is transparent and tailored to your needs:\n\n• **Web Development:** Starting at $3,000 (Starter) up to custom Enterprise plans\n• **E-Commerce:** From $5,000 (up to 50 products) to custom solutions\n• **SEO Optimization:** $800–$4,500/month depending on scope\n• **Managed Hosting:** $49–$399/month\n• **Brand Identity:** $2,500–$12,000\n\nVisit our Services page for full pricing details, or book a free consultation for a custom quote!'
  },
  // Services overview
  {
    keywords: ['service', 'offer', 'what do you', 'what can', 'help with', 'provide', 'do you do', 'capabilities'],
    response: '🚀 We offer 5 core services:\n\n1. **Web Development** — Custom websites with React, Next.js, Vue\n2. **E-Commerce Solutions** — Online stores with payment integration\n3. **SEO Optimization** — Data-driven strategies for organic growth\n4. **Managed Hosting** — 99.99% uptime with 24/7 monitoring\n5. **Brand Identity** — Logo design, brand guidelines & visual systems\n\nClick on Services in the menu to explore each in detail!'
  },
  // Booking
  {
    keywords: ['book', 'schedule', 'consult', 'appointment', 'meeting', 'call', 'session', 'availability', 'available', 'slot', 'calendar'],
    response: '📅 Booking is easy!\n\n1. Go to our **Booking** page\n2. Pick a date & time that works for you\n3. Choose the service you\'re interested in\n4. Fill in your details\n\nConsultations are **free** and last 30 minutes. We\'ll discuss your project goals and create a tailored roadmap. We respond within 24 hours!'
  },
  // Contact
  {
    keywords: ['contact', 'email', 'phone', 'reach', 'talk', 'message', 'get in touch', 'write', 'call us'],
    response: '📬 Here\'s how to reach us:\n\n• **Email:** hello@hexahelm.com\n• **Phone:** +1 (555) 123-4567\n• **Hours:** Mon–Fri, 9 AM – 6 PM EST\n• **Location:** Remote-first, serving clients worldwide\n\nYou can also use the Contact page form — we respond within 24 hours!'
  },
  // Tech stack
  {
    keywords: ['tech', 'stack', 'technology', 'framework', 'react', 'next', 'vue', 'angular', 'wordpress', 'tools', 'language', 'platform'],
    response: '⚡ Our modern tech stack includes:\n\n• **Frontend:** React, Next.js, Vue.js, TypeScript\n• **Styling:** Tailwind CSS, CSS-in-JS, Framer Motion\n• **Backend:** Node.js, Python, serverless\n• **CMS:** Headless CMS (Sanity, Strapi, Contentful)\n• **E-Commerce:** Shopify, WooCommerce, custom solutions\n• **Hosting:** AWS, Vercel, Netlify, custom VPS\n\nWe pick the best stack for YOUR specific needs!'
  },
  // Timeline
  {
    keywords: ['timeline', 'how long', 'duration', 'time', 'deadline', 'turnaround', 'delivery', 'when', 'fast', 'quick', 'speed'],
    response: '⏱️ Typical project timelines:\n\n• **Simple Website (5 pages):** 2–3 weeks\n• **Complex Website (15+ pages):** 4–8 weeks\n• **E-Commerce Store:** 6–12 weeks\n• **Brand Identity:** 3–5 weeks\n• **SEO Results:** 3–6 months for significant improvement\n\nTimelines depend on scope and complexity. Book a consultation and we\'ll give you an accurate estimate!'
  },
  // Process
  {
    keywords: ['process', 'methodology', 'workflow', 'how do you work', 'approach', 'steps', 'phases', 'agile'],
    response: '🔄 Our proven 6-step process:\n\n1. **Discovery** — Understand your goals & requirements\n2. **Design** — Wireframes, mockups & UI/UX design\n3. **Development** — Clean, maintainable code\n4. **Testing** — Cross-browser & device testing\n5. **Launch** — Deployment & optimization\n6. **Support** — Ongoing maintenance & updates\n\nEach phase involves close collaboration with you!'
  },
  // Portfolio / Previous work
  {
    keywords: ['portfolio', 'previous', 'example', 'work', 'case study', 'project', 'client', 'past', 'showcase', 'sample'],
    response: '🏆 We\'ve delivered 150+ successful projects!\n\nOur clients include companies like NovaTech, Bloom Studio, and VertexLabs. Our work has resulted in:\n\n• 340% conversion rate increases\n• Sub-second page load times\n• 99.99% uptime across all hosted sites\n\nBook a consultation and we\'ll share relevant case studies for your industry!'
  },
  // Hosting
  {
    keywords: ['hosting', 'server', 'uptime', 'ssl', 'cdn', 'backup', 'domain', 'deploy', 'infrastructure'],
    response: '🖥️ Our Managed Hosting includes:\n\n• **99.99% uptime** guarantee\n• **Free SSL** certificates\n• **Daily automated backups**\n• **Global CDN** for fast loading worldwide\n• **DDoS protection** & security monitoring\n• **24/7 proactive monitoring**\n\nPlans start at just $49/month. Visit our Services page for details!'
  },
  // SEO
  {
    keywords: ['seo', 'search', 'google', 'ranking', 'organic', 'traffic', 'keyword', 'visibility', 'optimization'],
    response: '📈 Our SEO services include:\n\n• **Technical SEO** audit & implementation\n• **Keyword research** & content strategy\n• **On-page optimization** for every page\n• **Link building** & outreach campaigns\n• **Local SEO** for location-based businesses\n• **Monthly reporting** with actionable insights\n\nPlans range from $800/mo (Basic) to $4,500/mo (Agency). Results typically show within 3–6 months!'
  },
  // E-commerce
  {
    keywords: ['ecommerce', 'e-commerce', 'shop', 'store', 'online store', 'sell', 'payment', 'checkout', 'product', 'shopify', 'woocommerce', 'cart'],
    response: '🛒 Our E-Commerce solutions include:\n\n• **Custom online stores** or Shopify/WooCommerce\n• **Secure payment** gateway integration (Stripe, PayPal, etc.)\n• **Inventory management** system\n• **Mobile-optimized** shopping experience\n• **Product recommendations** engine\n• **Multi-currency** support\n\nStarting at $5,000 for up to 50 products. Let\'s build your dream store!'
  },
  // Branding
  {
    keywords: ['brand', 'logo', 'identity', 'design', 'visual', 'color', 'typography', 'guideline', 'creative'],
    response: '🎨 Our Brand Identity service covers:\n\n• **Logo design** with multiple variations\n• **Color palette** & typography system\n• **Brand guidelines** document\n• **Social media kit** (covers, templates)\n• **Business card** & stationery design\n• **Brand strategy** consultation\n\nPackages range from $2,500 (Essential) to $12,000 (Premium with motion graphics & video)!'
  },
  // Support & maintenance
  {
    keywords: ['support', 'maintenance', 'update', 'bug', 'fix', 'issue', 'help', 'after launch', 'warranty', 'ongoing'],
    response: '🛡️ Post-launch support:\n\n• **30 days free** bug fixes after launch\n• **Ongoing maintenance** plans available\n• **Priority support** for hosting clients\n• **Content updates** & feature additions\n• **Performance monitoring** & optimization\n\nWe don\'t disappear after launch — we\'re your long-term partner!'
  },
  // Payment
  {
    keywords: ['payment', 'pay', 'installment', 'deposit', 'invoice', 'billing', 'credit card', 'method'],
    response: '💳 Payment is flexible:\n\n• **50% deposit** to start, 50% on completion\n• **Milestone payments** for larger projects\n• **Monthly billing** for ongoing services (SEO, hosting)\n• We accept **credit cards, bank transfer, and PayPal**\n\nAll payments are invoiced professionally with clear breakdowns.'
  },
  // Greetings
  {
    keywords: ['hello', 'hi', 'hey', 'good morning', 'good afternoon', 'good evening', 'howdy', 'greetings', 'sup', 'yo'],
    response: 'Hey there! 👋 Welcome to Hexa Helm! I\'m here to help with any questions about our services, pricing, or booking process. What would you like to know?'
  },
  // Thanks
  {
    keywords: ['thank', 'thanks', 'appreciate', 'helpful', 'great', 'awesome', 'perfect', 'cool', 'nice'],
    response: 'You\'re welcome! 😊 Glad I could help. If you have any more questions, feel free to ask. You can also book a free consultation or visit our Contact page to reach our team directly!'
  },
  // Who are you
  {
    keywords: ['who are you', 'what are you', 'are you ai', 'are you real', 'bot', 'assistant', 'your name'],
    response: '🤖 I\'m the Hexa Helm virtual assistant! I\'m here to answer your questions about our services, pricing, process, and more. For complex inquiries, I recommend booking a free consultation with our human team!'
  },
  // Location / Remote
  {
    keywords: ['where', 'location', 'based', 'office', 'country', 'city', 'remote', 'local', 'international'],
    response: '🌍 We\'re a **remote-first** company!\n\n• We work with clients **worldwide**\n• We accommodate **all time zones** for meetings\n• Communication via Slack, Zoom, or your preferred tool\n• Available Mon–Fri, 9 AM – 6 PM EST\n\nDistance is never a barrier to great work!'
  },
  // Revision / Changes
  {
    keywords: ['revision', 'change', 'modify', 'edit', 'feedback', 'iteration', 'redo', 'adjust'],
    response: '🔄 Revisions are part of our process!\n\n• **2–3 rounds of revisions** included in every project\n• We collaborate closely during design phase\n• Changes during development are handled via agile sprints\n• Additional revisions beyond scope are billed hourly\n\nWe don\'t stop until you\'re 100% happy!'
  },
];

function getBotResponse(input: string): string {
  const lower = input.toLowerCase().trim();

  // Find the best matching response
  let bestMatch: { score: number; response: string } = { score: 0, response: '' };

  for (const entry of knowledge) {
    let score = 0;
    for (const keyword of entry.keywords) {
      if (lower.includes(keyword)) {
        score += keyword.length; // longer keyword matches = more relevant
      }
    }
    if (score > bestMatch.score) {
      bestMatch = { score, response: entry.response };
    }
  }

  if (bestMatch.score > 0) {
    return bestMatch.response;
  }

  return "I appreciate your question! While I might not have the specific answer you're looking for, our team definitely can help. Here's what you can do:\n\n• 📋 Visit our **Services** page for detailed info\n• 📅 **Book a free consultation** for personalized advice\n• 📬 Use the **Contact** page to send us a message\n\nOr try asking me about pricing, services, timeline, tech stack, or our process!";
}

// Simple markdown-like rendering
function renderText(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="font-semibold">{part.slice(2, -2)}</strong>;
    }
    return <span key={i}>{part}</span>;
  });
}

export default function AIHelper() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { from: 'bot', text: 'Hi there! 👋 Welcome to Hexa Helm. I can help with pricing, services, booking, timelines, tech stack, and more. What would you like to know?' },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEnd = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEnd.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const send = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { from: 'user', text: text.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    setTimeout(() => {
      const botMsg: Message = { from: 'bot', text: getBotResponse(text) };
      setIsTyping(false);
      setMessages((prev) => [...prev, botMsg]);
    }, 800 + Math.random() * 600);
  };

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={() => setOpen(!open)}
        className={`fixed bottom-6 right-6 z-[60] w-14 h-14 rounded-full shadow-xl flex items-center justify-center transition-all duration-300 ${
          open ? 'bg-navy rotate-90 scale-90' : 'bg-blue hover:bg-blue-hover hover:scale-110 animate-glow'
        }`}
        aria-label="Toggle chat"
      >
        {open ? <X size={22} className="text-white" /> : <MessageCircle size={22} className="text-white" />}
      </button>

      {/* Chat Window */}
      {open && (
        <div className="fixed bottom-24 right-6 z-[60] w-[380px] max-w-[calc(100vw-3rem)] rounded-2xl shadow-2xl flex flex-col animate-fade-in-up overflow-hidden"
          style={{
            maxHeight: 'min(560px, calc(100vh - 8rem))',
            backgroundColor: '#FFFFFF',
            border: '1px solid #E5E7EB',
          }}
        >
          {/* Header */}
          <div style={{ backgroundColor: '#0F172A' }} className="px-5 py-4 flex items-center gap-3">
            <div className="w-9 h-9 rounded-full flex items-center justify-center relative" style={{ backgroundColor: 'rgba(37, 99, 235, 0.2)' }}>
              <Bot size={18} className="text-blue" />
              <span className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-green-400 rounded-full" style={{ border: '2px solid #0F172A' }} />
            </div>
            <div className="flex-1">
              <p className="text-white font-heading font-semibold text-sm flex items-center gap-1.5">
                Hexa Helm Assistant
                <Sparkles size={12} className="text-yellow-400" />
              </p>
              <p style={{ color: '#9CA3AF' }} className="text-xs">Online — replies instantly</p>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 min-h-0" style={{ backgroundColor: '#FFFFFF' }}>
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className="max-w-[85%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-line"
                  style={
                    msg.from === 'user'
                      ? { backgroundColor: '#2563EB', color: '#FFFFFF', borderBottomRightRadius: '6px' }
                      : { backgroundColor: '#F1F5F9', color: '#1E293B', borderBottomLeftRadius: '6px' }
                  }
                >
                  {msg.from === 'bot' ? renderText(msg.text) : msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="px-4 py-3 rounded-2xl flex items-center gap-1.5" style={{ backgroundColor: '#F1F5F9', borderBottomLeftRadius: '6px' }}>
                  <span className="w-2 h-2 rounded-full animate-bounce" style={{ backgroundColor: '#94A3B8', animationDelay: '0ms' }} />
                  <span className="w-2 h-2 rounded-full animate-bounce" style={{ backgroundColor: '#94A3B8', animationDelay: '150ms' }} />
                  <span className="w-2 h-2 rounded-full animate-bounce" style={{ backgroundColor: '#94A3B8', animationDelay: '300ms' }} />
                </div>
              </div>
            )}
            <div ref={messagesEnd} />
          </div>

          {/* Quick replies */}
          {messages.length <= 2 && (
            <div className="px-4 pb-2 flex flex-wrap gap-1.5" style={{ backgroundColor: '#FFFFFF' }}>
              {quickReplies.map((qr) => (
                <button
                  key={qr}
                  onClick={() => send(qr)}
                  className="px-3 py-1.5 text-xs font-medium rounded-full hover:bg-blue hover:text-white transition-colors"
                  style={{ color: '#2563EB', backgroundColor: '#DBEAFE' }}
                >
                  {qr}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="px-4 py-3 flex items-center gap-2" style={{ borderTop: '1px solid #E5E7EB', backgroundColor: '#FFFFFF' }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && send(input)}
              placeholder="Ask me anything..."
              className="flex-1 text-sm rounded-lg px-3 py-2.5 outline-none focus:ring-2 focus:ring-blue/30"
              style={{ backgroundColor: '#F8FAFC', color: '#1E293B' }}
            />
            <button
              onClick={() => send(input)}
              disabled={!input.trim()}
              className="w-9 h-9 rounded-lg bg-blue text-white flex items-center justify-center hover:bg-blue-hover transition-colors disabled:opacity-40"
              aria-label="Send"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
