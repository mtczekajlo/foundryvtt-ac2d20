import ACActorData from "./ACActorData.mjs";

/**
 * Data model for vehicle actors.
 * @extends {ACActorData}
 */
export default class VehicleData extends ACActorData {

	/** @inheritDoc */
	static defineSchema() {
		const fields = foundry.data.fields;

		const quality = rank => new fields.SchemaField({
			rank: new fields.NumberField({initial: rank}),
			value: new fields.BooleanField(),
		});

		return {
			...super._baseFields(),
			...super._derivedFields(),
			...super._statsFields(),
			cover: new fields.SchemaField({
				max: new fields.NumberField({initial: 0}),
				value: new fields.StringField({initial: "0"}),
			}),
			impact: new fields.NumberField({initial: 0}),
			passengers: new fields.SchemaField({
				gunners: new fields.ArrayField(new fields.StringField({initial: ""})),
				pilots: new fields.ArrayField(new fields.StringField({initial: ""})),
				value: new fields.StringField({initial: "1"}),
			}),
			qualities: new fields.SchemaField({
				cargo_x: quality(1),
				cumbersome: quality(0),
				enclosed: quality(0),
				exposed: quality(0),
				high_performance: quality(0),
				single_seat: quality(0),
				tough_x: quality(1),
			}),
			scale: new fields.NumberField({initial: 0}),
			speed: new fields.SchemaField({
				max: new fields.NumberField({initial: 0}),
				value: new fields.NumberField({initial: 0}),
			}),
		};
	}

	/**
	 * Migrate legacy vehicle data before it is cleaned against the schema.
	 *
	 * The former migration steps 240526.1 and 240531.1 are performed here: legacy vehicle
	 * quality keys are renamed to their current snake_case equivalents. The legacy
	 * "description" sub-keys of the qualities are no longer part of the schema and are
	 * removed automatically while the data is cleaned.
	 *
	 * @param {object} source The candidate source data, before further cleaning
	 * @returns {object} The migrated source data
	 */
	static migrateData(source) {
		super.migrateData(source);

		const qualities = source.qualities;
		if (qualities) {
			// Fold the legacy "singleSeat:" quality into "singleSeat" (former step 240526.1)
			if (qualities["singleSeat:"] !== undefined) {
				qualities.singleSeat ??= {};
				qualities.singleSeat.value = qualities["singleSeat:"].value ?? false;
				delete qualities["singleSeat:"];
			}

			// Rename the legacy camelCase qualities (former step 240531.1)
			const renames = {
				cargo: "cargo_x",
				highPerformance: "high_performance",
				singleSeat: "single_seat",
				tough: "tough_x",
			};

			for (const [oldKey, newKey] of Object.entries(renames)) {
				if (qualities[oldKey] === undefined) continue;

				const rank = qualities[oldKey].rank;
				const target = qualities[newKey] ??= {};

				target.rank = rank && rank >= 0 ? rank : 0;
				target.value = qualities[oldKey].value;

				delete qualities[oldKey];
			}
		}

		return source;
	}
}
