function Header() {
  try {
    const handleLogout = () => {
      window.location.href = 'index.html';
    };

    return (
      <header className="bg-[var(--secondary-color)] text-white py-4 shadow-md" data-name="header" data-file="components/Header.js">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <img src="https://app.trickle.so/storage/public/images/usr_16b6f14730000001/165116bd-a121-4fc4-a462-71590e78b5ec.jpeg" alt="ING Logo" className="h-10 object-contain" />
          </div>

          <nav className="flex items-center gap-6">
            <a href="#" className="hover:text-[var(--primary-color)] transition-colors">Mes comptes</a>
            <a href="#" className="hover:text-[var(--primary-color)] transition-colors">Virements</a>
            <a href="#" className="hover:text-[var(--primary-color)] transition-colors">Services</a>
            <button onClick={handleLogout} className="flex items-center gap-2 hover:text-[var(--primary-color)] transition-colors">
              <div className="icon-log-out text-lg"></div>
              <span>Déconnexion</span>
            </button>
          </nav>
        </div>
      </header>
    );
  } catch (error) {
    console.error('Header component error:', error);
    return null;
  }
}