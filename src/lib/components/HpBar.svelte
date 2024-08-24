<script>
  export let pokemon;
</script>

<progress id="hp-bar" value={pokemon.hp} max={pokemon.maxHp}></progress>

<style>
  #hp-bar {
    padding: 0px;
    height: 2em;
    width: 100%;
  }
</style>
