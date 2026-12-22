/**
 * Base data model shared by all AC2D20 actor types.
 *
 * The schema fragments mirror the former "base", "derived" and "stats" templates of the
 * (now deprecated) system template.json, and the shared legacy data migrations are
 * performed here so that every actor type benefits from them.
 *
 * @see https://foundryvtt.com/article/system-data-models/
 * @extends {foundry.abstract.TypeDataModel}
 */
export default class ACActorData extends foundry.abstract.TypeDataModel {

	/**
	 * The shared fields of the former "base" template.
	 * @returns {object} A set of schema field definitions
	 */
	static _baseFields() {
		const fields = foundry.data.fields;

		const injury = () => new fields.SchemaField({
			injuryType: new fields.BooleanField(),
			text: new fields.StringField({initial: ""}),
			treated: new fields.BooleanField(),
		});

		return {
			biography: new fields.HTMLField({required: false, blank: true, initial: ""}),
			fortune: new fields.SchemaField({
				max: new fields.NumberField({initial: 0}),
				value: new fields.NumberField({initial: 0}),
			}),
			injuries: new fields.SchemaField({
				count: new fields.NumberField({initial: 3}),
				injury0: injury(),
				injury1: injury(),
				injury2: injury(),
				treated: new fields.NumberField({initial: 0}),
				value: new fields.NumberField({initial: 0}),
			}),
			truths: new fields.ArrayField(new fields.StringField({initial: ""})),
			xp: new fields.SchemaField({
				log: new fields.ArrayField(new fields.StringField({initial: ""})),
				min: new fields.NumberField({initial: 0}),
				spent: new fields.NumberField({initial: 0}),
				total: new fields.NumberField({initial: 0}),
				value: new fields.NumberField({initial: 0}),
			}),
		};
	}

	/**
	 * The shared fields of the former "derived" template.
	 * @returns {object} A set of schema field definitions
	 */
	static _derivedFields() {
		const fields = foundry.data.fields;

		return {
			armorResistance: new fields.SchemaField({
				max: new fields.NumberField({initial: 0}),
				value: new fields.NumberField({initial: 0}),
			}),
			carryCapacity: new fields.SchemaField({
				mod: new fields.NumberField({initial: 0}),
				value: new fields.NumberField({initial: 6}),
			}),
			courageResistance: new fields.SchemaField({
				max: new fields.NumberField({initial: 0}),
				value: new fields.NumberField({initial: 0}),
			}),
			fatigue: new fields.NumberField({initial: 0}),
			power: new fields.SchemaField({
				max: new fields.NumberField({initial: 0}),
				value: new fields.NumberField({initial: 0}),
			}),
			stress: new fields.SchemaField({
				max: new fields.NumberField({initial: 0}),
				mod: new fields.NumberField({initial: 0}),
				value: new fields.NumberField({initial: 0}),
			}),
		};
	}

	/**
	 * The shared fields of the former "stats" template.
	 * @returns {object} A set of schema field definitions
	 */
	static _statsFields() {
		const fields = foundry.data.fields;

		const attribute = () => new fields.SchemaField({
			bonus: new fields.NumberField({initial: 0}),
			value: new fields.NumberField({initial: 6}),
		});

		return {
			attributes: new fields.SchemaField({
				agi: attribute(),
				bra: attribute(),
				coo: attribute(),
				ins: attribute(),
				rea: attribute(),
				wil: attribute(),
			}),
		};
	}

	/**
	 * Migrate legacy actor data before it is cleaned against the schema.
	 *
	 * The former migration steps 240526.2 and 240527.1 are performed here for every actor
	 * type: ancient legacy truths data is discarded and the legacy "truthsText" string is
	 * converted into the current "truths" array. The legacy "injuries.list" key is no longer
	 * part of the schema and is removed automatically while the data is cleaned.
	 *
	 * @param {object} source The candidate source data, before further cleaning
	 * @returns {object} The migrated source data
	 */
	static migrateData(source) {
		// Discard ancient legacy truths data which is no longer needed (former step 240526.2)
		if (source.truths !== undefined && (!Array.isArray(source.truths)
			|| source.truths.some(truth => truth !== null && typeof truth === "object"))) {
			source.truths = [];
		}

		// Convert legacy "truthsText" into the "truths" array (former step 240527.1)
		if (typeof source.truthsText === "string" && source.truthsText !== "") {
			source.truths = source.truthsText
				.split("\n")
				.map(truth => truth.trim())
				.filter(truth => truth !== "");
		}
		delete source.truthsText;

		return super.migrateData(source);
	}
}
