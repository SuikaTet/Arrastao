/* Conteúdo*/
const words = [
  "Caixa","Estoque","Capital Social","Veículos","Financiamentos",
  "Duplicatas a receber","Reserva de lucros","Fornecedor","Contas a pagar","Salários a pagar","Equipamentos",
  "Terrenos","Intangível","Imobilizado","Máquinas","Prédios"
];

/*Respostas corretas primeiro exercicios */
const answers1 = {
  "Bens": ["Caixa","Estoque","Veículos","Equipamentos","Terrenos","Intangível", "Imobilizado","Máquinas","Prédios"],
  "Direitos": ["Duplicatas a receber"],
  "Obrigações": ["Capital Social","Financiamentos","Reserva de lucros","Fornecedor","Contas a pagar","Salários a pagar"],
};
/*Respostas corretas segundo exercicios */
const answers2 = {
  "Ativo": ["Caixa","Estoque","Veículos","Duplicatas a receber","Equipamentos","Terrenos","Intangível","Imobilizado","Máquinas","Prédios"],
  "Passivo": ["Capital Social","Financiamentos","Reserva de lucros","Fornecedor","Contas a pagar","Salários a pagar"],
};

function createWord(word,bankId){
  const el = document.createElement('div');
  el.className = 'word';
  el.draggable = true;
  el.textContent = word;
  el.dataset.word = word;
  el.dataset.bank=bankId;

el.addEventListener('dragstart', e=>{
    e.dataTransfer.setData('text/plain', word);
    e.dataTransfer.setData('bank',bankId);
    setTimeout(()=> el.style.display="none", 0);
  });
  el.addEventListener('dragend', ()=>el.style.display="inline-block");
  return el;
  };

function renderBank(bankId){
  const bankEl=document.getElementById('bank'+bankId);
  bankEl.innerHTML = '';
  words.forEach(w => bankEl.appendChild(createWord(w,bankId)));
}

document.querySelectorAll('.category').forEach(cat=>{  
  cat.addEventListener('dragover', e=>{
    e.preventDefault();
    cat.classList.add('over');
  });
  cat.addEventListener('dragleave', ()=> cat.classList.remove('over'));
  cat.addEventListener('drop', e=>{
    e.preventDefault();
    cat.classList.remove('over');
    const word = e.dataTransfer.getData('text/plain');
    const bankId=e.dataTransfer.getData('bank');
    const el=document.querySelector(`.word[data-word='${word}'][data-bank='${bankId}']`);
   if(el) cat.appendChild(el);
  });
});

document.getElementById('checkAll').addEventListener('click', ()=>{
  let correct=0,total=0;
  document.querySelectorAll('.word').forEach(w=>{
    const cat=w.parentElement.dataset.category;
    const bank=w.dataset.bank;
    let isCorrect=false;
    if(bank==="1" && answers1[cat]?.includes(w.dataset.word)) isCorrect=true;
    if(bank==="2" && answers2[cat]?.includes(w.dataset.word)) isCorrect=true;

    if(cat){ // só conta se estiver numa categoria
      total++;
      if(isCorrect){w.classList.add('correct');w.classList.remove('wrong');correct++;}
      else {w.classList.add('wrong');w.classList.remove('correct');}
    } else { w.classList.remove('correct','wrong'); }
  });
  document.getElementById('result').textContent=`Corretas: ${correct} / ${total}`;
});

// Resetar tudo
document.getElementById('resetAll').addEventListener('click', ()=>{
  document.querySelectorAll('.category .word').forEach(w=>w.remove());
  renderBank(1); renderBank(2);
  document.getElementById('result').textContent='';
});

renderBank(1); renderBank(2);

