<!-- JS Script -->
<script>
  // TODO Your code here
  import { battleStore } from "$lib/js/battle-store.js";
  import Header from "$lib/components/Header.svelte";
  import PokemonCard from "$lib/components/PokemonCard.svelte";
</script>

<!-- Import Font -->

<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap" rel="stylesheet" />

<!-- HTML Body -->

<Header />

<PokemonCard />

<!-- Pokemon [0] to be displayed on LHS -->
<div class="pokemon0">
  <div>{$battleStore[0].name}</div>
</div>

<!-- Pokemon [1] to be displayed on RHS -->
<div class="pokemon1">
  <div>{$battleStore[1].name}</div>
</div>
