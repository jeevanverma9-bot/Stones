import { motion } from "framer-motion";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

const SectionHeading = ({ eyebrow, title, description, align = "center" }: SectionHeadingProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.7 }}
    className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}
  >
    {eyebrow && (
      <span className="text-xs tracking-[0.3em] uppercase text-muted-foreground block mb-3">
        {eyebrow}
      </span>
    )}
    <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-medium leading-tight text-foreground">
      {title}
    </h2>
    {description && (
      <p className="mt-4 text-muted-foreground leading-relaxed text-lg">
        {description}
      </p>
    )}
  </motion.div>
);

export default SectionHeading;
