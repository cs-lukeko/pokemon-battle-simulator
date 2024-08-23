<!-- JS Script -->
<script>
  // TODO Your code here
  import { battleStore } from "$lib/js/battle-store.js";
  import Header from "$lib/components/Header.svelte";
  import PokemonCard from "$lib/components/PokemonCard.svelte";
</script>

<!-- Import Font -->

<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap" rel="stylesheet">

<!-- HTML Body -->
 
<Header />

<PokemonCard />

<ul>
  <li>{$battleStore[0].name}</li>
  <li>{$battleStore[1].name}</li>
</ul>