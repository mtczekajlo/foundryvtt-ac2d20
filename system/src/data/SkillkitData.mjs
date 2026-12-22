import ACItemData from "./ACItemData.mjs";

/**
 * Data model for skill kit items.
 * @extends {ACItemData}
 */
export default class SkillkitData extends ACItemData {

	/** @inheritDoc */
	static defineSchema() {
		const fields = foundry.data.fields;
		return {
			...super._baseFields(),
			...super._physicalFields(),
			...super._equipableFields(),
			resources: new fields.NumberField({initial: 3}),
			skill: new fields.StringField({initial: ""}),
		};
	}
}
