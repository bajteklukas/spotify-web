import styles from './MainContent.module.css';

import Library from '../Library/Library';

function MainContent() {
  return (
    <>
      <div className={styles.contentMain}>
        <Library />
        <div className={styles.content}>
          <p className={styles.text}>text p</p>
        </div>
      </div>
    </>
  );
}

export default MainContent;