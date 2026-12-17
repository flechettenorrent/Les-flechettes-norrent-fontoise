LES FLÉCHETTES NORRENT-FONTOISE — VERSION 2.0

Utilisation immédiate : ouvrir index.html dans un navigateur. Les données restent dans ce navigateur ; exporter régulièrement la sauvegarde JSON.

Mise en ligne complète : ce projet utilise Node.js 20+ sans dépendance. Choisir un hébergeur Node avec HTTPS et stockage persistant (volume ou disque). Définir les variables d'environnement ADMIN_PASSWORD (mot de passe fort, au moins 12 caractères), ADMIN_USER (facultatif, admin par défaut), DATA_DIR (chemin du volume persistant). L'hébergeur définit normalement PORT. Commande de démarrage : npm start. Le serveur refuse de démarrer sans mot de passe. Ne pas utiliser un mot de passe de démonstration ni HTTP sur Internet.

Adresse principale / : connexion administrateur puis espace gestion. Adresse /public : résultats du tournoi en lecture seule, rafraîchis toutes les 5 secondes. La page publique ne transmet pas les paiements ou archives. Les conflits d'écriture sont signalés : un seul organisateur saisissant les résultats à la fois est recommandé. Exporter le JSON avant de recharger en cas de conflit. Le stockage sur disque doit être persistant ; sans volume, les données peuvent être perdues lors d'un redémarrage de l'hébergeur. La formule gratuite d'un hébergeur statique ne suffit pas à assurer ces fonctions serveur.

Les données du fichier local et du site hébergé sont distinctes : importer la sauvegarde JSON du fichier local pour transférer un tournoi. Le logo officiel n'a pas été fourni dans cette version : un pictogramme provisoire est utilisé ; charger le logo dans les paramètres.

Formats : individuel/doublette/triplette, poules seules, simple KO, double KO, poules + KO, poules + A/B double KO. 4 machines par défaut. Pour 4 poules complètes : A 1P1-2P4, 1P2-2P3, 1P3-2P2, 1P4-2P1. B 3P1-4P4, 3P2-4P3, 3P3-4P2, 3P4-4P1. Pour les nombres irréguliers : exemptions et croisement entre poules autant que possible. Par défaut : victoires, différence de manches, manches gagnées, confrontation directe si égalité à deux ; ordre modifiable avant lancement des tableaux. Les scores des poules sont corrigibles avant les finales, les derniers résultats des tableaux annulables en ordre inverse. Stats par nom inscrit (joueur ou équipe), pas par membre de doublette. Impression PDF par navigateur. Pas de connexion directe à DARTSLIVE. Saisie manuelle des résultats.

Les manches gagnantes se règlent avant le lancement pour les poules, les tableaux A et B et chaque grande finale. La finale décisive reprend le réglage de sa grande finale. Les formats à tableau unique utilisent les réglages A. Les anciennes sauvegardes conservent leurs valeurs communes.

Tests : npm test (270 simulations par version, formats et tailles 4–40, croisements A/B et nombre de défaites). L'interface a été testée dans Chromium à une largeur de téléphone ; serveur testé localement (authentification, révision, données privées). Pas de mise en production ni test sur téléphone Android physique.

Nombre de catégories
Dans Créer, choisir le format puis 1 (A), 2 (A/B) ou 3 (A/B/C). Le format poules uniquement ne crée aucun tableau. En KO direct, prévoir au moins deux inscrits par catégorie. Les inscrits sont répartis à tour de rôle dans les tableaux après le tirage ou selon l’ordre d’inscription.
Après les poules, le format Double KO tous qualifiés envoie tout le monde en A avec une catégorie. Avec deux catégories, les deux premiers vont en A et les autres en B. Avec trois catégories, chaque poule doit compter au moins trois inscrits. Les places sont réparties par rang (4 inscrits donnent A/A/B/C, 6 donnent A/A/B/B/C/C). Une catégorie avec un seul qualifié le déclare vainqueur sans match.
