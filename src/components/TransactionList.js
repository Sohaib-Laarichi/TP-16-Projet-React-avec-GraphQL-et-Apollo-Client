import React from "react";
import { useQuery } from "@apollo/client/react";
import { GET_ALL_TRANSACTIONS } from "../graphql/queries";

const TransactionList = () => {
  const { loading, error, data } = useQuery(GET_ALL_TRANSACTIONS);
  
  if (loading) return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="animate-pulse">
        <div className="h-4 bg-gray-200 rounded w-3/4 mb-4"></div>
        <div className="h-4 bg-gray-200 rounded w-1/2"></div>
      </div>
    </div>
  );
  
  if (error) return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
        Erreur : {error.message}
      </div>
    </div>
  );
  
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Liste des Transactions</h2>
      {data.allTransactions.length === 0 ? (
        <p className="text-gray-500 text-center py-4">Aucune transaction disponible</p>
      ) : (
        <div className="space-y-3 max-h-96 overflow-y-auto">
          {data.allTransactions.map((transaction) => (
            <div key={transaction.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition duration-200">
              <div className="flex justify-between items-start mb-2">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  transaction.type === 'DEPOT' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-red-100 text-red-800'
                }`}>
                  {transaction.type === 'DEPOT' ? '↑ Dépôt' : '↓ Retrait'}
                </span>
                <span className="text-xs text-gray-500">
                  {new Date(transaction.date).toLocaleDateString('fr-FR')}
                </span>
              </div>
              <div className={`text-2xl font-bold mb-2 ${
                transaction.type === 'DEPOT' ? 'text-green-600' : 'text-red-600'
              }`}>
                {transaction.type === 'DEPOT' ? '+' : '-'}{transaction.montant.toFixed(2)} €
              </div>
              <div className="text-sm text-gray-600">
                Compte: <span className="font-semibold">{transaction.compte.type}</span>
                <span className="text-gray-400 ml-2">(ID: {transaction.compte.id})</span>
              </div>
              <div className="text-xs text-gray-500 mt-1">
                Solde actuel: {transaction.compte.solde.toFixed(2)} €
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TransactionList;
