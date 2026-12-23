import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { CLIENTS, CLIENT_SECTORS, EVENTS } from "@/data/siteConfig";

const Clients = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="clients" className="overflow-hidden bg-card py-20">
      <div className="container-page">
        <motion.div
          ref={ref}
          className="mb-10 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="text-sm font-semibold uppercase tracking-wider text-primary">
            Clients and events
          </span>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
            Organisations we serve
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Suriyan Prints works with organisations across corporate, education,
            healthcare, government, and sports sectors.
          </p>
        </motion.div>

        <div className="grid gap-8 md:grid-cols-2">
          {CLIENT_SECTORS.map((sector, index) => (
            <section key={sector} aria-labelledby={`client-sector-${index}`}>
              <h3 id={`client-sector-${index}`} className="mb-3 text-lg font-bold">
                {sector}
              </h3>
              <ul className="flex flex-wrap gap-2">
                {CLIENTS[sector].map((client) => (
                  <li
                    key={client}
                    className="rounded-lg border border-border bg-background px-3 py-2 text-sm font-medium"
                  >
                    {client}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <section className="mt-10 border-t border-border pt-8" aria-labelledby="events-served">
          <h3 id="events-served" className="text-lg font-bold">Events and occasions</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {EVENTS.map((event) => (
              <li key={event} className="rounded-full bg-muted px-3 py-1.5 text-sm">
                {event}
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-8 text-center">
          <Link to="/clients">
            <Button size="lg" className="gap-2">
              View clients and events
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Clients;
