<script>
  import { attack } from "$lib/js/battle-store.js";
  import { battleStore } from "$lib/js/battle-store.js";
  import { createEventDispatcher } from "svelte";
  export let pokemon;

  const dispatch = createEventDispatcher();

  // confirm which pokemon is the attacker and defender from battleStore
  // if ($battleStore[0].canAttack === true) {
  //   attacker = $battleStore[0];
  //   defender = $battleStore[1];
  // }
  // else {
  //   attacker = $battleStore[1];
  //   defender = $battleStore[0];
  // }

  function checkId(defender) {
    console.log(pokemon);
    return pokemon.dexNumber != defender.dexNumber;
  }

  function handleAttack() {
    // only if attack button is available, i.e. don't handleClick if button is greyed out
    if (pokemon.canAttack === true) {
      dispatch("attackClicked", [pokemon, $battleStore.find(checkId)]);
    }
  }
</script>

<div id="attack-button-div">
  <button
    id="attack-button"
    class:normal={pokemon.canAttack == true}
    class:disabled={pokemon.canAttack == false}
    on:click={() => handleAttack()}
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
