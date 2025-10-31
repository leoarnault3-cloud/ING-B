# ING Banking Demo

## Vue d'ensemble
Démo d'application bancaire inspirée du design ING, créée à des fins de démonstration uniquement.

## Structure du projet
- **index.html** - Page de connexion
- **dashboard.html** - Tableau de bord du compte
- **components/** - Composants React réutilisables
- **utils/** - Fonctions utilitaires (agent de chat)

## Fonctionnalités
1. **Page de connexion** avec design ING
   - Identifiants de démo: `leonel.arnault` / `Arnault@2025!Secure`
   - Envoi des credentials à Formspree (à configurer)

2. **Tableau de bord bancaire**
   - Compte bloqué: 88 600,34 €
   - Titulaire: Leonel Pierre Arnault
   - Bannière défilante d'alerte

3. **Historique des transactions**
   - 7 ans de transactions (2013-2019)
   - Filtrage par année
   - Virements, achats en magasin, paiements divers

4. **Assurances souscrites**
   - Assurance Habitation
   - Assurance Automobile
   - Assurance Vie
   - Assurance Santé

5. **Chat support client**
   - Agent IA rassurant et professionnel
   - Répond aux questions sur le déblocage du compte

## Configuration requise
- Remplacer `YOUR_FORM_ID` dans `LoginForm.js` par votre ID Formspree

## Technologies
- React 18
- TailwindCSS
- Lucide Icons
- AI Agent API (Trickle)

## Note importante
Ceci est une démo fictive à des fins de présentation uniquement.