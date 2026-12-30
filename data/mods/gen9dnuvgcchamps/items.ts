export const Items: import('../../../sim/dex-items').ModdedItemDataTable = {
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
	kirlianitex: {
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
};
