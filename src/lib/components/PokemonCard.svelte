<script>
    import { battleStore } from "$lib/js/battle-store";
</script>

<!-- Run an "each" block to iterate through the pokemon array that has been supplied by battleStore -->
{#each $battleStore as pokemon, index (pokemon.dexNumber)}
    <!-- Display pokemon image according to battleStore array elements -->
    <img src={pokemon.imageUrl} height="300" width="300" alt={pokemon.name} class="pokemon{index}">
{/each}