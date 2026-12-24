/**
 * Flat monochrome architectural grid background.
 * Zero gradients, zero blurs, zero scroll listeners.
 */
export function BotanicalAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
    >
      <div className="absolute inset-0 bg-botanical-grid" />
    </div>
  );
}
