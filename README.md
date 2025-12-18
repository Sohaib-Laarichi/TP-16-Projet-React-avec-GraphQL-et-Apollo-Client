# Gestion des Comptes et Transactions

Application web moderne de gestion de comptes bancaires et de transactions, développée avec **React**, **Apollo Client**, **GraphQL** et **Tailwind CSS**.

## 🚀 Fonctionnalités

- ✅ Création de comptes bancaires (Courant/Épargne)
- ✅ Affichage de la liste des comptes avec leurs soldes
- ✅ Ajout de transactions (Dépôt/Retrait)
- ✅ Visualisation de l'historique des transactions
- ✅ Interface utilisateur moderne et responsive
- ✅ Communication en temps réel avec une API GraphQL

## 📋 Prérequis

- **Node.js** (version 14 ou supérieure)
- **npm** ou **yarn**
- **Serveur backend GraphQL** fonctionnant sur `http://localhost:8082/graphql`

## 🛠️ Technologies utilisées

### Frontend
- **React** 19.2.3
- **Apollo Client** 4.0.11 - Client GraphQL pour React
- **GraphQL** 16.12.0
- **Tailwind CSS** 3.4.17 - Framework CSS utilitaire
- **React Scripts** 5.0.1

### Outils de développement
- **PostCSS** 8.4.49
- **Autoprefixer** 10.4.20

## 📦 Installation

1. **Cloner le projet** :
```bash
cd gestion-comptes
```

2. **Installer les dépendances** :
```bash
npm install
```

3. **Configurer le backend** :
   - Assurez-vous que le serveur GraphQL backend est en cours d'exécution sur `http://localhost:8082`
   - Le proxy est configuré dans `package.json` pour rediriger `/graphql` vers le backend

4. **Démarrer l'application** :
```bash
npm start
```

L'application sera accessible sur [http://localhost:3000](http://localhost:3000)

## 📁 Structure du projet

```
gestion-comptes/
├── public/
│   ├── index.html
│   └── ...
├── src/
│   ├── apollo/
│   │   └── client.js              # Configuration Apollo Client
│   ├── components/
│   │   ├── CompteList.js          # Liste des comptes
│   │   ├── CreateCompte.js        # Formulaire création compte
│   │   ├── TransactionForm.js     # Formulaire ajout transaction
│   │   └── TransactionList.js     # Liste des transactions
│   ├── graphql/
│   │   ├── mutations.js           # Mutations GraphQL
│   │   ├── queries.js             # Requêtes GraphQL
│   │   ├── types.js               # Énumérations
│   │   └── interfaces.js          # Interfaces TypeScript
│   ├── App.js                     # Composant principal
│   ├── App.css
│   ├── index.js
│   └── index.css                  # Styles Tailwind
├── tailwind.config.js             # Configuration Tailwind
├── postcss.config.js              # Configuration PostCSS
├── package.json
└── README.md
```

## 🔌 API GraphQL

### Schéma Backend

#### Types
```graphql
enum TypeCompte {
    COURANT
    EPARGNE
}

enum TypeTransaction {
    DEPOT
    RETRAIT
}

type Compte {
    id: ID
    solde: Float
    dateCreation: String
    type: TypeCompte
}

type Transaction {
    id: ID
    montant: Float
    date: String
    type: TypeTransaction
    compte: Compte
}
```

#### Queries
```graphql
type Query {
    allComptes: [Compte]
    compteById(id: ID): Compte
    totalSolde: SoldeStats
    compteTransactions(id: ID): [Transaction]
    allTransactions: [Transaction]
    transactionStats: TransactionStats
}
```

#### Mutations
```graphql
type Mutation {
    saveCompte(compte: CompteRequest): Compte
    addTransaction(transaction: TransactionRequest): Transaction
}
```

## 💻 Utilisation

### Créer un compte

1. Dans la section **"Créer un Compte"** (colonne gauche)
2. Saisir le solde initial
3. Sélectionner le type de compte (Courant/Épargne)
4. Cliquer sur **"Créer le compte"**

### Ajouter une transaction

1. Dans la section **"Ajouter une Transaction"** (colonne droite)
2. Sélectionner le type (Dépôt/Retrait)
3. Saisir le montant
4. Choisir le compte concerné
5. Cliquer sur **"Ajouter la transaction"**

### Visualiser les données

- **Liste des Comptes** : Affiche tous les comptes avec leur solde et date de création
- **Liste des Transactions** : Affiche l'historique complet des transactions

## 🎨 Personnalisation

### Modifier les couleurs Tailwind

Éditez `tailwind.config.js` :
```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        // Ajoutez vos couleurs personnalisées
      },
    },
  },
}
```

### Changer l'URL du backend

Modifiez `src/apollo/client.js` :
```javascript
const httpLink = createHttpLink({
  uri: '/graphql', // ou 'http://votre-backend-url/graphql'
  credentials: 'include',
});
```

## 🧪 Scripts disponibles

## 🧪 Scripts disponibles

- `npm start` - Démarre le serveur de développement (port 3000)
- `npm run build` - Crée un build de production
- `npm test` - Lance les tests
- `npm run eject` - Éjecte la configuration (irréversible)

## 🐛 Dépannage

### Erreur "Failed to fetch"
- Vérifiez que le serveur backend est démarré sur `http://localhost:8082`
- Vérifiez l'URL dans `src/apollo/client.js`
- Vérifiez le proxy dans `package.json`

### Erreur de validation GraphQL
- Assurez-vous que le schéma backend correspond aux queries/mutations du frontend
- Vérifiez les noms de champs dans `src/graphql/queries.js` et `src/graphql/mutations.js`

### Tailwind CSS ne fonctionne pas
- Vérifiez que `postcss.config.js` existe
- Assurez-vous que les directives `@tailwind` sont présentes dans `src/index.css`
- Redémarrez le serveur de développement

### Problèmes d'imports Apollo Client
- Les hooks React (`useQuery`, `useMutation`, `ApolloProvider`) doivent être importés depuis `@apollo/client/react`
- Apollo Client v4 nécessite ces imports spécifiques pour React

## 📸 Captures d'écran

L'application propose une interface moderne à deux colonnes :
- **Colonne gauche** : Création et liste des comptes
- **Colonne droite** : Ajout et historique des transactions

## 📚 En savoir plus

Pour en savoir plus sur les technologies utilisées :
- [Documentation React](https://reactjs.org/)
- [Documentation Apollo Client](https://www.apollographql.com/docs/react/)
- [Documentation Tailwind CSS](https://tailwindcss.com/docs)
- [Documentation GraphQL](https://graphql.org/learn/)

## 📝 Licence

Ce projet est un projet éducatif.

## 👥 Auteur

Dark

---


https://github.com/user-attachments/assets/970009f6-0ee0-4249-815f-9713e2addeca



**Note** : Ce projet nécessite un serveur backend GraphQL fonctionnel. Assurez-vous que le backend est configuré et accessible avant de démarrer l'application.
