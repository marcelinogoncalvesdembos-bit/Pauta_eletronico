let alunos=[];

const caixas=document.querySelectorAll('.caixa');
const areaCadastro=caixas[0];
const areaPauta=caixas[1];
const campos=document.querySelectorAll('input');
const corpo=document.querySelector('tbody');
const botoes=document.querySelectorAll('button');

function mostrarPauta(){
  corpo.innerHTML='';
  alunos.forEach(function(a){
    const percentagem=Math.round(a.nota/20*100);
    const resultado=a.nota>=10?'APROVADO':'REPROVADO';
    const classe=a.nota>=10?'aprovado':'reprovado';
    corpo.innerHTML+='<tr><td>'+a.nome+'</td><td>'+a.disciplina+'</td><td>'+a.nota+'</td><td class="'+classe+'">'+resultado+'</td><td><div class="barra-fundo"><div class="barra" style="width:'+percentagem+'%">'+percentagem+'%</div></div></td></tr>';
  });
  areaCadastro.classList.add('oculto');
  areaPauta.classList.remove('oculto');
}

function cadastrar(){
  const nome=campos[0].value.trim();
  const disciplina=campos[1].value.trim();
  const nota=parseFloat(campos[2].value);

  if(!nome||!disciplina||isNaN(nota)||nota<0||nota>20){
    alert('Preenche nome, disciplina e nota de 0 a 20');
    return;
  }

  alunos.push({nome:nome,disciplina:disciplina,nota:nota});

  campos[0].value='';
  campos[1].value='';
  campos[2].value='';
  campos[0].focus();

  alert('Aluno cadastrado! Total: '+alunos.length+'. Podes cadastrar outro.');
}

botoes.forEach(function(botao){
  const texto=botao.textContent.toLowerCase();
  if(texto.includes('cadastrar')) botao.onclick=cadastrar;
  if(texto.includes('pauta')) botao.onclick=mostrarPauta;
});

const voltar=document.createElement('button');
voltar.textContent='Cadastrar outro aluno';
voltar.style.marginTop='18px';
voltar.onclick=function(){
  areaPauta.classList.add('oculto');
  areaCadastro.classList.remove('oculto');
};
areaPauta.appendChild(voltar);
