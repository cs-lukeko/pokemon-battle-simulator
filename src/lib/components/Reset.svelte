<script>
    import { updateBattleStore } from "$lib/js/battle-store";
    import { battleStore } from "$lib/js/battle-store";
    export let attacker, defender;

    function resetPokemon() {
        attacker.hp = attacker.maxHp;
        defender.hp = defender.maxHp;
        updateBattleStore(attacker, defender, 0)
        // randomises which pokemon starts attacking on reset
        if (Math.random() < 0.5) {
          $battleStore[0] = {...$battleStore[0], canAttack: true, isDefender: null, damageReceived: 0}
          $battleStore[1] = {...$battleStore[1], canAttack: false, isDefender: null, damageReceived: 0}
        }
        else {
          $battleStore[0] = {...$battleStore[0], canAttack: false, isDefender: null, damageReceived: 0}
          $battleStore[1] = {...$battleStore[1], canAttack: true, isDefender: null, damageReceived: 0}
        }

        // If you just want Pokemon 1 to attack at the start of every battle, enable these two lines of code:
        // $battleStore[0].canAttack = true;
        // $battleStore[1].canAttack = false;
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
