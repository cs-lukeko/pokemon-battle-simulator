<script>
  export let pokemon;
  pokemon.isWinner = false;
</script>

<div id="pokemon-name">{pokemon.name}</div>
<div id="pokemon-square">
  <img
    class="pokemon-img"
    src={pokemon.imageUrl}
    alt={pokemon.name}
    class:fainted={pokemon.hp == 0}
    class:winner={pokemon.isWinner === true}
  />
  <img
    class="defeat-img"
    src="/defeat.png"
    alt="Defeat."
    width="250"
    class:fainted={pokemon.hp == 0}
  />
  <img
    class="winner-img"
    src="/king.png"
    alt="Winner."
    width="250"
    class:winner={pokemon.isWinner === true}
  />
</div>

<style>
  #pokemon-name {
    text-decoration: underline;
  }

  #pokemon-square {
    padding: 0; /* reset default div padding */
    position: relative; /* container position must be relative */
    height: 290px;
    width: 290px;
  }

  .pokemon-img {
    border: 10px black solid;
    border-radius: 5px;
    border-style: double;
    width: 250px;
    height: 250px;
    position: absolute; /* images' position must be absolute compared to the container to allow overlapping */
    z-index: 1; /* sets pokemon image on layer 1 (behind) */
    left: 0; /* set image left boundary to 0, i.e. along left wall of container */
  }

  .defeat-img {
    display: none; /* hides image until it is triggered by conditional css class */
    position: absolute; /* images' position must be absolute compared to the container to allow overlapping */
    z-index: 2; /* sets defeat image on layer 2 (in front) */
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%); 
    /* the three lines above are required to centre the defeat image on top of the pokemon image */
    animation: defeatFadeIn 3s; /* runs the animation "defeatFadeIn" which is specified in @keyframes below */
    animation-timing-function: ease-in-out;
  }

  .fainted {
    border-color: red;
    transition: all 3s linear;
    display: grid; /* makes defeat image appear */
  }

  .fainted.pokemon-img {
    opacity: 0.5;
    transition: all 3s linear;
  }

  .winner-img {
    display: none;
    position: absolute;
    z-index: 2;
    width: 75px;
    top: 0%;
    left: 50%;
    transform: translate(-50%, 0%);
    animation: winnerFadeIn 3s;
    animation-timing-function: ease-in-out;
  }

  .winner {
    display: grid;
    transition: all 3s linear;
    border-color: green;
  }

  @keyframes defeatFadeIn {
    0% {
      /* start of animation */
      opacity: 0;
      top: 100%;
    }
    100% {
      /* end of animation */
      opacity: 1;
      top: 50%;
    }
  }

  @keyframes winnerFadeIn {
    0% {
      opacity: 0;
      top: -50%;
    }
    100% {
      opacity: 1;
      top: 0%;
    }
  }
</style>
