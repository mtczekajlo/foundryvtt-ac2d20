/**
 * Base data model shared by all AC2D20 item types.
 *
 * The schema fragments mirror the former "base", "equipable" and "physical" templates of
 * the (now deprecated) system template.json.
 *
 * @see https://foundryvtt.com/article/system-data-models/
 * @extends {foundry.abstract.TypeDataModel}
 */
export default class ACItemData extends foundry.abstract.TypeDataModel {

	/**
	 * The shared fields of the former "base" template.
	 * @returns {object} A set of schema field definitions
	 */
	static _baseFields() {
		const fields = foundry.data.fields;
		return {
			description: new fields.HTMLField({required: false, blank: true, initial: ""}),
			favorite: new fields.BooleanField(),
		};
	}

	/**
	 * The shared fields of the former "equipable" template.
	 * @returns {object} A set of schema field definitions
	 */
	static _equipableFields() {
		const fields = foundry.data.fields;
		return {
			equippable: new fields.BooleanField({initial: true}),
			equipped: new fields.BooleanField(),
		};
	}

	/**
	 * The shared fields of the former "physical" template.
	 * @returns {object} A set of schema field definitions
	 */
	static _physicalFields() {
		const fields = foundry.data.fields;
		return {
			cost: new fields.NumberField({initial: 0}),
			quantity: new fields.NumberField({initial: 1}),
			rarity: new fields.NumberField({initial: 0}),
			restriction: new fields.NumberField({initial: 0}),
			size: new fields.NumberField({initial: 0}),
			stashed: new fields.BooleanField(),
			weight: new fields.NumberField({initial: 0}),
		};
	}

	/**
	 * The shared damage effect fields used by weapons and spell cost effects.
	 * @returns {object} A set of schema field definitions
	 */
	static _effectFields() {
		const fields = foundry.data.fields;

		const effect = rank => new fields.SchemaField({
			rank: new fields.NumberField({initial: rank}),
			value: new fields.BooleanField(),
		});

		return {
			area: effect(0),
			backlash_x: effect(1),
			drain: effect(0),
			intense: effect(0),
			persistent_x: effect(1),
			piercing_x: effect(1),
			snare: effect(0),
			stun: effect(0),
			vicious: effect(0),
		};
	}
}
