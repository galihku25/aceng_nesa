/**
 * main.jsx
 * Entry point inisialisasi React DOM ke elemen #root
 */

const { createRoot } = ReactDOM;

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(<App />);
}
