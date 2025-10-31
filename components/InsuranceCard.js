function InsuranceCard() {
  try {
    const insurances = [
      { name: 'Assurance Habitation', premium: '45.00', coverage: '150 000', icon: 'home', color: 'blue' },
      { name: 'Assurance Automobile', premium: '89.50', coverage: '50 000', icon: 'car', color: 'green' },
      { name: 'Assurance Vie', premium: '120.00', coverage: '250 000', icon: 'heart-pulse', color: 'red' },
      { name: 'Assurance Santé', premium: '95.00', coverage: 'Illimité', icon: 'shield-plus', color: 'purple' }
    ];

    return (
      <div className="bg-white rounded-lg shadow-lg p-6" data-name="insurance-card" data-file="components/InsuranceCard.js">
        <h2 className="text-2xl font-bold text-[var(--text-dark)] mb-6">Mes Assurances</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {insurances.map((ins, idx) => (
            <div key={idx} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 bg-${ins.color}-100 rounded-full flex items-center justify-center`}>
                    <div className={`icon-${ins.icon} text-xl text-${ins.color}-600`}></div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[var(--text-dark)]">{ins.name}</h3>
                    <p className="text-sm text-gray-500">Active</p>
                  </div>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Cotisation mensuelle:</span>
                  <span className="font-medium">{ins.premium} €</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Couverture:</span>
                  <span className="font-medium">{ins.coverage} €</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  } catch (error) {
    console.error('InsuranceCard component error:', error);
    return null;
  }
}