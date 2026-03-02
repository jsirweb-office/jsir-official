import Sidebar from './Sidebar';
import styles from '../styles/PageWithSidebar.module.css';

export default function PageWithSidebar({ children }) {
  return (
    <div className={styles.pageLayout}>
      <div className={styles.mainContent}>
        {children}
      </div>
      <div className={styles.sidebarWrapper}>
        <Sidebar />
      </div>
    </div>
  );
}
