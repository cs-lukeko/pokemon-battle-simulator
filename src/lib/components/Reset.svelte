<script>
    import { updateBattleStore } from "$lib/js/battle-store";
    import { battleStore } from "$lib/js/battle-store";
    export let attacker, defender;

    function resetPokemon() {
        attacker.hp = attacker.maxHp;
        defender.hp = defender.maxHp;
        updateBattleStore(attacker, defender, 0)
        $battleStore[0].canAttack = true;
    }
</script>

<div>
  <button on:click={resetPokemon}>RESET</button>
</div>

<style>
  div {
    display: flex;
    justify-content: center;
  }

  button {
    width: auto;
    border-radius: 5px;
    font-family: inherit;
    border-style: none;
    color: red;
    padding: 10px 50px;
    margin: 30px;
    border: red 2px solid;
  }
</style>
