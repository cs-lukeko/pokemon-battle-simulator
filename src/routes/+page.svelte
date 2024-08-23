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

{#each $battleStore as pokemon, index (pokemon.dexNumber)}
  <div class="pokemon{index}">
    <PokemonCard pokemon = {pokemon} />
    <div>{pokemon.name}</div>
    <div>Current HP</div>
    <div>{pokemon.maxHp}</div>
    <button>Attack</button>
  </div>
{/each}
