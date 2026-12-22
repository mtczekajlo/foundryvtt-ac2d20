import ACItemData from "./ACItemData.mjs";

/**
 * Data model for armor items.
 * @extends {ACItemData}
 */
export default class ArmorData extends ACItemData {

	/** @inheritDoc */
	static defineSchema() {
		const fields = foundry.data.fields;

		const quality = label => new fields.SchemaField({
			description: new fields.StringField({initial: ""}),
			label: new fields.StringField({initial: label}),
			value: new fields.BooleanField(),
		});

		return {
			...super._baseFields(),
			...super._physicalFields(),
			...super._equipableFields(),
			qualities: new fields.SchemaField({
				heavy: quality("Heavy"),
				shield: quality("Shield"),
				uncomfortable: quality("Uncomfortable"),
			}),
			resistance: new fields.NumberField({initial: 1}),
		};
	}
}
