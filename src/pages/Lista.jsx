import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Lista.css";

export default function Lista({ busca, filmes }) {
  const [resultadosBusca, setResultadosBusca] = useState([]);
  const [generoSelecionado, setGeneroSelecionado] = useState("Todos");
  const navigate = useNavigate();

  useEffect(() => {
    if (!busca || busca.trim() === "") {
      setResultadosBusca([]);
      return;
    }

    const buscarFilmes = async () => {
      try {
        const resposta = await fetch(
          `https://www.omdbapi.com/?apikey=998807c7&s=${encodeURIComponent(busca)}`
        );
        const dados = await resposta.json();

        if (dados.Response === "True") {
          setResultadosBusca(dados.Search);
        } else {
          setResultadosBusca([]);
        }
      } catch (erro) {
        console.error("Erro ao buscar filmes:", erro);
        setResultadosBusca([]);
      }
    };

    buscarFilmes();
  }, [busca]);

  const listaFilmes = busca ? resultadosBusca : filmes;

  const generosDisponiveis = [
    "Todos",
    ...new Set(
      listaFilmes
        .map((filme) => filme.genero || filme.Type || "Desconhecido")
        .filter((genero) => genero && genero !== "N/A")
    ),
  ];

  const filmesFiltrados =
    generoSelecionado === "Todos"
      ? listaFilmes
      : listaFilmes.filter(
          (filme) =>
            (filme.genero || filme.Type || "")
              .toLowerCase()
              .includes(generoSelecionado.toLowerCase())
        );

  return (
    <div className="lista-wrapper">

      <div className="filtro-container">
        <label htmlFor="genero">Filtrar por gênero:</label>
        <select
          id="genero"
          value={generoSelecionado}
          onChange={(e) => setGeneroSelecionado(e.target.value)}
        >
          {generosDisponiveis.map((genero) => (
            <option key={genero} value={genero}>
              {genero}
            </option>
          ))}
        </select>
      </div>

     
      <div className="lista-container">
        {filmesFiltrados.length === 0 ? (
          <p className="mensagem-vazia">Nenhum filme encontrado.</p>
        ) : (
          filmesFiltrados.map((filme) => (
            <div className="filme-card" key={filme.imdbID || filme.id}>
              <img
                src={
                  filme.Poster && filme.Poster !== "N/A"
                    ? filme.Poster
                    : filme.capa || "https://via.placeholder.com/200x300?text=Sem+Capa"
                }
                alt={`Capa de ${filme.Title || filme.titulo}`}
              />
              <h3>{filme.Title || filme.titulo}</h3>
              <p><strong>Ano:</strong> {filme.Year || filme.ano}</p>
              <p><strong>Gênero:</strong> {filme.genero || filme.Type}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
