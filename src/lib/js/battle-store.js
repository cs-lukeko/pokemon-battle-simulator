import { writable } from "svelte/store";
import { pokedex } from "./pokedex.js";

export const battleStore = writable(getTwoRandomPokemon());

/**
 * Performs an attack, from the given attacking pokemon to the given defending pokemon.
 *
 * @param {*} attacker The attacking pokemon
 * @param {*} defender The defending pokemon
 */
export function attack(attacker, defender) {
  if (!attacker.canAttack) return; // If the attacker can't actually attack, don't do anything.

  // TODO Your code here.

  let maxDamage = Math.floor(Math.random() * 11 + 10); // random integer between 10 and 20 (inclusive)
  let actualDamage = 0;
  const critChance = Math.random();
  if (critChance < 0.1) {
    maxDamage = 40;
  }
 
  if (defender.hp < maxDamage) {
    actualDamage = defender.hp;
  }
  else {
    actualDamage = maxDamage;
  }

  defender.hp -= actualDamage;

  attacker.canAttack = false;
  if (defender.hp > 0) {
    defender.canAttack = true;
  }

  // Keep this line at the end of the function to cause the actual
  // Svelte store to update itself properly.
  updateBattleStore(attacker, defender, actualDamage);
}

// Can be uncommented for debug purposes. Will log to the console everytime the store is updated.
// battleStore.subscribe(console.log);

/**
 * Gets two random pokemon. These pokemon will be copies of two different pokemon from the pokedex array, with two
 * additional properties:
 *
 * hp: The pokemon's current hp (as opposed to its maxHtp)
 * canAttack: True if the pokemon can currently attack, false otherwise.
 *
 * @returns an array of _copies_ of two random pokemon from the pokedex array.
 */
function getTwoRandomPokemon() {
  let index1 = 0;
  let index2 = 0;

  // Ensure that the two chosen pokemon are not the same.
  while (index1 === index2) {
    index1 = Math.floor(Math.random() * pokedex.length);
    index2 = Math.floor(Math.random() * pokedex.length);
  }

  return [
    { ...pokedex[index1], hp: pokedex[index1].maxHp, canAttack: true },
    { ...pokedex[index2], hp: pokedex[index2].maxHp, canAttack: false }
  ];
}

/**
 * Utility function that will cause the store to update as follows. The store will be
 * set to a copy of the existing battlers array, except:
 * - If the pokemon at that array index is the attacker, it will be set to a copy of the attacker
 * - If the pokemon at that array index is the defender, it will be set to a copy of the defender
 * - Otherwise, it will be kept as-is.
 *
 * @param {*} attacker the attacking pokemon
 * @param {*} defender the defending pokemon
 */
export function updateBattleStore(attacker, defender, actualDamage) {
  if (actualDamage === 40) {
    actualDamage = "Critical Hit!";
  }
  else {
    actualDamage = -actualDamage;
  }
  battleStore.update((battlers) =>
    battlers.map((p) => {
      if (p.dexNumber === attacker.dexNumber) return { ...attacker, isDefender: false };
      else if (p.dexNumber === defender.dexNumber) return { ...defender, damageReceived: actualDamage, isDefender: true };
      else return p;
    })
  );
}
