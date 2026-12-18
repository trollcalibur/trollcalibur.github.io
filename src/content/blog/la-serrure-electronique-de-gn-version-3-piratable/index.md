---
title: "la serrure électronique de GN - version 3 \"piratable\""
description: "Rendre une serrure électronique de GN piratable par les joueurs : contacts à fiches jack, interrupteurs reed et aimant, ou nappe IDE reliés à l'Arduino."
author: "Mathurin"
rubrique: accessoires-de-jeu
serie: serrure-electronique
pubDate: 2017-01-26T21:28:00+01:00
legacy:
  nodeId: 8142
  type: article
  title: "la serrure électronique de GN - version 3 \"piratable\""
vignette: "./images/schema1redim.png"
---
Voila, suite au tuto serrure 2 ([https://trollcalibur.github.io/blog/la-serrure-electronique-de-gn-version-2/](/blog/la-serrure-electronique-de-gn-version-2/)), vous avez une ribambelle de serrure sur votre GN ! C’est chouette, mais vos joueurs n’en n’ont jamais assez et les plus roublards voudraient bien pouvoir se la jouer agent 007 et ouvrir les serrures sans en avoir le code...

Dans cet article, je vous explique comment tirer partie de l’arduino et ajouter de l’interactivité sur une serrure de GN. En gros, donner la possibilité aux joueurs de “pirater” une serrure électronique, le tout de manière simple et avec un minimum d’ajout sur le circuit.

Pour rappel, les connexions à l'arduino se font ainsi :

anode led verte + resistance -> pin D11

anode led rouge+ resistance -> pin D12

anode buzzer -> pin D10

les cathodes (-) des 2 LED et du bueezer sont reliées à la masse (pin GND)

keypad -> pin D2 à D9 en respectant l'ordre du schéma, cad la broche la plus à gauche du clavier sur la pin D9 de l'arduino, jusque la broche la pkus à droite du clavir qui va se connecter à la broche D2 de l'arduino.

le fil noir (-) de la pile va sur une des pin GND (ground ou masse) de l'arduino

le fils rouge (+) de la pile + interrupteur va sur la pin Vin de l'arduino (et pas la pin 5 v !!)

Pour ça, on utilise les entrées/sorties de l’arduino encore libres, les broches A0 à A5. On va se contenter des broches A0, A1 et A2, les 3 autres serviront pour autre chose plus tard. On programme ces broches en sortie et on vient lire leur état régulièrement dans le programme de la serrure. Quand une de ces broches est reliés à la masse du montage, l’état de la sortie change et le programme en tient compte. Quand les 3 broches sont reliées à la masse, la serrure s’ouvre (ou se ferme si elle était déjà ouverte)

Au niveau du montage, on reste sur celui vu précédemment avec quelques ajouts. Par sécurité, on protège les broches d’un court-circuit avec une diode
on relie un fil électrique à chacune de ces diodes (sur le schéma ci-dessous, les fils orange, gris & vert en bas)
on relie 3 fils à la masse du montage (en noir sur le schéma)

![Schéma de câblage de la serrure : Arduino Nano, clavier, LED, buzzer, pile et trois diodes](./images/schema1redim.png)

Ensuite, il suffit de provoquer un contact entre un des fils orange, gris & vert et la masse pour que la serrure détecte le changement. Dans ce cas, la serrure beep une fois pour confirmer le changement d’état. Quand les 3 fils sont à la masse :-) , la serrure s’ouvre (ou se ferme).

J’ai utilisé 3 broches dans ce montage, mais vous pouvez facilement n’en utiliser qu’une ou deux en reliant les autres à la masse directement. Par exemple

![Schéma avec une seule broche piratable via diode, les deux autres reliées à la masse](./images/schema2_0.png)

A partir de là, il n’y a plus qu’à mettre en place le système “physique” pour provoquer le contact ! Ca pourrait être de simple interrupteurs, mais ce serait trop facile… J’aime bien faire suer un peu mes joueurs. Du coup je vous propose 3 systèmes différents basés sur ce principe

mon prototype ressemble à ça :

![Prototype câblé : Arduino, clavier en boîtier, buzzer, pile 9 V et plaque d'essai](./images/prototype.jpg)

1/
il vous faut des fiches et des prises jack audio mono. En 6.35 mm c’est plus gros et plus pratique mais ca marchera aussi bien avec des jack 3.5 mm mono ou stéréo. Vous reliez une des broches à une patte de la prise (la partie femelle), la masse à l’autre patte. Sur la fiche (la  partie mâle), vous connectez les 2 pattes ensemble avec un bout de fil. En insérant le jack dans la prise, le contact se crée

![Prise jack femelle câblée et fiche mâle aux pattes reliées par un fil](./images/jack2.png)

Vous répétez l’opération 1, 2 ou 3 en fonction de la difficulté que vous voulez pour votre serrure et c’est tout bon. Vous pouvez aussi mélanger les différents types de connecteurs, jack 6.35 mm ou 3.5 mm, des fiches RCA, XLR, des connecteurs molex d’alim de PC, des connecteurs de batterie lipo de modélisme… Bref, ce n’est pas les possibilités qui manquent et ça peut créer du jeu en obligeant vos joueurs à trouver le bon connecteur pour pirater une serrure.

voila ce que ca donne sur mon prototype

![Prise jack reliée à la plaque d'essai du prototype](./images/jack3.png)

2/
on utilise des interrupteurs reed. Ce sont des petites capsule de verre sensible aux champs magnétiques. Il suffit d’approcher un aimant (du style néodyme ou strong magnet) pour que le reed se ferme. Parfait pour nos serrures. Vous soudez un reed entre chaque fils et la masse.

![Schéma des trois interrupteurs reed câblés entre les diodes et la masse](./images/reed3.png)

Les reeds sont assez fragile, protégez les dans du scotch ou de la thermo-colle par ex. il ne reste plus qu’à coller les reeds sur le boîtier de la serrure, à différents endroits. Vos joueurs devront baladez un aimant sur la serrure pour activer les reeds. Quand la serrure beep, un reed a été activé !

un reed cablé et un autre cablé et protégé

![Reed soudé au bout d'un fil, et un autre protégé par une gaine](./images/reed2.png)

le test du prototype avec 2 reeds

![Test du prototype avec deux reeds reliés à la plaque d'essai](./images/reed.png)

3/
On fait un peu plus retors mais tout aussi simple à mettre en oeuvre. Cette fois, on recycle une vieille nappe IDE ou SCSI pour figurer la partie piratage. Ca ressemble à ça, une série de fils qui composent la nappe et des connecteurs :

![Nappe informatique grise avec ses connecteurs](./images/34313.jpg)

il suffit de connecter 3 brins de la nappe aux broches A0, A1 & A2 de l’arduino et 3 autres brins à la masse. Avec des “strap” dupont ou des simples morceaux de fils dénudé, vos joueurs doivent relier les bons trous du connecteur (broche A0, A1 & A2  + une masse)

![Nappe reliée à la plaque d'essai, fils dupont branchés dans le connecteur](./images/nappe.png)

en détail :

![Gros plan sur les fils dupont enfoncés dans les trous du connecteur de nappe](./images/nappe2.png)

Ne reste plus qu'à ranger la nappe dans la serrure avec un système pour y accéder, voire de simplement la laisser dépasser en dessous de la serrure.

A dispo pour vos questions !

**Fichiers joints :**

-   [SerrureGN\_3.ino](/images/legacy/8142/serrureGN_3.ino) (15.01 Ko)
-   [schema2.png](/images/legacy/8142/schema2_0.png) (77.49 Ko)
-   [schema1redim.png](/images/legacy/8142/schema1redim.png) (184.88 Ko)
-   [jack2.png](/images/legacy/8142/jack2.png) (132.17 Ko)
-   [jack3.png](/images/legacy/8142/jack3.png) (302.36 Ko)
-   [reed.png](/images/legacy/8142/reed.png) (315.09 Ko)
-   [reed2.png](/images/legacy/8142/reed2.png) (236.16 Ko)
-   [34313.jpg](/images/legacy/8142/34313.jpg) (11.65 Ko)
-   [nappe.png](/images/legacy/8142/nappe.png) (236.54 Ko)
-   [nappe2.png](/images/legacy/8142/nappe2.png) (271.85 Ko)
-   [prototype.jpg](/images/legacy/8142/prototype.jpg) (70.8 Ko)
-   [reed3.png](/images/legacy/8142/reed3.png) (88.63 Ko)
