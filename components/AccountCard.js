function AccountCard() {
  try {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6" data-name="account-card" data-file="components/AccountCard.js">
        <div className="flex items-start justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-[var(--text-dark)] mb-2">Compte Courant</h2>
            <p className="text-gray-600">Titulaire: Leonel Pierre Arnault</p>
            <p className="text-sm text-gray-500">FR76 1234 5678 9012 3456 7890 123</p>
          </div>
          <div className="px-4 py-2 bg-red-100 text-red-700 rounded-full font-semibold flex items-center gap-2">
            <div className="icon-lock text-lg"></div>
            <span>Bloqué</span>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-6">
          <div className="flex justify-between items-end mb-4">
            <div>
              <p className="text-sm text-gray-600 mb-1">Solde disponible</p>
              <p className="text-4xl font-bold text-[var(--text-dark)]">88 600,34 €</p>
            </div>
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
              <div className="icon-wallet text-2xl text-gray-600"></div>
            </div>
          </div>

          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mt-6">
            <div className="flex items-start gap-3">
              <div className="icon-alert-circle text-xl text-red-600 mt-0.5"></div>
              <div>
                <h3 className="font-semibold text-red-800 mb-1">Compte temporairement bloqué</h3>
                <p className="text-sm text-red-700">
                  Votre compte est actuellement bloqué pour des raisons de sécurité. 
                  Un paiement de 10 000 euros est requis pour le débloquer. 
                  Veuillez contacter notre service client pour plus d'informations.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-200">
          <button className="flex flex-col items-center gap-2 p-4 rounded hover:bg-gray-50 transition-colors opacity-50 cursor-not-allowed">
            <div className="icon-send text-xl text-gray-400"></div>
            <span className="text-sm text-gray-400">Virement</span>
          </button>
          <button className="flex flex-col items-center gap-2 p-4 rounded hover:bg-gray-50 transition-colors opacity-50 cursor-not-allowed">
            <div className="icon-credit-card text-xl text-gray-400"></div>
            <span className="text-sm text-gray-400">Paiement</span>
          </button>
          <button className="flex flex-col items-center gap-2 p-4 rounded hover:bg-gray-50 transition-colors opacity-50 cursor-not-allowed">
            <div className="icon-download text-xl text-gray-400"></div>
            <span className="text-sm text-gray-400">Relevé</span>
          </button>
        </div>
      </div>
    );
  } catch (error) {
    console.error('AccountCard component error:', error);
    return null;
  }
}