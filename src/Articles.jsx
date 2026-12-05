import { Link } from "react-router-dom";

function Articles() {
  return (
    <div>
      <h1>Liste des Articles</h1>
      <ul>
        <li>
          <Link to="/articles/1">Article 1</Link>
        </li>
        <li>
          <Link to="/articles/2">Article 2</Link>
        </li>
      </ul>
    </div>
  );
}

export default Articles;
