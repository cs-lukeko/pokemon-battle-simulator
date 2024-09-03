<script>
    export let pokemon;
</script>

<div>{pokemon.name}</div>
<img src={pokemon.imageUrl} alt={pokemon.name} />

<style>
    div {
        text-decoration: underline;
    }

    img {
        border: 3px black solid;
        border-radius: 5px;
        border-style: double;
        width: 250px;
        height: 250px;
    }
</style>