import ACItemData from "./ACItemData.mjs";

/**
 * Data model for equipment items.
 * @extends {ACItemData}
 */
export default class EquipmentData extends ACItemData {

	/** @inheritDoc */
	static defineSchema() {
		return {
			...super._baseFields(),
			...super._physicalFields(),
			...super._equipableFields(),
		};
	}
}
