function Error({ statusCode }) {
  return (
    <div style={{ textAlign: "center", padding: "50px" }}>
      <h1>Oops! Ada Kesalahan 😢</h1>
      <p>{statusCode ? `Error ${statusCode}` : "Terjadi kesalahan"}</p>
    </div>
  );
}

Error.getInitialProps = ({ res, err }) => {
  const statusCode = res ? res.statusCode : err ? err.statusCode : 404;
  return { statusCode };
};

export default Error;
