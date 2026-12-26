---
title: "Mannequin en plaques de mousse découpées au laser à partir d'une capture 3D"
description: "Fabriquer un mannequin en mousse à ses mesures : capture 3D au smartphone, patron 2D, découpe laser des plaques et assemblage à la colle néoprène."
author: "briareos"
license: "CC BY-NC-SA 4.0"
rubrique: costumes-couture
pubDate: 2026-12-26T12:00:00+01:00
vignette: ./images/11-mannequin-face.jpg
---
Dans ce tutoriel, nous allons voir comment réaliser un mannequin personnalisé à partir d'une capture 3D faite avec un smartphone, en utilisant la stéréophotogrammétrie, un logiciel de patronnage 3D/2D, et une découpeuse laser pour les plaques de mousse. Contrairement aux méthodes utilisant le tranchage de volume 3D, le résultat n'est pas un sandwich de mousse : la surface est lisse au lieu d'être crénelée et il y a moins de perte de matériaux. La méthode d'assemblage des plaques de mousse est très semblable à la méthode utilisée pour faire des « papercraft » en papier cartonné avec le logiciel Pepakura.

## Matériaux et outils nécessaires

- **Smartphone avec une bonne caméra** (ou appareil photo réflexe numérique), iPhone ou Android
- **Logiciel de photogrammétrie** (3D Scanner App pour iOS et Android, ou un équivalent)
- **Logiciel de découpe et de modélisation 3D** : Nomad (pas cher et simple) ou Blender (gratuit et compliqué) pour le nettoyage ; Sketchup, Pepakura ou [papercraft-maker.com](https://papercraft-maker.com/) pour passer de la 3D à un patron 2D
- **Plaques de mousse** : mousse EVA ou mousse polyéthylène (PE ou plastazote), d'une épaisseur de 10 mm, densité 27 à 40 kg/m³
- **Découpeuse laser** (la puissance importe peu, car la mousse se découpe même avec des lasers peu puissants, mais plus la surface de travail est importante, mieux c'est)
- **Adhésif pour assembler les plaques** : colle néoprène liquide avec solvant, en tube de préférence, 3 tubes de 125 ml environ
- Quelques ml d'acétone ménager

## 1. Capture 3D de la silhouette

### 1.1 Préparation

Il faut 2 personnes : le photographe et le modèle.

- Choisissez un endroit bien éclairé : une grande pièce sans obstacles, avec un éclairage par plafonnier type dalle LED ou tubes UV, ou photographiez en extérieur, lorsque le soleil est au plus haut (si le soleil est masqué par des nuages, c'est mieux).
- Placez le sujet (ou vous-même) dans une position neutre et stable, bras décollés du corps, jambes légèrement écartées. Mesurez avec une toise la taille du sujet (du pied au sommet de la tête), pour avoir une référence pour l'échelle plus tard.
- Un fond uniforme n'est pas obligatoire, mais évitez tout objet en mouvement autour du sujet (feuillage qui bouge, animaux, personnes à l'arrière-plan...).
- Choisissez des vêtements collants très proches du corps... si possible, la prise sera optimale en sous-vêtements ou avec une catsuit.

### 1.2 Capture en stéréophotogrammétrie

- Ouvrez votre application de photogrammétrie (3D Scanner App ou une autre équivalente). On peut choisir un déclenchement manuel ou automatique (choisir une photo par seconde). 3D Scanner App propose plusieurs modes de scan 3D : la stéréophotogrammétrie est le mode le plus efficace pour un corps humain entier et surtout il fonctionne avec n'importe quel smartphone, même ceux qui n'ont pas de lidar intégré.
- Demandez au sujet photographié de se tenir parfaitement immobile, de fermer les yeux et de respirer de façon superficielle pendant toutes les prises de vue.
- Prenez une série de photos du sujet (au moins 50 à 100 photos pour un bon rendu), en couvrant tous les angles. La trajectoire de l'appareil doit suivre une spirale descendante autour du sujet (sans changement de sens) et doit rester entre 1 m et 50 cm autour du sujet. L'appareil photo passe progressivement d'une prise de vue en plongée au niveau du sommet du crâne à des prises de vue en tenant l'appareil verticalement pour le bas du corps. Attention que le photographe ne projette pas son ombre sur le modèle pendant les prises de vue.
- 3D Scanner App propose d'effectuer le calcul qui transforme les photos en modèle 3D selon 3 modes :
  - **sur le smartphone** : en particulier avec des modèles anciens ou bas de gamme, le résultat est long et moins bon ;
  - **sur un serveur distant** : les photos sont envoyées à l'entreprise gérant 3D Scanner App et les calculs effectués par des serveurs puissants, avant d'être renvoyés sur l'application. Ce service est payant (les 10 premiers essais sont gratuits, quelques dizaines de centimes pour les générations suivantes) ;
  - **sur un ordinateur (Mac uniquement)** : dans mon cas, j'ai téléchargé le logiciel 3D Scanner App pour macOS sur mon ordinateur pour y faire le traitement des photos, mais c'est possible seulement si on a un Mac. Ce mode de traitement permet d'avoir une bonne puissance de calcul et permet de choisir de prendre les photos avec son smartphone ou un autre appareil photo numérique.
- Vérifiez le modèle 3D généré : il n'est pas rare que la captation 3D échoue (bug imprévu, le modèle a bougé ou le décor a bougé, certaines photos sont floues, il y a trop de photos ou pas assez de photos...). Le plus simple est de recommencer. On peut également tenter d'enlever les photos qui posent problème et relancer la génération.
- Une fois le modèle 3D obtenu, nettoyez tout ce qui ne concerne pas le corps humain visé : sol, mur, artefacts... Une fonction dans 3D Scanner App permet de cleaner le modèle 3D de son décor.

![Modèle 3D d'une personne en vêtements collants dans 3D Scanner App, avant nettoyage du sol](./images/01-capture-3d.jpg)

### 1.3 Exportation du modèle 3D

- Exportez le fichier au format .STL (le mappage photo ne nous sert à rien et augmente inutilement le poids du fichier).
- Nettoyez le modèle 3D en STL pour enlever les artefacts (trous éventuels, le sol autour des pieds) et simplifier la géométrie si nécessaire. Le logiciel Blender permet de le faire et est gratuit... mais c'est un logiciel compliqué à utiliser si on débute avec. Je préfère utiliser l'appli Nomad sur tablette, plus intuitive.
- Grâce à la mesure de la taille effectuée avant les photos, vérifiez que le modèle généré est à la bonne échelle : le cas échéant, redimensionnez pour mettre votre modèle 3D à taille réelle.

![Modèle 3D du corps en trois versions, du maillage le plus dense au plus simplifié](./images/02-simplification-maillage.jpg)

## 2. Transformation du modèle 3D en patron 2D

### 2.1 Importation dans le logiciel de patronnage

Importez le modèle 3D au format STL dans un logiciel capable de transformer un modèle 3D en patron 2D :

- **Pepakura Designer** est un logiciel très performant dédié à cet usage... mais il est payant (40 $) et ne fonctionne que sur Windows.

![Page d'accueil de Pepakura Designer : voiture en 3D et son patron à plat](./images/03-pepakura-designer.jpg)

- **[papercraft-maker.com](https://papercraft-maker.com/)** est un autre très bon logiciel : c'est un logiciel en ligne, donc qui fonctionne sur tous les OS, très intuitif, et obtenir un patron 2D ne coûte que quelques centimes.

![Écran d'accueil du logiciel en ligne PaperMaker](./images/04-papermaker.jpg)

- **Sketchup 2017**, version gratuite, et sa fonction « Unwrap and Flatten Faces » : personnellement, c'est ce que je préfère utiliser... c'est gratuit et je suis rodé à ce vieux logiciel... mais c'est moins ergonomique que les 2 précédents logiciels.

Quel que soit le logiciel choisi, la découpe du patron nécessite une intervention manuelle, pour découper « virtuellement » le modèle 3D en morceaux, que le logiciel va aplatir sous la forme d'un patron en 2 dimensions. Le nombre de morceaux composant un corps humain est variable selon que l'on a plus ou moins simplifié le modèle en termes de nombre de facettes. Il est néanmoins difficile de faire moins de 100 pièces. Comptez 1 à 2 minutes de travail par pièce : ça prend minimum 2 h pour aplatir un modèle 3D de corps humain.

Quel que soit le logiciel, le plus simple est d'exporter le patron 2D obtenu au format .SVG : c'est un format de tracé vectoriel universel reconnu par la plupart des logiciels pilotant une découpe laser.

![Une pièce du patron 2D mise à plat](./images/05-piece-du-patron.png)

### 2.2 Découpe des pièces

Importez vos pièces au format SVG sur le logiciel qui contrôle votre découpeuse laser (un logiciel générique comme LightBurn ou LaserWeb, ou un logiciel propriétaire spécifique à votre machine). Les pièces doivent être placées pour réduire au maximum les pertes de mousse entre les pièces (chutes), du moins si vous voulez réduire la dépense de mousse.

Un corps humain fait environ 2 m² de surface... mais du fait des chutes inévitables, comptez environ 3 m² de mousse pour le reproduire : ce chiffre peut varier selon la taille et la corpulence. Notez qu'il est possible de disposer à l'avance les pièces du patron sur un logiciel vectoriel comme Inkscape (gratuit) : ça prend du temps, mais ça permet de vérifier la surface de mousse nécessaire avec précision.

![Pièces du patron imbriquées pour limiter les chutes de mousse](./images/06-imbrication-des-pieces.png)

Testez le réglage optimal pour découper votre mousse sur votre machine, sur des chutes de mousse. À titre d'exemple, mes réglages :

| Paramètre | Valeur |
|---|---|
| Mousse | polyéthylène (PE) noire, 10 mm d'épaisseur, 30 kg/m³ |
| Découpeuse laser | 100 W |
| Fréquence | 1000 Hz |
| Vitesse | 48 mm/s |
| Puissance | 55 % de la puissance max. |
| Air assist | indispensable |

Notez qu'on peut tout à fait découper manuellement la mousse avec une lame de scalpel, après avoir imprimé le patron sur papier... mais une découpeuse laser mettra 15 min alors qu'un humain 3 jours.

## 3. Assemblage du mannequin

### 3.1 Assemblage des tranches

Repérez les pièces se collant entre elles en vous aidant du logiciel ayant découpé le patron (l'interface change selon le logiciel : ici j'ai mis 2 exemples, avec le logiciel Pepakura Viewer et le logiciel Sketchup).

![Casque en 3D et pièces de son patron à plat dans Pepakura Viewer](./images/07-reperage-pepakura.jpg)

![Partie du modèle en facettes colorées et ses pièces à plat dans Sketchup](./images/08-reperage-sketchup.jpg)

- La colle néoprène demande un coup de main pour arriver à l'utiliser de façon optimale : il faut encoller le bord des pièces en mousse pour les assembler, mais avant de presser les 2 bords ensemble, il faut attendre que la colle ait séché (si la colle est froide ou poisseuse, elle n'est pas assez sèche). Mettez une couche de colle fine, en la lissant tant qu'elle est liquide : une couche épaisse n'est pas plus solide et augmente le délai de séchage. Vous pouvez encoller 3 ou 4 pièces d'avance, mais évitez d'encoller plus de pièces en une fois... si la colle néoprène a séché trop longtemps (une demi-heure), elle pourrait avoir du mal à coller correctement.
- Pressez fortement l'une sur l'autre les surfaces encollées : l'adhésion est immédiate, attention d'avoir positionné correctement les pièces à coller du 1er coup, l'ajustement n'est plus possible.
- En cas d'erreur, il est possible de décoller la néoprène en passant un coton-tige imbibé d'acétone sur le collage : il faut retirer la colle, attendre que l'acétone se soit évaporé, puis remettre de l'acétone.
- La colle chaude est utilisable à la place de la colle néoprène, mais en cas d'erreur, le décollage n'est pas possible.
- Le collage est long, surtout à cause de la durée de séchage de la colle néoprène : comptez une vingtaine d'heures pour assembler un corps entier pour une personne seule. Le temps est drastiquement réduit en travaillant à la chaîne à plusieurs.

![Tête, torse, bras et jambes du mannequin assemblés séparément](./images/09-elements-assembles.jpg)

![Bassin et jambes du mannequin assemblés, structure creuse visible](./images/10-jambes-assemblees.jpg)

Exemple de mannequin (le mannequin des photos précédentes n'est pas encore fini) :

![Mannequin en mousse entièrement assemblé, vu de face](./images/11-mannequin-face.jpg)

![Mannequin en mousse entièrement assemblé, vu de profil](./images/12-mannequin-profil.jpg)

### 3.2 Finitions

Optionnel : peindre ou recouvrir le mannequin de carrés de tissu encollés pour améliorer son apparence et sa durabilité. Les peintures utilisables sont l'acrylique élastomère (Sikafill 100) ou la colle polyvinylique D3 (pour extérieur).

![Seau de Sikafill 100](./images/13-sikafill-100.jpg)

![Flacon de colle vinylique D3](./images/14-colle-vinylique-d3.jpg)

## Résultat final

À la fin de ce tutoriel, vous aurez un mannequin en mousse, très léger (500 g environ avant peinture), découpé avec précision à partir d'une capture 3D, qui peut être utilisé pour le design de vêtements, la sculpture, ou simplement pour disposer de faux cadavres aux dimensions réalistes. Notez que le résultat est imperméable et imputrescible (compatible avec l'extérieur). La structure est creuse et autoportante : il est possible de la lester avec un peu de sable versé dans les pieds pour améliorer la stabilité.

## Conseils supplémentaires

- **Précision des captures** : pour un rendu optimal, utilisez des appareils avec une bonne résolution de caméra, et un bon éclairage pour réduire les ombres et reflets.
- **Logiciels alternatifs** : des applications mobiles comme Polycam, Scann3D ou Trnio permettent des captures rapides.
- **Méthode alternative sans photo ni smartphone** : [makehumancommunity.org](https://www.makehumancommunity.org/) propose gratuitement une extension pour Blender (il y a aussi des sites commerciaux payants qui proposent la même chose en ligne) : des modèles humains 3D basés sur les mensurations anatomiques (taille, hauteur d'entrejambe, tour de poitrine...) dans des poses diverses... ça évite de devoir cleaner le modèle 3D, mais il faut s'astreindre à des prises de mesures minutieuses.

Voilà ! Ce processus vous permettra de créer un mannequin personnalisé et précis en utilisant des technologies accessibles.
