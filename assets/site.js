(function(){
  var $=function(id){return document.getElementById(id)};

  // faixa de fotos: duplica as fotos para o movimento não ter emenda
  var trilho=$('trilho'),faixa=$('faixa'),pausa=$('pausa');
  if(trilho){
    Array.prototype.slice.call(trilho.children).forEach(function(f){
      var c=f.cloneNode(true);c.setAttribute('aria-hidden','true');
      c.querySelector('img').alt='';trilho.appendChild(c);
    });
    pausa.addEventListener('click',function(){
      var p=faixa.classList.toggle('parado');
      pausa.setAttribute('aria-pressed',p);pausa.textContent=p?'Continuar fotos':'Pausar fotos';
    });
  }

  // formulário monta a mensagem do WhatsApp (nada é enviado ao site)
  var form=$('form');
  if(form){
    var upd=function(){
      var v=function(id){return $(id).value.trim()};
      var t=['Olá! Vim pelo site da M&P Engenharia.',
        v('nome')&&'Nome: '+v('nome'),v('empresa')&&'Empresa: '+v('empresa'),v('cidade')&&'Cidade: '+v('cidade'),
        'Serviço: '+v('servico'),v('msg')&&'Mensagem: '+v('msg')].filter(Boolean).join('\n');
      $('enviar').href='https://wa.me/5531995611979?text='+encodeURIComponent(t);
    };
    form.addEventListener('input',upd);form.addEventListener('change',upd);
    form.addEventListener('submit',function(e){e.preventDefault()});upd();
  }
  if($('ano'))$('ano').textContent=new Date().getFullYear();
})();
