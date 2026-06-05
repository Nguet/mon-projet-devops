# On part d'une image officielle de Node.js
FROM node:20-alpine

# On définit le dossier de travail dans le conteneur
WORKDIR /app

# On copie notre fichier app.js dans le conteneur
COPY app.js .

# On indique que le conteneur écoutera sur le port 3001
EXPOSE 3001

# La commande pour lancer notre application
CMD ["node", "app.js"]