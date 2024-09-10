<script>
  let musicEnabled = false;
  const battleSong = new Audio("/Trainer_Battle_Music.mp3");
  // const lowHpSong = new Audio("/Low_Health.mp3");

  function playMusic(musicEnabled) {
    if (musicEnabled === false) { // for some reason checkbox is reversed
      battleSong.play();
      battleSong.loop = true;
    } else {
      battleSong.pause();
    }
  }
</script>

<div>
  <label for="music">Enable Music?</label>
  <input
    type="checkbox"
    id="music"
    bind:checked={musicEnabled}
    on:click={playMusic(musicEnabled)}
  />
</div>

<style>
  div {
    width: max-content;
    display: flex;
    justify-content: center;
    align-items: center;
    background-color: rgba(0, 0, 0, 0.5);
    text-align: center;
    margin: auto;
    margin-bottom: 15px;
    padding: 10px;
    border-radius: 10px;
    color: white;
  }

  input {
    width: 20px;
    height: 20px;
    background: white;
    border-radius: 5px;
    border: black 1px solid;
  }
</style>
