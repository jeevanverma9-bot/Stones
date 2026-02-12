import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import heroImage from "@/assets/hero-stone.jpg";
import gardenImage from "@/assets/garden-sanctuary.jpg";
import interiorImage from "@/assets/interior-accents.jpg";

const features = [
  {
    title: "Uniquely Veined",
    text: "No two stones are alike. Each piece carries its own geological story — intricate veining, mineral deposits, and color gradients formed over millennia. Your sculpture is a one-of-a-kind testament to the earth's artistry.",
  },
  {
    title: "Weather-Resistant",
    text: "Crafted from naturally resilient stone, our outdoor pieces are built to endure. Rain, frost, and sun only deepen the character of each surface, ensuring your garden art ages with grace.",
  },
  {
    title: "Hand-Polished",
    text: "Every curve and contour is refined by hand. Our artisans spend hours polishing each piece to reveal the stone's hidden luminosity — a warmth that only the human touch can uncover.",
  },
];

const Index = () => (
  <Layout>
    {/* Hero */}
    <section className="relative h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Hand-carved stone sculpture in warm sunlight"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-foreground/40" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="max-w-2xl"
        >
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-medium text-primary-foreground leading-[1.1] mb-6">
            Carved by Time,<br />Shaped by Hand
          </h1>
          <p className="text-primary-foreground/80 text-lg md:text-xl leading-relaxed mb-8 max-w-lg">
            Where raw earth meets refined design — handcrafted stone pieces that bring the permanence of nature into your home.
          </p>
          <Link
            to="/products"
            className="inline-block bg-primary-foreground text-foreground px-8 py-4 text-sm tracking-widest uppercase font-medium hover:bg-primary-foreground/90 transition-colors"
          >
            Explore the Collection
          </Link>
        </motion.div>
      </div>
    </section>

    {/* Welcome */}
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <SectionHeading
          eyebrow="Welcome"
          title="The Art of Living Stone"
          description="Step into a world where ancient material meets contemporary craft. Each piece in our collection is hand-selected, hand-carved, and hand-polished — created for those who believe that beauty should endure. Discover sculptures, garden ornaments, and interior accents that transform spaces with quiet, grounded elegance."
        />
      </div>
    </section>

    {/* Features */}
    <section className="py-16 md:py-24 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <SectionHeading eyebrow="Why Stonecraft" title="Nature's Finest, Refined" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-16">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="text-center"
            >
              <div className="w-12 h-px bg-accent mx-auto mb-6" />
              <h3 className="font-display text-xl font-medium mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed text-sm">{feature.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

    {/* Collections Preview */}
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <SectionHeading eyebrow="Collections" title="Two Worlds, One Craft" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
          {[
            {
              image: gardenImage,
              title: "Garden Sanctuary",
              alt: "Zen garden with stone sculptures",
            },
            {
              image: interiorImage,
              title: "Interior Accents",
              alt: "Polished stone bowls on wooden table",
            },
          ].map((col, i) => (
            <motion.div
              key={col.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
            >
              <Link to="/products" className="group block relative overflow-hidden aspect-[4/3]">
                <img
                  src={col.image}
                  alt={col.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-foreground/30 group-hover:bg-foreground/40 transition-colors duration-500" />
                <div className="absolute inset-0 flex items-end p-8">
                  <h3 className="font-display text-2xl md:text-3xl text-primary-foreground font-medium">
                    {col.title}
                  </h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </Layout>
);

export default Index;
