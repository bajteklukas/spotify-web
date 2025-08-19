import styles from './MainBody.module.css';

import Header from '../Header/Header';
import MainContent from '../MainContent/MainContent';
import SongPlayer from '../SongPlayer/SongPlayer';

function MainBody() {
  return (
    <div className={styles.body}>
      <Header />
      <MainContent />
      <SongPlayer />
    </div>
  );
}

export default MainBody;