import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import gardenImage from "@/assets/garden-sanctuary.jpg";
import interiorImage from "@/assets/interior-accents.jpg";
import sculptureImage from "@/assets/product-sculpture.jpg";
import coastersImage from "@/assets/product-coasters.jpg";

const Products = () => (
  <Layout>
    {/* Hero */}
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <SectionHeading
          eyebrow="Collections"
          title="Objects That Endure"
          description="Browse our curated collections — each piece hand-carved, hand-polished, and utterly singular."
        />
      </div>
    </section>

    {/* Garden Sanctuary */}
    <section className="pb-24 md:pb-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <img
              src={gardenImage}
              alt="Zen garden with hand-carved stone sculptures and fountain"
              className="w-full aspect-square object-cover"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground block mb-3">
              Collection I
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-medium mb-6">Garden Sanctuary</h2>
            <p className="text-muted-foreground leading-relaxed text-lg mb-4">
              Transform your outdoor space into a grounded retreat. Our Garden Sanctuary collection features weather-tested stone sculptures, fountains, and ornaments designed to bring serenity and structure to courtyards, patios, and garden paths.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Each piece is carved from stone selected for its natural resilience — built to stand against the seasons while deepening in beauty over time.
            </p>
          </motion.div>
        </div>
      </div>
    </section>

    {/* Interior Accents */}
    <section className="pb-24 md:pb-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="order-2 lg:order-1"
          >
            <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground block mb-3">
              Collection II
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-medium mb-6">Interior Accents</h2>
            <p className="text-muted-foreground leading-relaxed text-lg mb-4">
              Bring the quiet weight of nature indoors. Our Interior Accents collection showcases hand-polished stone coasters, sculptural bowls, and table art pieces that add tactile luxury and organic warmth to any living space.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Smooth finishes, natural colour variations, and satisfying heft make each piece as functional as it is beautiful.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="order-1 lg:order-2"
          >
            <img
              src={interiorImage}
              alt="Polished stone bowls and accents on a wooden table"
              className="w-full aspect-square object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>

    {/* Divider */}
    <div className="max-w-7xl mx-auto px-6 lg:px-12">
      <div className="h-px bg-border" />
    </div>

    {/* Featured Products */}
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <SectionHeading eyebrow="Featured Pieces" title="From Our Studio" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-16">
          {/* Product 1 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group"
          >
            <div className="overflow-hidden aspect-square bg-card mb-6">
              <img
                src={sculptureImage}
                alt="Abstract hand-carved dark stone sculpture"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <h3 className="font-display text-xl font-medium mb-2">Meridian Form — Abstract Sculpture</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              A commanding abstract form carved from a single block of dark basalt. The Meridian's undulating curves invite the eye to trace its surface, while its substantial weight — over 12 kg — anchors it with quiet authority. Natural veining catches the light differently throughout the day, making this a living centrepiece for any living room or study.
            </p>
          </motion.div>

          {/* Product 2 */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="group"
          >
            <div className="overflow-hidden aspect-square bg-card mb-6">
              <img
                src={coastersImage}
                alt="Set of natural river stone coasters"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <h3 className="font-display text-xl font-medium mb-2">River Tide — Stone Coaster Set</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              A set of six hand-selected river stones, each smoothed by decades of flowing water and finished with a gentle hand-polish. No two coasters share the same pattern — some bear soft ochre veins, others carry traces of slate grey and moss green. Cool to the touch and deeply satisfying in the hand, they transform an everyday ritual into something grounded and intentional.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  </Layout>
);

export default Products;
