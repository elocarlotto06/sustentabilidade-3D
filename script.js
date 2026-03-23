// Seleciona o botão usando o ID
const botao = document.getElementById('btnInterativo');

// Adiciona um "escutador de eventos" para o clique
botao.addEventListener('click', function() {
    
    // 1. Muda a cor de fundo da seção Hero para um verde oliva
    const hero = document.querySelector('.hero');
    hero.style.backgroundColor = '#558b2f'; 
    
    // 2. Mostra uma mensagem de alerta na tela
    alert('Parabéns! Você interagiu com o trabalho. Continue explorando os slides abaixo.');
    
    // 3. Muda o texto do botão
    botao.innerText = 'Concluído!';
});