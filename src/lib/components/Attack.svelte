<script>
  export let pokemon;
</script>

<div id="attack-button-div">
  <button
    id="attack-button"
    class:normal={pokemon.canAttack == true}
    class:disabled={pokemon.canAttack == false}>
    ATTACK!
  </button>
</div>

<style>
  #attack-button {
    width: 100%;
    border-radius: 5px;
    font-family: inherit;
    border-style: none;
    color: white;
  }

  #attack-button-div {
    padding: 0px;
  }

  /* Default button class is either normal or disabled based on canAttack value */
  .normal {
    background-color: blue;
  }

  .disabled {
    background-color: grey;
  }

  /* Then default (normal only) class can be overridden if button is hovered or active */
  .normal:hover {
    background-color: rgb(1, 1, 159);
  }

  .normal:active {
    box-shadow: 0px 3px 3px grey;
    transform: scale(1.03);
  }
</style>
