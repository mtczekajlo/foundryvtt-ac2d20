import ACItemData from "./ACItemData.mjs";

/**
 * Data model for talent items.
 * @extends {ACItemData}
 */
export default class TalentData extends ACItemData {

	/** @inheritDoc */
	static defineSchema() {
		const fields = foundry.data.fields;
		return {
			...super._baseFields(),
			keywords: new fields.StringField({initial: ""}),
		};
	}
}
