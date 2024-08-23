<script>
    import { battleStore } from "$lib/js/battle-store";
    console.log($battleStore);
</script>

<img src={$battleStore[0].imageUrl} height="300" width="300" alt={$battleStore[0].name} class="pokemon1">
<img src={$battleStore[1].imageUrl} height="300" width="300" alt={$battleStore[1].name} class="pokemon2">
