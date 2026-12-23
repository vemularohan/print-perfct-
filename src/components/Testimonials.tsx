import { motion } from "framer-motion";
import { TestimonialsColumn } from "@/components/ui/testimonials-columns-1";
import { TESTIMONIALS } from "@/data/siteConfig";

const testimonials = TESTIMONIALS.map((review) => ({
  text: review.text,
  image: "",
  name: review.name,
  role: `${review.rating} out of 5 stars`,
}));

const firstColumn = testimonials.slice(0, 3);
const secondColumn = testimonials.slice(3, 6);
const thirdColumn = testimonials.slice(6);

const Testimonials = () => {
  return (
    <section id="testimonials" className="relative bg-background py-20">
      <div className="container z-10 mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 1, 1] }}
          viewport={{ once: true }}
          className="mx-auto flex max-w-[540px] flex-col items-center justify-center"
        >
          <div className="rounded-lg border border-primary/30 bg-primary/10 px-4 py-1 text-sm font-medium text-primary">
            Customer feedback
          </div>
          <h2 className="mt-5 text-center text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            What customers say
          </h2>
        </motion.div>

        <div className="mt-10 flex max-h-[740px] justify-center gap-6 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)]">
          <TestimonialsColumn testimonials={firstColumn} duration={15} />
          <TestimonialsColumn
            testimonials={secondColumn}
            className="hidden md:block"
            duration={19}
          />
          <TestimonialsColumn
            testimonials={thirdColumn}
            className="hidden lg:block"
            duration={17}
          />
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
