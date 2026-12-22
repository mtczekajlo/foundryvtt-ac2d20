import ACItemData from "./ACItemData.mjs";

/**
 * Data model for skill items.
 * @extends {ACItemData}
 */
export default class SkillData extends ACItemData {

	/** @inheritDoc */
	static defineSchema() {
		const fields = foundry.data.fields;
		return {
			...super._baseFields(),
			defaultAttribute: new fields.StringField({initial: "agi"}),
			focuses: new fields.ArrayField(new fields.SchemaField({
				title: new fields.StringField({initial: ""}),
				isfocus: new fields.BooleanField(),
				description: new fields.StringField({initial: ""}),
			})),
			summary: new fields.StringField({initial: ""}),
			value: new fields.NumberField({initial: 0}),
		};
	}
}
