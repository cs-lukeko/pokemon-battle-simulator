<!-- JS Script -->
<script>
  // TODO Your code here
  import { battleStore, attack } from "$lib/js/battle-store.js";
  import Header from "$lib/components/Header.svelte";
  import PokemonCard from "$lib/components/PokemonCard.svelte";
  import HpBar from "$lib/components/HpBar.svelte";
  import Attack from "$lib/components/Attack.svelte";
  import Music from "$lib/components/Music.svelte";
  import Reset from "$lib/components/Reset.svelte";

  // attacker is assigned when the Attack button is clicked via custom event
  let attacker, defender;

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

<Music />

<div id="pokemon-container">
  <!-- "each" block to iterate through both elements of the battleStore array using dexNumber as key -->
  {#each $battleStore as pokemon, index (pokemon.dexNumber)}
    <!-- displays each pokemon and its information -->
    <div class="pokemon-display">
      <PokemonCard {pokemon} />
      <HpBar {pokemon} />
      <!-- gets information passed up from child (Attack) via event.detail -->
      <Attack {pokemon} 
        on:attackClicked={(e) => {
          attacker = e.detail[0];
          defender = e.detail[1];
          attack(attacker, defender);
        }}
        on:winnerDecided={(e) => {
          pokemon.isWinner = true;
        }}
      />
      <div class="dex-entry">"{pokemon.dexEntry}"</div>
    </div>
  {/each}
</div>

<Reset {attacker} {defender} />