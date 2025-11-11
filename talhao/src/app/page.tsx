"use client";

import { useState } from "react";

export default function NovoTalhao() {
  const [form, setForm] = useState({
    talhao: "",
    cultura: "",
    variedade: "",
    estagio: "",
    plantio: "",
    colheita: "",
    notas: "",
  });

  const handleCancelar = () => {
    setForm({
      talhao: "",
      cultura: "",
      variedade: "",
      estagio: "",
      plantio: "",
      colheita: "",
      notas: "",
    });
  };

  return (
    <div className="caixa-formulario">
      <h2 className="titulo-formulario">Minhas Plantações</h2>
      <form className="formulario">
        <label className="rotulo">Nome o talhão</label>
        <input
          type="text"
          name="talhao"
          placeholder="Ex: Talhão 4"
          className="campo"
          value={form.talhao}
        
        />

        <label className="rotulo">Cultura</label>
        <input
          type="text"
          name="cultura"
          placeholder="Soja"
          className="campo"
          value={form.cultura}
        
        />

        <label className="rotulo">Variedade</label>
        <input
          type="text"
          name="variedade"
          placeholder="Ex: BMX Potência RR"
          className="campo"
          value={form.variedade}

        />

        <label className="rotulo">Estágio Inicial</label>
        <input
          type="text"
          name="estagio"
          placeholder="Floração"
          className="campo"
          value={form.estagio}
        
        />

        <div className="grupo-duplo">
          <div className="campo-grupo">
            <label className="rotulo">Data do Plantio</label>
            <input
              type="date"
              name="plantio"
              className="campo"
              value={form.plantio}
           
            />
          </div>

          <div className="campo-grupo">
            <label className="rotulo">Data da Colheita</label>
            <input
              type="date"
              name="colheita"
              className="campo"
              value={form.colheita}
            
            />
          </div>
        </div>

        <label className="rotulo">Notas adicionais</label>
        <textarea
          name="notas"
          placeholder=""
          className="campo campo-texto"
          rows={4}
          value={form.notas}
         
        ></textarea>

        <div className="botoes">
          <button type="button" onClick={handleCancelar} className="botao botao-cancelar">
            Cancelar
          </button>
          <button type="submit" className="botao botao-salvar">
            Salvar
          </button>
        </div>
      </form>
    </div>
  );
}
// talhao/src/app/PageWrapper.tsx
