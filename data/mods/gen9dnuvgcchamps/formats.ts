export const Formats: import('../../../sim/dex-formats').CustomFormatList = {
	gen9donotusevgcregmc: {
		name: "[Gen 9] Do Not Use VGC Reg M-D",
		gameType: 'doubles',
		ruleset: ['Standard Doubles', 'NatDex Mod', 'Item Clause = 1', 'Adjust Level = 50', 'Picked Team Size = 4', 'VGC Timer', 'Force Open Team Sheets', 'Terastal Clause', 'Z-Move Clause', 'Best of = 3', '!OHKO Clause', '!Evasion Moves Clause', '!Gravity Sleep Clause'],
		banlist: ['Vanilla Doubles', 'Huge Power', 'Pure Power'],
		unbanlist: ['Assist'],
		section: "Do Not Use",
		teambuilder: {
			defaultLevel: 50,
			tierType: "champs",
			formatType: "doubles",
			allowedTiers: ['DoNU'],
			bonusRules: ['NatDex', 'Champions'],
		},
	},
};
