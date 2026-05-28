import type { Metadata } from 'next'
import PageHero from '@/components/ui/PageHero'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { Mail, MapPin, Instagram, Twitter } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Get in touch with the sandiego.eco team.',
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Say Hello"
        title={`Let's Talk\nSan Diego`}
        subtitle="Whether you're a business owner, a reader, or a fellow advocate — we'd love to connect."
        variant="sage"
        bgPhoto="https://images.unsplash.com/photo-1476041800959-2f6bb412c8ce?w=1920&q=85&auto=format&fit=crop"
      />

      <section className="bg-cream py-24 px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-16">
          {/* Form */}
          <div className="lg:col-span-3">
            <AnimatedSection>
              <h2 className="font-serif text-2xl text-ocean-dark mb-8">Send a Message</h2>
            </AnimatedSection>

            <AnimatedSection delay={1}>
              <form className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs text-charcoal-muted tracking-wide uppercase mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      placeholder="Your name"
                      className="w-full bg-white border border-sand-light px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/50 focus:outline-none focus:border-ocean transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-charcoal-muted tracking-wide uppercase mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      placeholder="your@email.com"
                      className="w-full bg-white border border-sand-light px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/50 focus:outline-none focus:border-ocean transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-charcoal-muted tracking-wide uppercase mb-2">
                    Subject
                  </label>
                  <select className="w-full bg-white border border-sand-light px-4 py-3 text-sm text-charcoal focus:outline-none focus:border-ocean transition-colors">
                    <option value="">Select a topic...</option>
                    <option>Submit an Eco Business</option>
                    <option>Press & Media</option>
                    <option>Partnership Enquiry</option>
                    <option>Reader Feedback</option>
                    <option>Beach Conservation</option>
                    <option>General Hello</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs text-charcoal-muted tracking-wide uppercase mb-2">
                    Message
                  </label>
                  <textarea
                    rows={6}
                    placeholder="Tell us what's on your mind..."
                    className="w-full bg-white border border-sand-light px-4 py-3 text-sm text-charcoal placeholder:text-charcoal-muted/50 focus:outline-none focus:border-ocean transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="self-start px-10 py-4 bg-sage text-white text-sm font-medium tracking-wider uppercase hover:bg-sage-dark transition-colors duration-300"
                >
                  Send Message
                </button>
              </form>
            </AnimatedSection>
          </div>

          {/* Contact info */}
          <div className="lg:col-span-2">
            <AnimatedSection delay={2}>
              <div className="bg-white p-8 border border-sand-light/60 mb-6">
                <h3 className="font-serif text-xl text-ocean-dark mb-6">Contact Details</h3>

                <div className="flex flex-col gap-5">
                  <div className="flex gap-4">
                    <Mail size={18} className="text-sage shrink-0 mt-0.5" strokeWidth={1.5} />
                    <div>
                      <p className="text-[11px] text-charcoal-muted tracking-widest uppercase mb-1">Email</p>
                      <p className="text-charcoal text-sm">hello@sandiego.eco</p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <MapPin size={18} className="text-sage shrink-0 mt-0.5" strokeWidth={1.5} />
                    <div>
                      <p className="text-[11px] text-charcoal-muted tracking-widest uppercase mb-1">
                        Location
                      </p>
                      <p className="text-charcoal text-sm">San Diego, California</p>
                      <p className="text-charcoal-muted text-xs">92101, United States</p>
                    </div>
                  </div>
                </div>

                <div className="border-t border-sand-light/60 mt-6 pt-6">
                  <p className="text-[11px] text-charcoal-muted tracking-widest uppercase mb-4">
                    Follow Along
                  </p>
                  <div className="flex gap-4">
                    {[
                      { Icon: Instagram, label: 'Instagram' },
                      { Icon: Twitter, label: 'Twitter' },
                    ].map(({ Icon, label }) => (
                      <button
                        key={label}
                        aria-label={label}
                        className="flex items-center gap-2 text-charcoal-muted hover:text-sage transition-colors text-sm"
                      >
                        <Icon size={16} strokeWidth={1.5} />
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Response time */}
              <div className="bg-sage-pale border border-sage/20 p-6">
                <p className="text-[11px] text-sage tracking-widest uppercase mb-2">
                  Response Time
                </p>
                <p className="text-charcoal text-sm leading-relaxed">
                  We reply to all messages within{' '}
                  <strong className="text-ocean-dark">2 business days</strong>. For
                  business submissions, expect a full review within 5 days.
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </>
  )
}
