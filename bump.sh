#!/bin/sh
# À lancer avant chaque commit qui change app.js / style.css / index.html :
# change le numéro de version → les téléphones déjà ouverts se rechargent tout seuls.
B=$(date +%Y%m%d%H%M)
echo "$B" > version.txt
sed -i "s/const BUILD='[0-9]*'/const BUILD='$B'/" app.js
sed -i "s/app\.js?v=[0-9]*/app.js?v=$B/; s/style\.css?v=[0-9]*/style.css?v=$B/" index.html
echo "version $B"
