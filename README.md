# 🍫 En'CAA

**Créez votre alternative faite-maison aux barres protéinées industrielles.**

En'CAA est une application web responsive conçue dans le cadre d'un **Travail Interdisciplinaire de Maturité Professionnelle (TIP)** au CPNE (2026–2027). Elle permet aux étudiants, sportifs et personnes actives de concevoir, personnaliser, sauvegarder et partager leurs propres recettes de barres protéinées — en maîtrisant leurs ingrédients, leurs allergies, leur budget et leurs apports nutritionnels.

---

## ✨ Fonctionnalités principales

L'interface est volontairement simple, ergonomique sur smartphone et articulée autour de **4 onglets** :

1. **Accueil**
   - Présentation du projet En'CAA et de sa démarche (*Meal Prep*, maîtrise de la composition, alternative économique aux barres industrielles).
   - Accès rapide vers le configurateur via le bouton **« Créer ma barre »**.

2. **Créer ma barre**
   - Interface de type site de recettes permettant de composer sa barre ingrédient par ingrédient.
   - **Gestion des allergies & substitutions** : remplacement d'ingrédients selon les intolérances ou préférences.
   - **Indicateurs en temps réel** : badge **Vegan**, compteur de **protéines (g)**, macros (glucides, lipides, kcal) et informations utiles.
   - **Ingrédients personnalisés** : ajout d'un ingrédient non prévu par le système avec saisie manuelle (poids, protéines/100g, statut Vegan).
   - **Sauvegarde locale (`localStorage`)** : enregistrement, rechargement et suppression des recettes directement dans le navigateur.
   - **Partage JSON (`encaaRecipe`)** : export et import de recettes sous forme de texte partageable.

   Exemple de format d'export :
   ```text
   encaaRecipe { "avoine": "33g", "beurre_de_cacahuete": "20g", "skyr": "50g" }
