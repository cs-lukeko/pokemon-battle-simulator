<script>
  export let pokemon;
  pokemon.hp = 69; // placeholder
</script>

<progress id="hp-bar" value={pokemon.hp} max={pokemon.maxHp}></progress>
<div>HP: {pokemon.hp} / {pokemon.maxHp}</div>

<style>
  #hp-bar {
    padding: 0px;
    height: 2em;
    width: 100%;
    margin-top: 10px;
  }
</style>
