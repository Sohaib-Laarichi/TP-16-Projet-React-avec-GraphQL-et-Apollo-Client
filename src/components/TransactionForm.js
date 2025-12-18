import React, { useState } from 'react';
import { useMutation, useQuery } from '@apollo/client/react';
import { ADD_TRANSACTION } from '../graphql/mutations';
import { GET_ALL_COMPTES, GET_ALL_TRANSACTIONS } from '../graphql/queries';

const TransactionForm = () => {
  const [type, setType] = useState('DEPOT');
  const [montant, setMontant] = useState('');
  const [compteId, setCompteId] = useState('');
  const [success, setSuccess] = useState(false);
  
  const { data: comptesData } = useQuery(GET_ALL_COMPTES);
  const [addTransaction, { loading }] = useMutation(ADD_TRANSACTION, {
    refetchQueries: [{ query: GET_ALL_TRANSACTIONS }, { query: GET_ALL_COMPTES }],
  });
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addTransaction({
        variables: {
          transaction: {
            type,
            montant: parseFloat(montant),
            compteId,
          },
        },
      });
      setMontant('');
      setType('DEPOT');
      setCompteId('');
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (error) {
      console.error('Erreur lors de la création de la transaction :', error);
    }
  };
  
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Ajouter une Transaction</h2>
      {success && (
        <div className="mb-4 p-3 bg-green-100 border border-green-400 text-green-700 rounded">
          Transaction ajoutée avec succès !
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Type de transaction
          </label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
            <option value="DEPOT">Dépôt</option>
            <option value="RETRAIT">Retrait</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Montant
          </label>
          <input
            type="number"
            step="0.01"
            value={montant}
            onChange={(e) => setMontant(e.target.value)}
            required
            placeholder="Entrez le montant"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Compte
          </label>
          <select
            value={compteId}
            onChange={(e) => setCompteId(e.target.value)}
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
            <option value="">Sélectionnez un compte</option>
            {comptesData?.allComptes.map((compte) => (
              <option key={compte.id} value={compte.id}>
                {compte.type} - {compte.solde.toFixed(2)}€ (ID: {compte.id})
              </option>
            ))}
          </select>
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed">
          {loading ? 'Ajout...' : 'Ajouter la transaction'}
        </button>
      </form>
    </div>
  );
};

export default TransactionForm;
