import { motion } from "framer-motion";
import Layout from "@/components/Layout";
import SectionHeading from "@/components/SectionHeading";
import aboutImage from "@/assets/about-craftsmanship.jpg";

const About = () => (
  <Layout>
    {/* Hero */}
    <section className="py-24 md:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <SectionHeading
          eyebrow="Our Story"
          title="Born from Earth, Shaped with Patience"
        />
      </div>
    </section>

    {/* Story */}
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
              src={aboutImage}
              alt="Artisan hands carving natural stone"
              className="w-full aspect-[4/3] object-cover"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <h3 className="font-display text-2xl font-medium mb-6">The Craft Behind Every Curve</h3>
            <div className="space-y-5 text-muted-foreground leading-relaxed">
              <p>
                It begins with the search. Our artisans travel to riverbeds, quarries, and coastal outcrops to find stones with the right density, grain, and character. They read the material the way a poet reads language — intuitively, respectfully, knowing that every fracture line tells a story.
              </p>
              <p>
                Back in the studio, the carving begins — not with haste, but with the kind of patience that only handwork demands. Each chisel stroke is deliberate. Each polished surface is revealed slowly, layer by layer, until the stone's hidden luminosity emerges. There are no shortcuts. No moulds. No mass production.
              </p>
              <p>
                What remains are pieces defined by their "perfect imperfections" — the slight asymmetry of a hand-shaped edge, the organic undulation of a polished bowl, the weight of a sculpture that feels rooted to the earth. These are objects that carry the memory of their making, and they bring that quiet, grounded energy into every space they inhabit.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>

    {/* Sustainability */}
    <section className="py-24 md:py-32 bg-card">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground block mb-3">
              Ethically Sourced
            </span>
            <h2 className="font-display text-3xl md:text-4xl font-medium mb-6">
              Rooted in Responsibility
            </h2>
            <p className="text-muted-foreground leading-relaxed text-lg">
              Every stone we use is naturally sourced from sustainable sites — river deposits, reclaimed quarry stone, and coastal materials gathered with minimal environmental impact. We never extract from protected areas. Our commitment is simple: take only what the earth freely offers, and shape it with the respect it deserves. When you bring a Stonecraft piece into your home, you're choosing a product that honours its origin.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  </Layout>
);

export default About;
