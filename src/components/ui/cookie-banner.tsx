import { useEffect, useState } from "react";

export function CookieBanner() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    try {
      const v = localStorage.getItem("pp_cookie_consent");
      if (!v) setShow(true);
    } catch (error) {
      console.warn("Unable to read the storage notice preference.", error);
      setShow(true);
    }
  }, []);

  function accept() {
    try {
      localStorage.setItem("pp_cookie_consent", "1");
    } catch (error) {
      console.warn("Unable to save the storage notice preference.", error);
    } finally {
      setShow(false);
    }
  }

  if (!show) return null;

  return (
    <aside
      role="region"
      aria-label="Quote list storage notice"
      className="fixed left-4 right-4 bottom-6 z-50 shadow-lg rounded-lg bg-card p-4 flex items-center justify-between gap-4"
    >
      <div className="text-sm text-foreground">
        This site keeps your quote list on this device. Your enquiry only opens WhatsApp when you choose to send it.
      </div>
      <div className="flex items-center gap-2">
        <button type="button" onClick={accept} className="px-4 py-2 rounded-md bg-primary text-primary-foreground font-semibold">Got it</button>
      </div>
    </aside>
  );
}
