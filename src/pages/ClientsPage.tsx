import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import { CLIENTS, CLIENT_SECTORS, EVENTS } from "@/data/siteConfig";

const ClientsPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <section className="bg-primary py-16 text-primary-foreground">
          <div className="container-page">
            <p className="text-sm font-semibold uppercase tracking-wider opacity-80">
              Our work
            </p>
            <h1 className="mt-2 text-4xl font-bold sm:text-5xl">
              Clients and events
            </h1>
            <p className="mt-4 max-w-2xl text-primary-foreground/85">
              We provide custom printing and merchandise for organisations
              across a range of sectors and events.
            </p>
          </div>
        </section>

        <div className="container-page space-y-12 py-12">
          {CLIENT_SECTORS.map((sector, index) => (
            <section
              key={sector}
              aria-labelledby={`clients-sector-${index}`}
            >
              <h2
                id={`clients-sector-${index}`}
                className="mb-5 text-2xl font-bold"
              >
                {sector}
              </h2>
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {CLIENTS[sector].map((client) => (
                  <li
                    key={client}
                    className="rounded-xl border border-border bg-card p-4 font-medium"
                  >
                    {client}
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <section aria-labelledby="clients-events">
            <h2 id="clients-events" className="mb-5 text-2xl font-bold">
              Events and occasions
            </h2>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {EVENTS.map((event) => (
                <li
                  key={event}
                  className="rounded-xl border border-border bg-card p-4"
                >
                  {event}
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
};

export default ClientsPage;
