import { siteMarkup } from './siteMarkup';
import './styles.css';

// The original semantic portfolio sections are rendered inside the React app.
// Portfolio content and optional Firebase live-sync behavior are initialized by
// the preserved app.js module after React mounts the page.
export default function App() {
  return <div className="site-root" dangerouslySetInnerHTML={{ __html: siteMarkup }} />;
}
