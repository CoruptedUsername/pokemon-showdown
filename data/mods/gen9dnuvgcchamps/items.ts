export const Items: import('../../../sim/dex-items').ModdedItemDataTable = {
	beldumite: {
		name: "Beldumite",
		spritenum: 618,
		megaStone: { "Beldum": "Beldum-Mega" },
		itemUser: ["Beldum"],
		onTakeItem(item, source) {
			return !item.megaStone?.[source.baseSpecies.baseSpecies];
		},
		num: 758,
		gen: 6,
	},
	capsakidite: {
		name: "capsakidite",
		spritenum: 511,
		megaStone: { "Capsakid": "Capsakid-Mega" },
		itemUser: ["Capsakid"],
		onTakeItem(item, source) {
			return !item.megaStone?.[source.baseSpecies.baseSpecies];
		},
		num: 2647,
		gen: 9,
	},
	cleffanite: {
		name: "Cleffanite",
		spritenum: 544,
		megaStone: { "Cleffa": "Cleffa-Mega" },
		itemUser: ["Cleffa"],
		onTakeItem(item, source) {
			return !item.megaStone?.[source.baseSpecies.baseSpecies];
		},
		num: 2559,
		gen: 9,
	},
	kakunanite: {
		name: "Kakunanite",
		spritenum: 628,
		megaStone: { "Kakune": "Kakuna-Mega" },
		itemUser: ["Kakuna"],
		onTakeItem(item, source) {
			return !item.megaStone?.[source.baseSpecies.baseSpecies];
		},
		num: 770,
		gen: 6,
	},
	kirlianitex: {
		name: "Kirlianite X",
		spritenum: 575,
		megaStone: { "Kirlia": "Kirlia-Mega-X" },
		itemUser: ["Kirlia"],
		onTakeItem(item, source) {
			return !item.megaStone?.[source.baseSpecies.baseSpecies];
		},
		num: 674,
		gen: 6,
	},
	kirlianitey: {
		name: "Kirlianite Y",
		spritenum: 575,
		megaStone: { "Kirlia": "Kirlia-Mega-Y" },
		itemUser: ["Kirlia"],
		onTakeItem(item, source) {
			return !item.megaStone?.[source.baseSpecies.baseSpecies];
		},
		num: 674,
		gen: 6,
	},
	litwickite: {
		name: "Litwickite",
		spritenum: 557,
		megaStone: { "Litwick": "Litwick-Mega" },
		itemUser: ["Litwick"],
		onTakeItem(item, source) {
			return !item.megaStone?.[source.baseSpecies.baseSpecies];
		},
		num: 2574,
		gen: 9,
	},
	magikarpite: {
		name: "Magikarpite",
		spritenum: 589,
		megaStone: { "Magikarp": "Magikarp-Mega" },
		itemUser: ["Magikarp"],
		onTakeItem(item, source) {
			return !item.megaStone?.[source.baseSpecies.baseSpecies];
		},
		num: 676,
		gen: 6,
	},
	mareepite: {
		name: "Mareepite",
		spritenum: 580,
		megaStone: { "Mareep": "Mareep-Mega" },
		itemUser: ["Mareep"],
		onTakeItem(item, source) {
			return !item.megaStone?.[source.baseSpecies.baseSpecies];
		},
		num: 658,
		gen: 6,
	},
	medititite: {
		name: "Medititite",
		spritenum: 599,
		megaStone: { "Meditite": "Meditite-Mega" },
		itemUser: ["Meditite"],
		onTakeItem(item, source) {
			return !item.megaStone?.[source.baseSpecies.baseSpecies];
		},
		num: 665,
		gen: 6,
	},
	pichunitex: {
		name: "Pichunite X",
		spritenum: 496,
		megaStone: { "Pichu": "Pichu-Mega-X" },
		itemUser: ["Pichu"],
		onTakeItem(item, source) {
			return !item.megaStone?.[source.baseSpecies.baseSpecies];
		},
		num: 2635,
		gen: 9,
	},
	pichunitey: {
		name: "Pichunite Y",
		spritenum: 497,
		megaStone: { "Pichu": "Pichu-Mega-Y" },
		itemUser: ["Pichu"],
		onTakeItem(item, source) {
			return !item.megaStone?.[source.baseSpecies.baseSpecies];
		},
		num: 2636,
		gen: 9,
	},
	pidginite: {
		name: "pidginite",
		spritenum: 622,
		megaStone: { "Pidgey": "Pidgey-Mega" },
		itemUser: ["Pidgey"],
		onTakeItem(item, source) {
			return !item.megaStone?.[source.baseSpecies.baseSpecies];
		},
		num: 762,
		gen: 6,
	},
	snoruntitex: {
		name: "Snoruntite-X",
		spritenum: 623,
		megaStone: { "Snorunt": "Snorunt-Mega-X" },
		itemUser: ["Snorunt"],
		onTakeItem(item, source) {
			return !item.megaStone?.[source.baseSpecies.baseSpecies];
		},
		num: 763,
		gen: 6,
	},
	snoruntitey: {
		name: "Snoruntite-Y",
		spritenum: 551,
		megaStone: { "Snorunt": "Snorunt-Mega-Y" },
		itemUser: ["Snorunt"],
		onTakeItem(item, source) {
			return !item.megaStone?.[source.baseSpecies.baseSpecies];
		},
		num: 2566,
		gen: 9,
	},
	starlite: {
		name: "Starlite",
		spritenum: 500,
		megaStone: { "Starly": "Starly-Mega" },
		itemUser: ["Starly"],
		onTakeItem(item, source) {
			return !item.megaStone?.[source.baseSpecies.baseSpecies];
		},
		num: 2639,
		gen: 9,
	},
	swablite: {
		name: "Swablite",
		spritenum: 615,
		megaStone: { "Swablu": "Swablu-Mega" },
		itemUser: ["Swablu"],
		onTakeItem(item, source) {
			return !item.megaStone?.[source.baseSpecies.baseSpecies];
		},
		num: 755,
		gen: 6,
	},
	tynamite: {
		name: "Tynamite",
		spritenum: 556,
		megaStone: { "Tynamo": "Tynamo-Mega" },
		itemUser: ["Tynamo"],
		onTakeItem(item, source) {
			return !item.megaStone?.[source.baseSpecies.baseSpecies];
		},
		num: 2573,
		gen: 9,
	},
	venipedite: {
		name: "Venipedite",
		spritenum: 554,
		megaStone: { "Venipede": "Venipede-Mega" },
		itemUser: ["Venipede"],
		onTakeItem(item, source) {
			return !item.megaStone?.[source.baseSpecies.baseSpecies];
		},
		num: 2571,
		gen: 9,
	},
	wimpodite: {
		name: "Wimpodite",
		spritenum: 508,
		megaStone: { "Wimpod": "Wimpod-Mega" },
		itemUser: ["Wimpod"],
		onTakeItem(item, source) {
			return !item.megaStone?.[source.baseSpecies.baseSpecies];
		},
		num: 2645,
		gen: 9,
	},
};
