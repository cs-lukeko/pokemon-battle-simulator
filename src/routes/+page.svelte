<!-- JS Script -->
<script>
  // TODO Your code here
  import { battleStore } from "$lib/js/battle-store.js";
  import Header from "$lib/components/Header.svelte";
  import PokemonCard from "$lib/components/PokemonCard.svelte";

  console.log($battleStore[0].name)
</script>

<!-- Import Font -->

<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  href="https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap"
  rel="stylesheet"
/>

<!-- HTML Body -->

<Header />

<div id="pokemon-container">
<!-- "each" block to iterate through both elements of the battleStore array using dexNumber as key -->
{#each $battleStore as pokemon, index (pokemon.dexNumber)}
  <!-- displays each pokemon and its information -->
  <div class="pokemon-display">
    <PokemonCard pokemon = {pokemon} />
    <div>{pokemon.name}</div>
    <div>HP BAR</div>
    <div>HP: {pokemon.hp} / {pokemon.maxHp}</div>
    <button class="attack-button">ATTACK!</button>
  </div>
{/each}
</div>