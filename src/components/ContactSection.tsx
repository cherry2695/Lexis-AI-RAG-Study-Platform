import { useState, type FormEvent } from 'react';
import { motion } from 'framer-motion';
import { Mail, Clock, Send, CheckCircle2, MessageSquare, ArrowRight } from 'lucide-react';

export function ContactSection() {
  const [formData, setFormData] = useState({
    fullName: '',
    workEmail: '',
    subject: 'General Inquiry',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const customEase: [number, number, number, number] = [0.16, 1, 0.3, 1];

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.workEmail.trim() || !formData.message.trim()) {
      return;
    }

    setIsSubmitting(true);
    // Simulate swift submission handling
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          fullName: '',
          workEmail: '',
          subject: 'General Inquiry',
          message: '',
        });
      }, 5000);
    }, 600);
  };

  return (
    <section
      id="contact"
      className="min-h-screen bg-black relative py-20 sm:py-24 md:py-32 px-4 sm:px-6 flex flex-col justify-center border-t border-white/[0.04]"
    >
      <div className="max-w-7xl mx-auto w-full relative z-10">
        {/* Section Header */}
        <div
          id="contact-header"
          className="text-center mb-12 sm:mb-16 max-w-3xl mx-auto px-2"
        >
          <div className="mb-4">
            <span
              id="contact-badge"
              className="text-primary text-[10px] sm:text-xs font-semibold uppercase tracking-[0.2em] border border-primary/20 px-3.5 py-1 rounded-full inline-block bg-primary/10 backdrop-blur-sm"
            >
              Contact Us
            </span>
          </div>

          <h2
            id="contact-title"
            className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-normal tracking-tight text-[#E1E0CC] leading-[1.08] mb-3"
          >
            Get in Touch with Lexis AI.
          </h2>

          <p
            id="contact-subheadline"
            className="text-primary/70 font-normal text-sm sm:text-base md:text-lg max-w-2xl mx-auto leading-relaxed"
          >
            Have questions about deployment, enterprise integration, or platform features? Our team is here to help.
          </p>
        </div>

        {/* Main Content Layout: Form & Direct Contact Info */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start max-w-6xl mx-auto">
          {/* Direct Contact Details Card (Left Column) */}
          <motion.div
            id="contact-direct-details"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.7, ease: customEase }}
            className="lg:col-span-5 bg-[#121212] rounded-3xl p-6 sm:p-8 border border-white/[0.06] flex flex-col justify-between h-full shadow-2xl space-y-8"
          >
            <div className="space-y-6">
              <div>
                <span className="text-xs font-mono uppercase tracking-widest text-primary/70 block mb-2">
                  Direct Inquiries
                </span>
                <h3
                  className="text-xl sm:text-2xl text-[#E1E0CC] font-medium tracking-tight"
                >
                  We build for sharp focus and inspired work.
                </h3>
              </div>

              <div className="space-y-4 pt-2">
                {/* Email Us */}
                <div
                  id="contact-email-card"
                  className="p-4 rounded-2xl bg-[#181818] border border-white/5 flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-primary/60 uppercase tracking-wider block font-mono">
                      Email Us
                    </span>
                    <a
                      href="mailto:chanikya955@gmail.com"
                      className="text-sm sm:text-base font-medium text-[#E1E0CC] hover:text-primary transition-colors block mt-0.5"
                    >
                      chanikya955@gmail.com
                    </a>
                  </div>
                </div>

                {/* Response Time */}
                <div
                  id="contact-response-time-card"
                  className="p-4 rounded-2xl bg-[#181818] border border-white/5 flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-primary/60 uppercase tracking-wider block font-mono">
                      Response Time
                    </span>
                    <p className="text-xs sm:text-sm text-primary/80 leading-relaxed font-light mt-0.5">
                      Typically responds within 24 business hours
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-white/[0.06] text-xs text-primary/50 font-light flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-primary/60" />
              <span>Direct engineer & architect access for enterprise deployments.</span>
            </div>
          </motion.div>

          {/* Contact Form (Right Column) */}
          <motion.div
            id="contact-form-container"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.7, ease: customEase }}
            className="lg:col-span-7 bg-[#121212] rounded-3xl p-6 sm:p-10 border border-white/[0.06] shadow-2xl"
          >
            {isSubmitted ? (
              <motion.div
                id="contact-form-success"
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="py-12 px-4 text-center flex flex-col items-center justify-center space-y-4"
              >
                <div className="w-14 h-14 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-primary">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3
                  className="text-2xl text-[#E1E0CC] font-medium tracking-tight"
                >
                  Message Sent Successfully
                </h3>
                <p className="text-sm text-primary/70 max-w-md leading-relaxed font-light">
                  Thank you for reaching out. Our engineering and support team has received your message and will respond within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="contact-full-name"
                      className="block text-xs font-mono uppercase tracking-wider text-[#E1E0CC]/80 mb-2"
                    >
                      Full Name
                    </label>
                    <input
                      id="contact-full-name"
                      type="text"
                      required
                      placeholder="A.Chanikya"
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      className="w-full bg-[#181818] border border-white/15 focus:border-primary/60 rounded-xl px-4 py-3 text-sm text-[#E1E0CC] placeholder:text-[#E1E0CC]/40 focus:outline-none focus:ring-1 focus:ring-primary/30 transition-colors"
                    />
                  </div>

                  {/* Work Email */}
                  <div>
                    <label
                      htmlFor="contact-work-email"
                      className="block text-xs font-mono uppercase tracking-wider text-[#E1E0CC]/80 mb-2"
                    >
                      Work Email
                    </label>
                    <input
                      id="contact-work-email"
                      type="email"
                      required
                      placeholder="chanikya955@gmail.com"
                      value={formData.workEmail}
                      onChange={(e) =>
                        setFormData({ ...formData, workEmail: e.target.value })
                      }
                      className="w-full bg-[#181818] border border-white/15 focus:border-primary/60 rounded-xl px-4 py-3 text-sm text-[#E1E0CC] placeholder:text-[#E1E0CC]/40 focus:outline-none focus:ring-1 focus:ring-primary/30 transition-colors"
                    />
                  </div>
                </div>

                {/* Subject Dropdown */}
                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-mono uppercase tracking-wider text-[#E1E0CC]/80 mb-2"
                  >
                    Subject
                  </label>
                  <select
                    id="contact-subject"
                    value={formData.subject}
                    onChange={(e) =>
                      setFormData({ ...formData, subject: e.target.value })
                    }
                    className="w-full bg-[#181818] border border-white/15 focus:border-primary/60 rounded-xl px-4 py-3 text-sm text-[#E1E0CC] focus:outline-none focus:ring-1 focus:ring-primary/30 transition-colors cursor-pointer"
                  >
                    <option value="General Inquiry" className="bg-[#181818] text-[#E1E0CC]">
                      General Inquiry
                    </option>
                    <option value="Feature Request" className="bg-[#181818] text-[#E1E0CC]">
                      Feature Request
                    </option>
                    <option value="Technical Support" className="bg-[#181818] text-[#E1E0CC]">
                      Technical Support
                    </option>
                    <option value="Enterprise Demo" className="bg-[#181818] text-[#E1E0CC]">
                      Enterprise Demo
                    </option>
                  </select>
                </div>

                {/* Message Field */}
                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono uppercase tracking-wider text-[#E1E0CC]/80 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    placeholder="Tell us about your project or query..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full bg-[#181818] border border-white/15 focus:border-primary/60 rounded-xl px-4 py-3 text-sm text-[#E1E0CC] placeholder:text-[#E1E0CC]/40 focus:outline-none focus:ring-1 focus:ring-primary/30 transition-colors resize-none"
                  />
                </div>

                {/* CTA Button */}
                <button
                  id="contact-submit-btn"
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 bg-primary text-black font-medium text-sm rounded-full cursor-pointer hover:bg-[#E1E0CC] transition-all flex items-center justify-center gap-2 group disabled:opacity-50"
                >
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
