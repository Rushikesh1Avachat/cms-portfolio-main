import dynamic from 'next/dynamic'; // Import dynamic

// 1. Import your styles globally
import 'react-toastify/dist/ReactToastify.css';
import '../globals.css';

// 2. Create a dynamic import for ToastContainer, disabling server-side rendering (SSR)
// This ensures it only runs in the browser where it needs the window object.
const DynamicToastContainer = dynamic(
    () => import('react-toastify').then(mod => mod.ToastContainer),
    { ssr: false } // Crucial: This prevents the crash during Server-Side Rendering
);

export default function App({ Component, pageProps }) {
    return (
        <>
            <Component {...pageProps} />
            {/* 3. Render the dynamically imported component */}
            <DynamicToastContainer position="top-right" autoClose={3000} />
        </>
    );
}
