const disciplinas=["TLP","TIC","Matemática","Física","Química","D.T","Empreendedorismo","Língua Portuguesa","Inglês","Eletrotecnia","Ed. Física","SEAC","FAI"];

const area=document.getElementById("notasProf");
disciplinas.forEach((d,i)=>{
  area.innerHTML+=`<input type="number" min="0" max="20" step="0.1" id="nota${i}" placeholder="Nota de ${d} (0 a 20)">`;
});

function mostrar(tipo){
  document.getElementById("professor").classList.add("oculto");
  document.getElementById("aluno").classList.add("oculto");
  document.getElementById(tipo).classList.remove("oculto");
}

function guardar(){
  const id=document.getElementById("idProf").value.trim();
  const nome=document.getElementById("nomeProf").value.trim();
  const turma=document.getElementById("turmaProf").value.trim();
  if(!id||!nome){alert("Preenche o ID e o nome do aluno");return;}
  let notas=[];
  for(let i=0;i<disciplinas.length;i++){
    let n=parseFloat(document.getElementById("nota"+i).value);
    if(isNaN(n)||n<0||n>20){alert("Nota inválida em "+disciplinas[i]+". É de 0 a 20");return;}
    notas.push(n);
  }
  localStorage.setItem("aluno_"+id,JSON.stringify({id,nome,turma,notas}));
  document.getElementById("msgProf").textContent="Notas de "+nome+" guardadas com sucesso!";
}

function consultar(){
  const id=document.getElementById("idAluno").value.trim();
  const dados=localStorage.getItem("aluno_"+id);
  const res=document.getElementById("resultado");
  if(!dados){res.innerHTML="<p class='reprovado'>Aluno não encontrado</p>";return;}
  const a=JSON.parse(dados);
  let soma=a.notas.reduce((s,n)=>s+n,0);
  let media=soma/a.notas.length;
  let percentagem=(media/20)*100;
  let resultado=media>=10?"APROVADO":"REPROVADO";
  let classe=media>=10?"aprovado":"reprovado";
  let nivel=percentagem>=90?"Excelente":percentagem>=70?"Bom":percentagem>=50?"Suficiente":"Insuficiente";
  let linhas=disciplinas.map((d,i)=>`<tr><td>${d}</td><td>${a.notas[i]}</td></tr>`).join("");
  res.innerHTML=`<h3>${a.nome}</h3><p>ID: ${a.id} | Turma: ${a.turma}</p>
  <table><tr><th>Disciplina</th><th>Nota</th></tr>${linhas}</table>
  <p>Média Final: <b>${media.toFixed(1)}</b></p>
  <p>Desempenho: <b>${percentagem.toFixed(0)}% - ${nivel}</b></p>
  <div class="barra-fundo"><div class="barra" style="width:${percentagem}%">${percentagem.toFixed(0)}%</div></div>
  <p class="${classe}">${resultado}</p>`;
}
