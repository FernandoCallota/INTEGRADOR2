import "../styles.css";

function Login() {
  return (
    <section className="page">
      <h1>Iniciar Sesión</h1>
      <form className="form-login">
        <input type="text" placeholder="Usuario" required />
        <input type="password" placeholder="Contraseña" required />
        <button type="submit" className="btn-main">Ingresar</button>
      </form>
    </section>
  );
}

export default Login;
