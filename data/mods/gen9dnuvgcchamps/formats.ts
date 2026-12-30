export const Formats: import('../../../sim/dex-formats').CustomFormatList = {
	gen9donotusevgcregmd: {
		name: "[Gen 9] Do Not Use VGC Reg MD",
		gameType: 'doubles',
		ruleset: ['Standard AG', 'Nickname Clause', 'HP Percentage Mod', 'NatDex Mod', 'Picked Team Size = 4', 'VGC Timer', 'Force Open Team Sheets', 'Terastal Clause', 'Z-Move Clause', 'Best of = 3'],
		banlist: ['Huge Power', 'Pure Power'],
		unbanlist: ['Assist'],
		section: "Do Not Use",
		teambuilder: {
			defaultLevel: 50,
			tierType: "champs",
			formatType: "doubles",
			allowedTiers: ['DoNU'],
			bonusRules: ['NatDex'],
		},
	},
};
