import React from 'react';
import './App.css';

// Componente de Projeto para evitar repetição
const Projeto = ({ titulo, descricao }) => (
  <div className="projeto">
    <h3>{titulo}</h3>
    <p>{descricao}</p>
  </div>
);

function App() {
  const nomeGeral = "ELISVANDRO LIMA FERREIRA";

  return (
    <div className="container">
      <header>
        <h1>{nomeGeral} </h1>
      </header>

      <section>
        <h2>Sobre mim</h2>
        <p>
          Olá! Meu nome é ELISVANDRO LIMA FERREIRA, sou estudante e estou aprendendo 
          desenvolvimento web com HTML, CSS e JavaScript.
        </p>
      </section>

      <section>
        <h2>Meus Projetos</h2>
        
        <Projeto 
          titulo="Projeto 1" 
          descricao="SITE ECOALERTA"
        />
        
        <Projeto 
          titulo="Projeto 2" 
          descricao="APP DE VENDAS" 
        />
      </section>
    </div>
  );
}

export default App;