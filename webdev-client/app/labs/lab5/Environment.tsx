export default function Environment() {
  const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER_FINAL;
  return (
    <div id="wd-lab5-environment">
      <h4>Environment</h4>
      <p>
        <code>NEXT_PUBLIC_HTTP_SERVER_FINAL</code> = <code>{HTTP_SERVER}</code>
      </p>
      <a
        id="wd-welcome-link"
        className="text-blue-700 underline"
        href={`${HTTP_SERVER}/lab5/welcome`}
      >
        Welcome
      </a>
    </div>
  );
}
