<script>
  import { battleStore, attack } from "$lib/js/battle-store.js";
  import { createEventDispatcher } from "svelte";
  export let pokemon;

  const dispatch = createEventDispatcher();

  function checkId(comparisonPokemon) {
    return pokemon.dexNumber != comparisonPokemon.dexNumber;
  }
  // only if attack button is available, i.e. don't handleClick if button is greyed out
  function handleAttack() {
    if (pokemon.canAttack === true) {
      dispatch("attackClicked", [pokemon, $battleStore.find(checkId)]);
    }
  }

  // if defender hp falls to 0, attacker is declared winner
  function checkWinner() {
    const defender = $battleStore.find(checkId);
    if (defender.hp === 0) {
      dispatch("winnerDecided", pokemon);
    }
  }

  // NOTES for revision
  // to successfully implement the attack() function, three files were altered: +page.svelte, Attack.svelte, and battle-store.js
  // 0. [CHILD] import createEventDispatcher to enable custom events
  // 1. [CHILD] create a regular click event for when the attack button is clicked, then run a function to handle the click event
  // 2. [CHILD] only allow the handleAttack function to run if the attack button clicked belongs to the attacking pokemon (i.e. only run if button is enabled)
  // 3. [CHILD] within the handleAttack function, create a custom event (using the dispatch function) called attackClicked. The second argument will be passed up to the parent when the event is triggered
  // 4. [CHILD] the first element of the array to be passed up is the attacking pokemon (it must be the attacking pokemon because the handleAttack funtion only runs if we have clicked the attacking pokemon). The second element will be the defending pokemon. We find the defending pokemon within the $battleStore by using the find() function. The find() function will pass through each element of the $battleStore array and return the first element that meets the criteria of the function passed into find() (in this case the function is checkId). It checks whether the pokemon's (whose attack button was clicked - must be the attacker) id matches the current element being checked in the $battleStore array. If it doesn't match, it returns that pokemon as the second element to be passed up to the parent. Thus, we send up an array with two elements: attacker and defender.
  // 5. [PARENT] attacker and defender are assigned based on what was passed up via event detail, then the attack() function is run using these two as inputs
</script>

<div id="attack-button-div">
  <button
    id="attack-button"
    class:normal={pokemon.canAttack == true}
    class:disabled={pokemon.canAttack == false}
    on:click={() => handleAttack()}
    on:click={() => checkWinner()}
  >
    ATTACK!
  </button>
</div>

<style>
  #attack-button {
    width: 100%;
    border-radius: 5px;
    font-family: inherit;
    border-style: none;
    color: white;
  }

  #attack-button-div {
    padding: 0px;
  }

  /* Default button class is either normal or disabled based on canAttack value */
  .normal {
    background-color: blue;
  }

  .disabled {
    background-color: grey;
  }

  /* Then default (normal only) class can be overridden if button is hovered or active */
  .normal:hover {
    background-color: rgb(1, 1, 159);
  }

  .normal:active {
    box-shadow: 0px 3px 3px grey;
    transform: scale(1.03);
  }
</style>
