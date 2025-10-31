function TransactionHistory() {
  try {
    const [selectedYear, setSelectedYear] = React.useState('2019');
    const [filteredTransactions, setFilteredTransactions] = React.useState([]);

    React.useEffect(() => {
      const filtered = transactionData.filter(t => t.date.startsWith(selectedYear));
      setFilteredTransactions(filtered);
    }, [selectedYear]);

    const years = ['2019', '2018', '2017', '2016', '2015', '2014', '2013'];

    return (
      <div className="bg-white rounded-lg shadow-lg p-6" data-name="transaction-history" data-file="components/TransactionHistory.js">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-[var(--text-dark)]">Historique des transactions</h2>
          <select 
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
          >
            {years.map(year => (
              <option key={year} value={year}>{year}</option>
            ))}
          </select>
        </div>

        <div className="space-y-3 max-h-96 overflow-y-auto">
          {filteredTransactions.map((transaction, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 border border-gray-200 rounded hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  transaction.type === 'debit' ? 'bg-red-100' : 'bg-green-100'
                }`}>
                  <div className={`icon-${transaction.icon} text-lg ${
                    transaction.type === 'debit' ? 'text-red-600' : 'text-green-600'
                  }`}></div>
                </div>
                <div>
                  <p className="font-medium text-[var(--text-dark)]">{transaction.description}</p>
                  <p className="text-sm text-gray-500">{transaction.date}</p>
                </div>
              </div>
              <p className={`font-semibold ${
                transaction.type === 'debit' ? 'text-red-600' : 'text-green-600'
              }`}>
                {transaction.type === 'debit' ? '-' : '+'}{transaction.amount.toLocaleString('fr-FR')} €
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  } catch (error) {
    console.error('TransactionHistory component error:', error);
    return null;
  }
}