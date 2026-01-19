

Bien sûr ! Voici une version revisitée de votre documentation mobile, dans un style plus moderne et percutant, tout en préservant la précision de vos instructions techniques.

---

# 📱 KikEvent App - Documentation Mobile (Ionic 8 / Angular 20)

Bienvenue dans l'expérience mobile de KikEvent ! Plongez au cœur de notre application native, conçue avec Ionic et Capacitor pour offrir une expérience utilisateur fluide et performante sur iOS et Android.

---

## 🛠️ Stack Technique & Prérequis

Pour embarquer dans cette aventure mobile, assurez-vous que votre environnement de développement est prêt :

*   **Ionic CLI** : `^8.0.0`
*   **Capacitor** : `v8.0.1` (la passerelle vers les fonctionnalités natives)
*   **Angular** : `^20.0.0`
*   **Node.js** : `v20.x`

---

## 🏗️ Architecture du Projet Mobile : Conçue pour la Performance

Notre architecture est pensée pour maximiser la performance sur mobile et favoriser la réutilisation intelligente du code.

### 1. 📂 Core Module (`/app/core`) : Le Cœur Silencieux de l'App

C'est le moteur invisible qui alimente toute l'application.

*   **Models (`/models`)** : La représentation fidèle de vos données Spring Boot.
    *   **Point Critique** : Le typage est ici essentiel pour garantir la robustesse des réponses API. Les fichiers comme `User.model.ts` doivent être le miroir exact du backend et maintenus en parfaite synchronisation.

*   **Services (`/services`)** :
    *   **AuthService** : Le chef d'orchestre de la session utilisateur.
    *   **AppInterceptor** : Votre agent secret HTTP. Déjà configuré, il s'occupe d'attacher le token JWT à chaque appel sortant et d'intercepter les erreurs 401 pour rediriger automatiquement l'utilisateur vers la page de connexion.

### 2. 📂 Shared Module (`/app/shared`) : La Boîte à Outils Transversale

Ce module contient tous les composants et utilitaires réutilisables à travers les pages de l'application.

*   **Helpers (Les indispensables)** :
    *   `localStorage.ts` : Plus qu'un simple stockage, il utilise une encryption pour protéger les données sensibles directement sur le téléphone de l'utilisateur.
    *   `user.ts` : Votre assistant personnel. Fournit des méthodes statiques comme `UserHelper.getUserToken()` ou `isConnect()` pour connaître l'état de l'utilisateur en un clin d'œil, où que vous soyez dans le code.
    *   `toPdf.ts` : L'utilitaire malin pour la génération de documents PDF directement depuis l'app.

*   **Guards** : Les gardiens de vos pages, contrôlant finement l'accès (ex : empêcher un utilisateur non connecté d'accéder à son dashboard).

### 3. 📂 Views / Pages (`/app/views`) : Vos Pages, Votre Logique

Dans l'écosystème Ionic, une "vue" est une **Page**. Chaque page vit dans son propre dossier, contenant ses fichiers `.page.html`, `.page.scss` et `.page.ts`.

> ⭐ **Règle d'Or : L'Isolation des Services**
>
> Pour garantir une base de code saine et maintenable, chaque page métier doit posséder son propre sous-dossier `services/` pour isoler ses appels HTTP.
>
> *Exemple : `views/auth/login/services/login.service.ts`.*

---

## 🌐 Connexion à l'API Spring Boot

Les URLs de l'API sont centralisées dans `src/environments/environment.ts`.
 

---

## 🎨 Composants & UX Mobile

Des composants essentiels comme `flash-message`, `loader` et `toast` sont déjà intégrés pour fluidifier l'expérience utilisateur mobile.

> 💡 **Liberté de Design** : Considérez ces composants comme une base solide. Vous êtes encouragés à les adapter visuellement selon les retours utilisateurs ou les contraintes de design, tant que la logique de service associée est respectée. Votre toile est vierge !

---

## 🤝 Workflow Git & Développement

Pour une collaboration sans heurt et éviter les conflits, notamment sur les fichiers de configuration Ionic/Capacitor :

*   **Isolation** : La branche `main` est intouchable. Ne travaillez jamais directement dessus.
*   **Branches** : Créez une branche par fonctionnalité : `git checkout -b feature/nom-de-la-feature`.

**Commandes Clés du Développement Mobile :**

*   `ionic serve` : Pour tester rapidement dans votre navigateur.
*   `npx cap copy` : Après un `ng build`, copie les assets web dans les projets natifs iOS/Android.
*   `npx cap open android` : Ouvre le projet natif dans Android Studio pour le test sur device/émulateur.

---

## 🔐 Focus Sécurité : Nos Helpers

La sécurité n'est pas une option. Voici comment nous protégeons les données utilisateurs.

### Encryption du Stockage Local
Le fichier `shared/helpers/localStorage.ts` ne se contente pas de stocker. Il ajoute un "salt" (`KIKEVENTADMIN_LOCALSTORAGE`) avant d'encoder les données en Base64. Cette couche supplémentaire protège contre un simple scan des données stockées sur l'appareil.

### Gestion Utilisateur Simplifiée (`user.ts`)
Le `UserHelper` centralise l'accès aux informations de l'utilisateur connecté.

```typescript
// Récupérer l'ID de l'utilisateur connecté n'importe où dans l'app
const userId = UserHelper.getUserId();

// Sauvegarder les informations après un login réussi
UserHelper.saveUser(userData, token);
```

---

Prêt à créer une expérience mobile exceptionnelle ? Bon code ! 🚀