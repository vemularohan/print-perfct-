import { CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { CORE_BENEFITS, SITE_CONFIG } from "@/data/siteConfig";

const About = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="about" className="bg-card py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-20 grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -40 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="text-sm font-semibold uppercase tracking-wider text-primary">
              About Us
            </span>
            <h2 className="mb-6 mt-2 text-3xl font-bold text-foreground sm:text-4xl">
              Custom printing for Hyderabad businesses and events
            </h2>
            <p className="mb-6 leading-relaxed text-muted-foreground">
              {SITE_CONFIG.description} Based in Hyderabad, we serve customers
              across the city and ship orders across India.
            </p>
            <p className="mb-8 leading-relaxed text-muted-foreground">
              {SITE_CONFIG.orderScale}.
            </p>
            <ul className="space-y-3">
              {CORE_BENEFITS.map((benefit, index) => (
                <motion.li
                  key={benefit}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isVisible ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-3 text-foreground"
                >
                  <CheckCircle className="h-5 w-5 shrink-0 text-primary" />
                  <span>{benefit}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="rounded-2xl bg-background p-8 shadow-elevated">
              <h3 className="mb-4 text-xl font-bold text-foreground">
                Our service area
              </h3>
              <p className="leading-relaxed text-muted-foreground">
                {SITE_CONFIG.serviceArea}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
