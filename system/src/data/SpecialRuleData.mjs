import ACItemData from "./ACItemData.mjs";

/**
 * Data model for special rule items.
 * @extends {ACItemData}
 */
export default class SpecialRuleData extends ACItemData {

	/** @inheritDoc */
	static defineSchema() {
		return {
			...super._baseFields(),
		};
	}
}
