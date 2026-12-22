import ACItemData from "./ACItemData.mjs";
import Logger from "../utils/Logger.mjs";

/**
 * Data model for spell items.
 * @extends {ACItemData}
 */
export default class SpellData extends ACItemData {

	/** @inheritDoc */
	static defineSchema() {
		const fields = foundry.data.fields;
		return {
			...super._baseFields(),
			bonusChallenge: new fields.NumberField({initial: 0}),
			complication: new fields.NumberField({initial: 20}),
			cost: new fields.NumberField({initial: 1}),
			costEx: new fields.SchemaField({
				effect: new fields.SchemaField(super._effectFields()),
				value: new fields.NumberField({initial: 1}),
			}),
			damage: new fields.NumberField({initial: 0}),
			damageEffects: new fields.StringField({initial: ""}),
			damageFormula: new fields.StringField({initial: ""}),
			damageStressType: new fields.StringField({initial: ""}),
			difficulty: new fields.NumberField({initial: 1}),
			duration: new fields.StringField({initial: ""}),
			flawed: new fields.StringField({initial: ""}),
			focus: new fields.StringField({initial: ""}),
			mantle: new fields.BooleanField(),
			momentum: new fields.StringField({initial: ""}),
			ritualRequirements: new fields.StringField({initial: ""}),
			ritualResistance: new fields.StringField({initial: ""}),
			ritualSteps: new fields.SchemaField({
				max: new fields.NumberField({initial: 0}),
				value: new fields.NumberField({initial: 0}),
			}),
			ritualStress: new fields.SchemaField({
				max: new fields.NumberField({initial: 0}),
				value: new fields.NumberField({initial: 0}),
			}),
			skill: new fields.StringField({initial: ""}),
			spellType: new fields.StringField({initial: "battlemagic"}),
		};
	}

	/**
	 * Migrate legacy spell data before it is cleaned against the schema.
	 *
	 * The former migration step 250915.1 is performed here: the legacy "costEffects"
	 * string is parsed into the structured "costEx.effect" data. Only spells which still
	 * carry the legacy key are touched, so that already migrated (or current) spells keep
	 * their stored values.
	 *
	 * @param {object} source The candidate source data, before further cleaning
	 * @returns {object} The migrated source data
	 */
	static migrateData(source) {
		if (source.costEffects !== undefined) {
			source.costEx ??= {};
			source.costEx.value = source.cost ?? 1;
			source.spellType = "";

			const newEffects = {
				area: {rank: 0, value: false},
				backlash_x: {rank: 1, value: false},
				drain: {rank: 0, value: false},
				intense: {rank: 0, value: false},
				persistent_x: {rank: 1, value: false},
				piercing_x: {rank: 1, value: false},
				snare: {rank: 0, value: false},
				stun: {rank: 0, value: false},
				vicious: {rank: 0, value: false},
			};

			const costEffects = (source.costEffects ?? "").split(",");
			const keys = Object.keys(newEffects);

			for (const effect of costEffects) {
				if (effect === "") continue;

				let [effectName, value] = effect.toLowerCase().trim().split(/\s+/);

				let foundEffect = false;
				let validValue = true;

				for (const key of keys) {
					// The CONFIG values are still raw localization keys at this point, because
					// data models are initialized before the setup hook localizes the config.
					const i18nEffectName = game.i18n
						.localize(CONFIG.AC2D20.DAMAGE_EFFECTS[key])
						.toLowerCase()
						.trim();

					if (i18nEffectName.startsWith(effectName)) {
						newEffects[key].value = true;
						foundEffect = true;

						if (key.endsWith("_x")) {
							value = Number(value);
							if (value) {
								newEffects[key].rank = value;
							}
							else {
								validValue = false;
							}
						}

						break;
					}
				}

				if (!(foundEffect && validValue)) {
					Logger.warn(`Failed to migrate cost effect '${effectName}' on spell data.`);
				}
			}

			source.costEx.effect = newEffects;
			delete source.costEffects;
		}

		return super.migrateData(source);
	}
}
