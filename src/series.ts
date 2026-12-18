// Séries d'articles : articles qui se suivent (parties, versions, déclinaisons d'un même auteur).
// Un article en fait partie par le champ `serie` de son frontmatter (identifiant ci-dessous).
// Ordre dans la série : date de publication, puis titre. Un identifiant inconnu fait échouer la construction.
// Affichage : encadré « Série … » sous le titre de chaque article de la série (src/components/EncadreSerie.astro).

export const SERIES = [
	{ id: 'bible-du-cuir', nom: 'La Bible du Cuir' },
	{ id: 'serrure-electronique', nom: 'La serrure électronique de GN' },
	{ id: 'ceinture-fourre-tout', nom: 'La ceinture fourre-tout' },
	{ id: 'armes-gurglash', nom: 'Les armes façon Gurglash' },
	{ id: 'maquillage-blessures', nom: 'Maquillage de blessures' },
	{ id: 'ame-des-guerriers', nom: 'L’âme des guerriers' },
	{ id: 'prenoms-celtiques', nom: 'Prénoms celtiques' },
] as const satisfies readonly { id: string; nom: string }[];

export type IdSerie = (typeof SERIES)[number]['id'];
export const IDS_SERIES = SERIES.map((s) => s.id) as unknown as [IdSerie, ...IdSerie[]];
export const serie = (id: string) => SERIES.find((s) => s.id === id)!;
