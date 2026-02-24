import styles from './Dashboard.module.css';


export default function Dashboard() {
  return (
    <div className={styles.dashboard}>
      <h1 className={styles.header}>Dashboard</h1>
      <div className={styles.sidebar}>
        <h2>Sidebar</h2>
        <ul>
          <li>Home</li>
          <li>Profile</li>
          <li>Settings</li>
        </ul>
      </div>
      <div className={styles.content}>
        <p>This is the dashboard page.</p>
        <button style={{height: '2rem', width: '100px'}}>Click me</button>
      </div>
    </div>
  )
};