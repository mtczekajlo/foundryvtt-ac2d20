import ACActorData from "./ACActorData.mjs";

/**
 * Data model for character actors.
 * @extends {ACActorData}
 */
export default class CharacterData extends ACActorData {

	/** @inheritDoc */
	static defineSchema() {
		const fields = foundry.data.fields;
		return {
			...super._baseFields(),
			...super._derivedFields(),
			...super._statsFields(),
			archetype: new fields.StringField({initial: ""}),
			background: new fields.StringField({initial: ""}),
			characteristic: new fields.StringField({initial: ""}),
			languages: new fields.StringField({initial: ""}),
			nationality: new fields.StringField({initial: ""}),
			rank: new fields.StringField({initial: ""}),
			spellcastingType: new fields.StringField({initial: "traditional"}),
		};
	}
}
