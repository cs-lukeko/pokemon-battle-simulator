<script>
  export let pokemon;
</script>

<div class="hp-container">
  <progress
    id="hp-bar"
    value={pokemon.hp}
    max={pokemon.maxHp}
    class:bar-low-health={pokemon.hp <= pokemon.maxHp * 0.2}
    class:was-attacked={pokemon.isDefender == true}
  ></progress>
  <div
    class:damage-received={pokemon.isDefender}
    class:default-hp={pokemon.isDefender == null || pokemon.isDefender === false}
  >
    {pokemon.damageReceived}
  </div>
</div>
<div class:hp-low-health={pokemon.hp <= pokemon.maxHp * 0.2}>
  HP: {pokemon.hp} / {pokemon.maxHp}
</div>

<style>
  #hp-bar {
    appearance: none; /* resets default progress bar appearance */
    padding: 0px;
    height: 1em;
    width: 100%;
    margin-top: 15px;
    margin-bottom: 5px;
  }

  progress::-webkit-progress-bar {
    /* styling for the progress bar OUTER (background)*/
    background-color: white;
    border-radius: 10px;
  }

  progress::-webkit-progress-value {
    /* styling for the progress bar INNER (part that moves)*/
    background-color: #52ab59;
    border-radius: 10px;
    transition: width 0.5s linear;
  }

  /* makes hp bar red when hp is <20% */
  .bar-low-health::-webkit-progress-value {
    background-color: red;
    animation: flash infinite 0.5s;
  }

  /* HP text red when low */
  .hp-low-health {
    color: red;
    animation: flash infinite 0.5s;
  }

  .default-hp {
    display: none;
  }

  .hp-container {
    position: relative;
  }

  .damage-received {
    color: red;
    position: absolute;
    right: 0;
    z-index: 3;
    opacity: 1;
    transform: translate(0%, -85%);
    animation: riseAndFade 1.5s forwards;
    animation-timing-function: linear;
  }

  .was-attacked {
    animation: fade 0.5s forwards;
    animation-timing-function: linear;
  }

  @keyframes flash {
    0% {
      opacity: 0;
    }
    50% {
      opacity: 1;
    }
    100% {
      opacity: 0;
    }
  }

  @keyframes riseAndFade {
    0% {
      display: inline;
      top: 82%;
      opacity: 1;
    }
    10% {
      top: 82%;
      opacity: 1;
    }
    100% {
      top: -40%;
      opacity: 0;
    }
  }

  @keyframes fade {
    0% {
      border: 1px solid red;
      border-radius: 30px;
    }
    100% {
      border: 1px solid rgba(255, 0, 0, 0);
    }
  }
</style>
