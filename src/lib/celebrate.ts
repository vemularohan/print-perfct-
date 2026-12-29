import { REWARD_TIERS } from "@/data/siteConfig";

const CONFETTI_COLORS = ["#A30307", "#031A3E", "#F19E0D", "#C80102", "#0D7A3E"];

export function getRewardProgress(subtotal: number) {
  const safeSubtotal = Math.max(0, subtotal);
  const maxThreshold = REWARD_TIERS[REWARD_TIERS.length - 1].threshold;
  const unlocked = REWARD_TIERS.filter((tier) => safeSubtotal >= tier.threshold);
  const nextTier = REWARD_TIERS.find((tier) => safeSubtotal < tier.threshold) ?? null;
  const remaining = nextTier ? Math.max(0, nextTier.threshold - safeSubtotal) : 0;
  const percent = Math.min(100, Math.round((safeSubtotal / maxThreshold) * 100));

  return {
    unlocked,
    currentTier: unlocked[unlocked.length - 1] ?? null,
    nextTier,
    remaining,
    percent,
    maxThreshold,
    allUnlocked: nextTier === null,
  };
}

export function getHighestTierIndex(subtotal: number) {
  let highest = -1;
  REWARD_TIERS.forEach((tier, index) => {
    if (subtotal >= tier.threshold) highest = index;
  });
  return highest;
}

export function fireConfettiBurst() {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const host = document.createElement("div");
  host.setAttribute("aria-hidden", "true");
  host.style.position = "fixed";
  host.style.inset = "0";
  host.style.pointerEvents = "none";
  host.style.overflow = "hidden";
  host.style.zIndex = "90";
  document.body.appendChild(host);

  const count = 28;
  for (let i = 0; i < count; i += 1) {
    const piece = document.createElement("span");
    const size = 6 + Math.random() * 6;
    const startX = 18 + Math.random() * 64;
    const drift = (Math.random() - 0.5) * 180;
    const delay = Math.random() * 140;
    const duration = 900 + Math.random() * 550;
    const rotate = (Math.random() > 0.5 ? 1 : -1) * (240 + Math.random() * 360);

    piece.style.position = "absolute";
    piece.style.left = `${startX}vw`;
    piece.style.top = "-12px";
    piece.style.width = `${size}px`;
    piece.style.height = `${i % 3 === 0 ? size : size * 0.55}px`;
    piece.style.borderRadius = i % 4 === 0 ? "999px" : "2px";
    piece.style.backgroundColor = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
    piece.style.willChange = "transform, opacity";
    piece.style.animation = `confetti-fall ${duration}ms cubic-bezier(0.22, 1, 0.36, 1) ${delay}ms forwards`;
    piece.style.setProperty("--confetti-drift", `${drift}px`);
    piece.style.setProperty("--confetti-rotate", `${rotate}deg`);
    host.appendChild(piece);
  }

  window.setTimeout(() => {
    host.remove();
  }, 1750);
}
