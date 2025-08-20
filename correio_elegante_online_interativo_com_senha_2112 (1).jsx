<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Correio Elegante 💌</title>
  <style>
    body {
      margin: 0;
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background: linear-gradient(to bottom, #ffc1cc, #fda4af, #f87171);
      overflow: hidden;
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
    }
    .card {
      background: rgba(255,255,255,0.85);
      backdrop-filter: blur(10px);
      border-radius: 24px;
      padding: 2rem;
      max-width: 500px;
      text-align: center;
      box-shadow: 0 10px 25px rgba(0,0,0,0.1);
    }
    input {
      padding: 0.5rem;
      border-radius: 12px;
      border: 1px solid #f87171;
      width: 60%;
      margin-bottom: 1rem;
      font-size: 1rem;
    }
    button {
      padding: 0.5rem 1rem;
      border-radius: 12px;
      border: none;
      background-color: #f87171;
      color: white;
      cursor: pointer;
      font-weight: bold;
      font-size: 1rem;
    }
    .hidden { display: none; }
    .floaty {
      position: absolute;
      font-size: 1.5rem;
      animation: floaty 6s linear infinite;
    }
    @keyframes floaty {
      0% { transform: translateY(0) translateX(0) scale(1); opacity: 0.6; }
      50% { opacity: 1; }
      100% { transform: translateY(-40px) translateX(8px) scale(1.06); opacity: 0; }
    }
  </style>
</head>
<body>
  <div class="card" id="envelope">
    <h1>Correio Elegante 💌</h1>
    <p>Uma cartinha especial só pra você</p>
    <button id="openBtn">Abrir Envelope</button>
  </div>

  <div class="card hidden" id="passwordCard">
    <h2>Digite a senha</h2>
    <input type="password" id="passwordInput" placeholder="••••">
    <div>
      <button id="unlockBtn">Desbloquear 💗</button>
    </div>
    <p id="errorMsg" style="color:#f87171;"></p>
  </div>

  <div class="card hidden" id="messageCard">
    <h2>Uma cartinha cheia de magia para você ✨</h2>
    <p>Nem a varinha das varinhas teria poder suficiente para desfazer o feitiço que você lançou em mim.<br><br>
Uiiiiiiiiiiiiiiiiiiiiiiiiiiii<br><br>
Você deve ter usado Lumos, porque só de aparecer já iluminou meu dia.<br><br>
Hihihihihihihihihihi</p>
    <p>— Com carinho, do seu admirador secreto</p>
    <button id="closeBtn">Fechar carta</button>
  </div>

  <script>
    const PASSWORD = '2112';
    const envelope = document.getElementById('envelope');
    const passwordCard = document.getElementById('passwordCard');
    const messageCard = document.getElementById('messageCard');
    const openBtn = document.getElementById('openBtn');
    const unlockBtn = document.getElementById('unlockBtn');
    const closeBtn = document.getElementById('closeBtn');
    const passwordInput = document.getElementById('passwordInput');
    const errorMsg = document.getElementById('errorMsg');

    openBtn.addEventListener('click', () => {
      envelope.classList.add('hidden');
      passwordCard.classList.remove('hidden');
    });

    unlockBtn.addEventListener('click', () => {
      if(passwordInput.value === PASSWORD) {
        passwordCard.classList.add('hidden');
        messageCard.classList.remove('hidden');
        errorMsg.textContent = '';
      } else {
        errorMsg.textContent = 'Senha incorreta. Tente de novo.';
      }
    });

    closeBtn.addEventListener('click', () => {
      messageCard.classList.add('hidden');
      envelope.classList.remove('hidden');
      passwordInput.value = '';
    });

    // Adicionar corações e gatinhos flutuantes
    const body = document.body;
    for(let i=0; i<20; i++){
      const span = document.createElement('span');
      span.classList.add('floaty');
      span.style.left = Math.random()*100 + '%';
      span.style.bottom = Math.random()*50 + 'px';
      span.textContent = (i%2===0)?'💗':(i%3===0)?'😺':'💖';
      body.appendChild(span);
    }
  </script>
</body>
</html>
