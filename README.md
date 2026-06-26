# 🕹️ Neon Catch - Mobile Arcade Game

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/fr/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/fr/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/fr/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

**Neon Catch** est un jeu d'arcade d'adresse au style rétro-futuriste, entièrement optimisé pour les écrans tactiles des appareils mobiles (smartphones et tablettes). Le but est simple : déplacez votre plateforme pour attraper un maximum d'orbes d'énergie descendante afin de faire exploser votre score et vos combos !



## 📱 Aperçu des Fonctionnalités

* **Gameplay Tactile Fluide :** Contrôles réactifs basés sur les événements `touchstart` et `touchmove`.
* **Système de Combo :** Multipliez vos points (jusqu'à x5) en attrapant les objets consécutivement sans faire d'erreur.
* **3 Modes de Difficulté :** Facile, Normal et Hardcore (ajustement de la vitesse et de la fréquence d'apparition).
* **Sauvegarde Persistante :** Votre meilleur score (*Highscore*) est sauvegardé localement sur votre téléphone via l'API `localStorage`.
* **Immersion Mobile :** Gestion des vibrations haptiques lors des impacts et prise en compte des encoches d'écrans récents (*Safe Area Notches*).



## 📐 Architecture du Code

Le projet a été développé en suivant une **séparation stricte des responsabilités (separation of concerns)**, ce qui rend le code propre, lisible et facilement maintenable :

* **`index.html` (Structure) :** Gère uniquement le squelette du jeu, les fenêtres modales (paramètres, tutoriel), l'affichage tête haute (HUD) et le Splash Screen de chargement.
* **`style.css` (Design & Présentation) :** Gère l'identité visuelle "Neon/Cyberpunk", les animations fluides, la réactivité mobile et le blocage des défilements parasites (`touch-action: none`).
* **`script.js` (Logique & Données) :** Pilote la boucle de jeu principale (`requestAnimationFrame`), la physique des collisions (AABB), l'état de la partie, les options et la gestion du stockage.



## 🚀 Comment y jouer ?

### En local (sur PC ou Mobile)
1. Téléchargez ou clonez ce dépôt sur votre machine :
   ```bash
   git clone [https://github.com/VOTRE_NOM_UTILISATEUR/neon-catch-game.git](https://github.com/VOTRE_NOM_UTILISATEUR/neon-catch-game.git)