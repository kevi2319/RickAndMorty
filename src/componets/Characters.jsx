import { useEffect, useState } from "react";

export default function Characters({ onBack }) {
  const [page, setPage] = useState(1);
  const [term, setTerm] = useState("");
  const [debounced, setDebounced] = useState("");
  const [data, setData] = useState({ results: [], info: null });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const t = setTimeout(() => setDebounced(term.trim()), 400);
    return () => clearTimeout(t);
  }, [term]);

  useEffect(() => {
    const fetchCharacters = async () => {
      setLoading(true);
      setError(null);
      try {
        const params = new URLSearchParams();
        params.set("page", String(page));
        if (debounced) params.set("name", debounced);

        const res = await fetch(`https://rickandmortyapi.com/api/character?${params.toString()}`);

        if (!res.ok) {
          if (res.status === 404) {
            setData({ results: [], info: { pages: 0, count: 0 } });
          } else {
            throw new Error("Error al cargar personajes");
          }
        } else {
          const json = await res.json();
          setData({ results: json.results, info: json.info });
        }
      } catch (e) {
        setError(e.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCharacters();
  }, [page, debounced]);

  const totalPages = data.info?.pages ?? 0;
  const count = data.info?.count ?? 0;

  return (
    <div className="characters">
      <h1>Characters</h1>

      <div className="toolbar">
        <input
          type="text"
          placeholder="Filtrar por nombre (ej. Rick)"
          value={term}
          onChange={(e) => {
            setTerm(e.target.value);
            setPage(1);
          }}
          className="search-input"
        />

        <div className="pager">
          <button
            className="pager-btn"
            disabled={loading || page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
             Anterior
          </button>

          <span className="pager-label">
            Página {totalPages ? page : 0} de {totalPages} {count ? `• ${count} resultados` : ""}
          </span>

          <button
            className="pager-btn"
            disabled={loading || !totalPages || page >= totalPages}
            onClick={() => setPage((p) => (totalPages ? Math.min(totalPages, p + 1) : p))}
          >
            Siguiente 
          </button>
        </div>

        <button className="link-btn" onClick={onBack}>
          Volver al inicio
        </button>
      </div>

      {error && <p className="error">⚠ {error}</p>}
      {loading && <p className="loading">Cargando...</p>}

      {!loading && !error && data.results.length === 0 && (
        <p className="empty">No hay resultados para “{debounced}”.</p>
      )}

      <div className="container-characters">
        {data.results.map((character) => (
          <div className="character-container" key={character.id}>
            <div className="character-img">
              <img src={character.image} alt={character.name} />
            </div>
            <div className="character-body">
              <h3>{character.name}</h3>
              <h6 className="status">
                <span
                  className={`status-dot ${character.status === "Alive" ? "alive" : "dead"}`}
                />
                {character.status}
              </h6>
              <p>
                <span className="text-grey">Episodios: </span>
                <span>{character.episode.length}</span>
              </p>
              <p>
                <span className="text-grey">Especie: </span>
                <span>{character.species}</span>
              </p>
            </div>
          </div>
        ))}
      </div>

      {!loading && data.results.length > 0 && (
        <div className="pager bottom">
          <button
            className="pager-btn"
            disabled={loading || page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            ◀ Anterior
          </button>
          <span className="pager-label">
            Página {page} de {totalPages}
          </span>
          <button
            className="pager-btn"
            disabled={loading || !totalPages || page >= totalPages}
            onClick={() => setPage((p) => (totalPages ? Math.min(totalPages, p + 1) : p))}
          >
            Siguiente ▶
          </button>
        </div>
      )}

      <button className="link-btn" onClick={onBack} style={{ marginTop: 8 }}>
        Volver al inicio
      </button>
    </div>
  );
}