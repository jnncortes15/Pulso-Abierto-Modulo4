import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <main>
      <h1>404 - Página no encontrada</h1>
      <p>Lo sentimos, la página que buscas no existe.</p>

      <Link to="/">Volver al inicio</Link>
    </main>
  );
}

export default NotFoundPage;
