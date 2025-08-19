import styles from './SongPlayer.module.css';

function SongPlayer() {
  return (
    <div className={styles.player}>
      <button className={styles.playButton}>PLAY</button>
    </div>
  );
}

export default SongPlayer;