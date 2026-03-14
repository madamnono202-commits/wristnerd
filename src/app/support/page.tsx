"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, Send, Phone, Mail, MapPin, Clock } from "lucide-react";

const faqs = [
  {
    question: "What is WristNerd?",
    answer: "WristNerd is an independent smartwatch review and comparison site. We use AI-powered analysis to help you find the perfect watch and the best deal from trusted retailers.",
  },
  {
    question: "How does WristNerd make money?",
    answer: "We earn affiliate commissions when you purchase through our links, at no extra cost to you. This allows us to provide free, unbiased reviews and comparisons for all smartwatches.",
  },
  {
    question: "Are your reviews unbiased?",
    answer: "Absolutely. Our editorial team follows strict guidelines to ensure honest, data-driven reviews. Our AI analyzes thousands of user reviews and expert opinions. Affiliate partnerships never influence our ratings or recommendations.",
  },
  {
    question: "Is my watch water resistant?",
    answer: "Water resistance varies by model. Most of our watches are rated at 5 ATM (50m), suitable for swimming. The Apex Ultra Pro and Trail Master GPS are rated at 10 ATM (100m). Check the product specifications for your specific model.",
  },
  {
    question: "How does the AI recommendation system work?",
    answer: "Our AI analyzes your browsing history, preferences, health goals, and activity patterns to suggest the most suitable watches. The more you interact with our platform, the more personalized your recommendations become.",
  },
  {
    question: "How do I purchase a watch through WristNerd?",
    answer: "Click the 'View Deal' button on any product page to be redirected to a trusted retailer. You'll complete your purchase directly with them, and all returns and warranty claims are handled by the retailer.",
  },
  {
    question: "How do you choose which watches to review?",
    answer: "We review the most popular and innovative smartwatches on the market. Our AI also identifies trending models and emerging brands that our readers are most interested in.",
  },
  {
    question: "Can I suggest a watch for review?",
    answer: "Yes! Use the contact form below to suggest watches you'd like us to review. We prioritize community requests and are always looking for new models to evaluate.",
  },
];

export default function SupportPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="bg-primary-dark text-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-4xl font-bold">Support Center</h1>
          <p className="mt-2 text-white/60">We&apos;re here to help. Find answers or get in touch with our team.</p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        {/* Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {[
            { icon: Phone, title: "Call Us", info: "+1 (800) 555-0199", sub: "Mon-Fri, 9am-6pm EST" },
            { icon: Mail, title: "Email", info: "hello@wristnerd.com", sub: "Response within 24 hours" },
            { icon: MapPin, title: "Visit Us", info: "123 Tech Avenue", sub: "San Francisco, CA 94102" },
            { icon: Clock, title: "Business Hours", info: "Mon-Fri: 9am-6pm", sub: "Sat: 10am-4pm EST" },
          ].map((item) => (
            <div key={item.title} className="rounded-xl border border-card-border p-5 text-center hover:shadow-md transition-shadow">
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-lg bg-accent-blue/10 text-accent-blue mb-3">
                <item.icon className="h-5 w-5" />
              </div>
              <h3 className="font-heading text-sm font-semibold text-primary-dark">{item.title}</h3>
              <p className="mt-1 text-sm text-primary-dark font-medium">{item.info}</p>
              <p className="text-xs text-secondary-light">{item.sub}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* FAQ */}
          <div>
            <h2 className="font-heading text-2xl font-bold text-primary-dark mb-6">Frequently Asked Questions</h2>
            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <div key={i} className="rounded-xl border border-card-border overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between p-4 text-left hover:bg-gray-50 transition-colors"
                  >
                    <span className="text-sm font-semibold text-primary-dark pr-4">{faq.question}</span>
                    {openFaq === i ? (
                      <ChevronUp className="h-4 w-4 text-accent-blue shrink-0" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-secondary-light shrink-0" />
                    )}
                  </button>
                  {openFaq === i && (
                    <div className="px-4 pb-4">
                      <p className="text-sm text-secondary leading-relaxed">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h2 className="font-heading text-2xl font-bold text-primary-dark mb-6">Contact Us</h2>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                alert("Thank you for your message! We will get back to you within 24 hours.");
                setFormData({ name: "", email: "", subject: "", message: "" });
              }}
              className="space-y-4"
            >
              <div>
                <label className="block text-sm font-medium text-primary-dark mb-1">Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full rounded-lg border border-card-border px-4 py-2.5 text-sm focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-primary-dark mb-1">Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full rounded-lg border border-card-border px-4 py-2.5 text-sm focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-primary-dark mb-1">Subject</label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full rounded-lg border border-card-border px-4 py-2.5 text-sm focus:outline-none focus:border-accent-blue"
                >
                  <option value="">Select a subject</option>
                  <option value="review">Review Request</option>
                  <option value="feedback">Feedback</option>
                  <option value="affiliate">Affiliate Partnership</option>
                  <option value="technical">Technical Issue</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-primary-dark mb-1">Message</label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full rounded-lg border border-card-border px-4 py-2.5 text-sm focus:outline-none focus:border-accent-blue focus:ring-1 focus:ring-accent-blue resize-none"
                  placeholder="How can we help you?"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-accent-blue px-6 py-3 font-heading text-sm font-semibold text-white hover:bg-accent-blue-hover transition-colors shadow-[0_4px_12px_var(--btn-shadow)]"
              >
                <Send className="h-4 w-4" /> Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Warranty & Returns */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="rounded-2xl bg-gray-50 p-8">
            <h3 className="font-heading text-xl font-bold text-primary-dark mb-4">Our Review Process</h3>
            <ul className="space-y-3 text-sm text-secondary">
              <li className="flex items-start gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-blue mt-1.5 shrink-0" />
                AI-powered analysis of thousands of user reviews
              </li>
              <li className="flex items-start gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-blue mt-1.5 shrink-0" />
                Expert hands-on testing and evaluation
              </li>
              <li className="flex items-start gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-blue mt-1.5 shrink-0" />
                Side-by-side spec comparisons
              </li>
              <li className="flex items-start gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-blue mt-1.5 shrink-0" />
                Daily price tracking across top retailers
              </li>
            </ul>
          </div>
          <div className="rounded-2xl bg-gray-50 p-8">
            <h3 className="font-heading text-xl font-bold text-primary-dark mb-4">Affiliate Disclosure</h3>
            <ul className="space-y-3 text-sm text-secondary">
              <li className="flex items-start gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-green mt-1.5 shrink-0" />
                We earn commissions from qualifying purchases
              </li>
              <li className="flex items-start gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-green mt-1.5 shrink-0" />
                You never pay more through our links
              </li>
              <li className="flex items-start gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-green mt-1.5 shrink-0" />
                All purchases and returns are handled by the retailer
              </li>
              <li className="flex items-start gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-green mt-1.5 shrink-0" />
                Our reviews and ratings are never influenced by affiliate partnerships
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
