import ACActorData from "./ACActorData.mjs";

/**
 * Data model for NPC actors.
 * @extends {ACActorData}
 */
export default class NpcData extends ACActorData {

	/** @inheritDoc */
	static defineSchema() {
		const fields = foundry.data.fields;
		return {
			...super._baseFields(),
			...super._derivedFields(),
			...super._statsFields(),
			level: new fields.StringField({initial: "trooper"}),
			spellcastingType: new fields.StringField({initial: "traditional"}),
		};
	}
}
