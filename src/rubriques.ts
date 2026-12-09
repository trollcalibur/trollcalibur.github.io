// Rubriques des articles (décidées par Golum le 06/12/2026, « Regards sur le GN » le 09/12/2026) : 14 rubriques en 2 pôles.
// Chaque article en a une seule (champ `rubrique` du frontmatter, obligatoire : son identifiant ci-dessous).
// Pages : /rubriques/<id>/ (liste paginée), accessibles par la barre de rubriques de /blog/.

export const POLES = ['Fabriquer', 'Jouer & organiser'] as const;

export const RUBRIQUES = [
	{
		id: 'armes',
		nom: 'Armes',
		pole: 'Fabriquer',
		description: "Armes de GN en mousse et latex, arcs, arbalètes et flèches, boucliers, fourreaux, Nerf et répliques : fabrication, réparation et entretien.",
	},
	{
		id: 'armures',
		nom: 'Armures',
		pole: 'Fabriquer',
		description: 'Armures de GN en cuir, métal, skaï ou Worbla, cottes de mailles, casques et protections : patrons, forge à froid et finitions.',
	},
	{
		id: 'costumes-couture',
		nom: 'Costumes & couture',
		pole: 'Fabriquer',
		description: 'Costumes de GN : patrons faciles ou avancés, vêtements médiévaux et historiques, techniques de couture, teinture et fourrure.',
	},
	{
		id: 'travail-du-cuir',
		nom: 'Travail du cuir',
		pole: 'Fabriquer',
		description: 'Travailler le cuir pour le GN : choix du cuir, outils, couture, martelage, puis sacoches, bourses, aumônières, ceintures et chaussures.',
	},
	{
		id: 'maquillage-effets-speciaux',
		nom: 'Maquillage & effets spéciaux',
		pole: 'Fabriquer',
		description: 'Maquillage de GN, blessures et cicatrices, prothèses en latex, masques en silicone ou résine, moulage et matériaux de sculpture.',
	},
	{
		id: 'accessoires-de-jeu',
		nom: 'Accessoires de jeu',
		pole: 'Fabriquer',
		description: 'Accessoires de GN : parchemins, plumes et calligraphie, sceaux, grimoires, baguettes, serrures électroniques et objets de jeu.',
	},
	{
		id: 'camp-decors',
		nom: 'Camp & décors',
		pole: 'Fabriquer',
		description: 'Camp et décors de GN : tentes et pavillons, glacières, mobilier, cuisine de camp, nœuds et cordages, portes et grands décors.',
	},
	{
		id: 'cuisine-boissons',
		nom: 'Cuisine & boissons',
		pole: 'Fabriquer',
		description: "Recettes pour le GN : cuisine médiévale, romaine ou exotique, banquets, hydromel, bière, liqueurs, vins épicés et potions.",
	},
	{
		id: 'organiser-un-gn',
		nom: 'Organiser un GN',
		pole: 'Jouer & organiser',
		description: "Organiser un GN : budget, timing, dossier de projet, premier GN ou première murder, conseils et retours d'organisateurs.",
	},
	{
		id: 'regles-aides-de-jeu',
		nom: 'Règles & aides de jeu',
		pole: 'Jouer & organiser',
		description: 'Règles de GN, backgrounds prêts à jouer, scénarios de murder et de killer, listes de prénoms : des aides pour joueurs et orgas.',
	},
	{
		id: 'jouer-en-gn',
		nom: 'Jouer en GN',
		pole: 'Jouer & organiser',
		description: "Bien débuter et jouer en GN : check-list, foire aux questions, jargon, killer et murder expliqués, construire son personnage.",
	},
	{
		id: 'ambiance',
		nom: 'Ambiance',
		pole: 'Jouer & organiser',
		description: "Créer l'ambiance d'un GN : chants, parler médiéval, jeux d'auberge, son et musique, héraldique et blasons.",
	},
	{
		id: 'inspirations',
		nom: 'Inspirations',
		pole: 'Jouer & organiser',
		description: 'Sources d\'inspiration pour le GN : littérature fantastique et de science-fiction, romans, images et ressources à explorer.',
	},
	{
		id: 'regards-sur-le-gn',
		nom: 'Regards sur le GN',
		pole: 'Jouer & organiser',
		description: "Le GN vu par ceux qui le font : tribunes, interviews de joueurs et d'organisateurs, portraits d'associations des années 2000.",
	},
] as const satisfies readonly { id: string; nom: string; pole: (typeof POLES)[number]; description: string }[];

export type Rubrique = (typeof RUBRIQUES)[number];
export type IdRubrique = Rubrique['id'];

// Pour le schéma du contenu (z.enum)
export const IDS_RUBRIQUES = RUBRIQUES.map((r) => r.id) as unknown as [IdRubrique, ...IdRubrique[]];

export const rubrique = (id: string) => RUBRIQUES.find((r) => r.id === id)!;
export const urlRubrique = (id: string, page = 1) => (page === 1 ? `/rubriques/${id}/` : `/rubriques/${id}/page/${page}/`);
