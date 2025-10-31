function Banner() {
  try {
    return (
      <div className="bg-yellow-400 py-3 overflow-hidden" data-name="banner" data-file="components/Banner.js">
        <div className="scrolling-banner whitespace-nowrap">
          <span className="text-[var(--text-dark)] font-semibold text-lg px-8">
            ⚠️ 10 000 euros nécessaires pour débloquer le compte
          </span>
          <span className="text-[var(--text-dark)] font-semibold text-lg px-8">
            ⚠️ 10 000 euros nécessaires pour débloquer le compte
          </span>
          <span className="text-[var(--text-dark)] font-semibold text-lg px-8">
            ⚠️ 10 000 euros nécessaires pour débloquer le compte
          </span>
        </div>
      </div>
    );
  } catch (error) {
    console.error('Banner component error:', error);
    return null;
  }
}