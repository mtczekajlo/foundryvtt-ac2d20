import ACItemData from "./ACItemData.mjs";

/**
 * Data model for weapon items.
 * @extends {ACItemData}
 */
export default class WeaponData extends ACItemData {

	/** @inheritDoc */
	static defineSchema() {
		const fields = foundry.data.fields;

		const quality = () => new fields.SchemaField({
			value: new fields.BooleanField(),
		});

		return {
			...super._baseFields(),
			...super._physicalFields(),
			...super._equipableFields(),
			ammo: new fields.NumberField({initial: 0}),
			effect: new fields.SchemaField(super._effectFields()),
			escalation: new fields.BooleanField(),
			focus: new fields.StringField({initial: ""}),
			melee: new fields.BooleanField(),
			qualities: new fields.SchemaField({
				accurate: quality(),
				bane: quality(),
				close_quarters: quality(),
				cumbersome: quality(),
				debilitating: quality(),
				escalation: quality(),
				experimental: quality(),
				giant_killer: quality(),
				heavy: quality(),
				hidden: quality(),
				hunger: quality(),
				inaccurate: quality(),
				indirect: quality(),
				munition: quality(),
				parrying: quality(),
				precise: quality(),
				reliable: quality(),
				subtle: quality(),
				unreliable: quality(),
				venomous: quality(),
			}),
			range: new fields.StringField({initial: "close"}),
			salvo: new fields.StringField({initial: ""}),
			skill: new fields.StringField({initial: ""}),
			stress: new fields.NumberField({initial: 0}),
			weaponType: new fields.StringField({initial: "agi"}),
		};
	}

	/**
	 * Migrate legacy weapon data before it is cleaned against the schema.
	 *
	 * The former migration steps 240529.1 and 240530.1 are performed here: legacy damage
	 * effect and weapon quality keys are renamed to their current equivalents. The legacy
	 * "label" and "description" sub-keys of the effects and qualities are no longer part of
	 * the schema and are removed automatically while the data is cleaned.
	 *
	 * @param {object} source The candidate source data, before further cleaning
	 * @returns {object} The migrated source data
	 */
	static migrateData(source) {
		// Rename the legacy damage effect keys (former step 240529.1)
		if (source.effect) {
			const renames = {
				backlash: "backlash_x",
				persistent: "persistent_x",
				piercing: "piercing_x",
			};

			for (const [oldKey, newKey] of Object.entries(renames)) {
				if (source.effect[oldKey] === undefined) continue;

				const rank = source.effect[oldKey].rank;
				const target = source.effect[newKey] ??= {};

				target.rank = rank && rank >= 0 ? rank : 0;
				target.value = source.effect[oldKey].value;

				delete source.effect[oldKey];
			}
		}

		// Rename the legacy weapon quality keys (former step 240530.1)
		if (source.qualities) {
			const renames = {
				"closeQuarters": "close_quarters",
				"giant-killer": "giant_killer",
			};

			for (const [oldKey, newKey] of Object.entries(renames)) {
				if (source.qualities[oldKey] === undefined) continue;

				const target = source.qualities[newKey] ??= {};

				target.value = source.qualities[oldKey].value;

				delete source.qualities[oldKey];
			}
		}

		return super.migrateData(source);
	}
}
