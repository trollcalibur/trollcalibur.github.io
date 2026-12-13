---
title: "Diodes à effet oscillatoire"
description: "Faire s’allumer et s’éteindre lentement deux yeux rouges sur un grimoire ou une porte de GN : montage à LED avec un 555, schéma, valeurs des composants et intégration dans le livre."
author: "Heptameron"
rubrique: maquillage-effets-speciaux
pubDate: 2008-04-20T15:14:00+02:00
legacy:
  nodeId: 3665
  type: forum
  title: "[FICHE TECHNIQUE] Diodes à effet oscillatoire"
---
Faites-vous remarquer sur un GN en étant le magicien puissant ou bien le malheureux hobbit ayant en sa possession le livre des morts… Bon, OK, c’est juste un livre avec des yeux qui s’allument et qui s’éteignent progressivement. Du plus bel effet sur un vieux grimoire ou une porte d'entrée.

![Schéma du montage](./images/diode1.jpg)

R1 et R2 : peuvent être modifiés selon la période que vous souhaitez (1 période = allumé/éteint 1 fois).

R3 et R4 : je vous conseille 220 ohms. Diminuer cette valeur va augmenter l’intensité de la lumière, mais va diminuer la vie de la DEL.

![Sens de la DEL](./images/diode2.jpg)

D1 et D2 : deux DEL rouges ou d’une autre couleur, mais dans mes exemples j’utilise des rouges. Avec d’autres couleurs, d’autres mesures devront être faites.

![Brochage du 555](./images/diode3.jpg)

555 : circuit intégré qui sert à minuter le changement d’intensité. C’est une puce largement répandue et pas chère.

![Brochage du transistor](./images/diode4.jpg)

T1 et T2 : transistors NPN.

C1 : c’est encore une variable, celle-ci détermine le temps de charge et de décharge, ce qui va donner l’effet d’allumage progressif.

Tous les petits triangles rayés devront se rejoindre sur le montage final. Il n’y a pas grand-chose de plus à dire. Si vous avez une plaque de montage, essayez de monter ce schéma pour ensuite le souder sur une petite plaquette.

Valeurs de mon circuit :

-   R1 et R2 = 22 kΩ
-   R3 et R4 = 220 Ω
-   DEL rouge
-   C1 = 940 µF (2 condensateurs de 470 µF connectés en parallèle)
-   T1 et T2 = Transistor NPN. Pour savoir quel côté est le bon, mieux vaut essayer avant de souder.

Je réussis à avoir une oscillation de 30 sec, c’est peut-être un peu trop alors réduisez progressivement vos R1 et R2. Il ne faut pas s’impatienter, la première fois le condensateur doit se charger, alors attendez au maximum 1 minute. Si vous trouvez trop long, réduisez le condensateur ou les résistances.

Le circuit est fait pour une alimentation 6 volts par batterie (4 piles R6).

***Sens des composants :***

Le sens des résistances importe peu.
Le sens des DEL, transistor et du condensateur est important !
Pour le condensateur (C1) le côté négatif est marqué par une ligne qui part du haut jusqu’au bas. Si vous inversez cette polarité, le condensateur risque d’exploser, portez des lunettes SVP.

***Pour le livre, 2 variantes :***

Réservez-vous quelques pages à la fin du grimoire pour disposer le système.
Posez le système dans la reliure. C’est la solution la plus compliquée, mais le rendu final est excellent.
Passez les fils au travers du couvercle et amenez les yeux au bon endroit. Un peu de colle, un peu de bricolage, et vous voilà maître de votre propre livre des ténèbres !
