import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";

const faqs = [
  {
    q: "Do you ship internationally given the weight of stone products?",
    a: "Yes, we ship worldwide. Due to the substantial weight of our pieces, we use specialist carriers experienced in handling heavy, fragile items. Shipping costs are calculated based on weight and destination — we'll provide a detailed quote before you commit. All pieces are custom-crated to ensure they arrive in perfect condition.",
  },
  {
    q: "Can stone sculptures stay outside through winter?",
    a: "Absolutely. Our outdoor pieces are crafted from naturally weather-resistant stone varieties — granite, basalt, and river stone — that have withstood millennia of exposure. We recommend elevating pieces slightly off the ground to prevent waterlogging at the base. Over time, natural weathering only adds character and depth to the stone's surface.",
  },
];

const Contact = () => (
  <Layout>
    {/* Hero */}
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <SectionHeading
          eyebrow="Get in Touch"
          title="We'd Love to Hear from You"
          description="Whether you're interested in a bespoke commission, have questions about shipping for heavier pieces, or simply want to learn more about our process — we're here. Every enquiry is handled personally by our studio team."
        />
      </div>
    </section>

    {/* Contact Details */}
    <section className="pb-24 md:pb-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            {
              icon: Mail,
              label: "Email",
              value: "hello@stonecraftatelier.com",
              sub: "We respond within 24 hours",
            },
            {
              icon: Phone,
              label: "Phone",
              value: "+44 (0) 1234 567 890",
              sub: "Mon–Fri, 9am–5pm GMT",
            },
            {
              icon: MapPin,
              label: "Studio Address",
              value: "123 River Stone Lane",
              sub: "Ashford, Kent CT24 8EU, UK",
            },
          ].map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center p-8 bg-card"
            >
              <item.icon className="w-6 h-6 mx-auto mb-4 text-accent" />
              <h3 className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-3">
                {item.label}
              </h3>
              <p className="font-display text-lg font-medium">{item.value}</p>
              <p className="text-sm text-muted-foreground mt-1">{item.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* FAQ */}
    <section className="py-24 md:py-32 bg-card">
      <div className="max-w-3xl mx-auto px-6 lg:px-12">
        <SectionHeading eyebrow="FAQ" title="Common Questions" />
        <div className="mt-16 space-y-12">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <h3 className="font-display text-xl font-medium mb-3">{faq.q}</h3>
              <p className="text-muted-foreground leading-relaxed">{faq.a}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Contact;
