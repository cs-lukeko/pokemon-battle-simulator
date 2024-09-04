<script>
  export let pokemon;
</script>

<progress id="hp-bar" value={pokemon.hp} max={pokemon.maxHp} class:bar-low-health={pokemon.hp < pokemon.maxHp * 0.2}></progress>
<div class:hp-low-health={pokemon.hp < pokemon.maxHp * 0.2}>HP: {pokemon.hp} / {pokemon.maxHp}</div>

<style>
  #hp-bar {
    padding: 0px;
    height: 2em;
    width: 100%;
    margin-top: 10px;
  }

  .bar-low-health {
    accent-color: red;
  }

  .hp-low-health {
    color: red;
  }
</style>
