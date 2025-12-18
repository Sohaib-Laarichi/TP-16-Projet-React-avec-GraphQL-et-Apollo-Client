import React from "react";
import { useQuery } from "@apollo/client/react";
import { GET_ALL_COMPTES } from "../graphql/queries";

const CompteList = () => {
  const { loading, error, data } = useQuery(GET_ALL_COMPTES);
  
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
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Liste des Comptes</h2>
      {data.allComptes.length === 0 ? (
        <p className="text-gray-500 text-center py-4">Aucun compte disponible</p>
      ) : (
        <div className="space-y-4">
          {data.allComptes.map((compte) => (
            <div key={compte.id} className="border border-gray-200 rounded-lg p-4 hover:shadow-lg transition duration-200">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-semibold text-gray-500">ID: {compte.id}</span>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  compte.type === 'COURANT' 
                    ? 'bg-blue-100 text-blue-800' 
                    : 'bg-green-100 text-green-800'
                }`}>
                  {compte.type === 'COURANT' ? 'Courant' : 'Épargne'}
                </span>
              </div>
              <div className="text-3xl font-bold text-gray-800 mb-2">
                {compte.solde.toFixed(2)} €
              </div>
              <div className="text-sm text-gray-500">
                Créé le {new Date(compte.dateCreation).toLocaleDateString('fr-FR', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default CompteList;
