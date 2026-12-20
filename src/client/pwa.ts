// Docusaurus carga este módulo en el navegador.
if (typeof window !== 'undefined' && process.env.NODE_ENV === 'production' && 'serviceWorker' in navigator) {
  const register = () => {
    navigator.serviceWorker.register('/sw.js', {updateViaCache:'none'}).catch(error => console.warn('ELP: caché offline no disponible', error));
  };
  if (document.readyState === 'complete') register();
  else window.addEventListener('load', register, {once: true});
}
