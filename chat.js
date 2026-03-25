document.getElementById('sendBtn').addEventListener('click', sendMessage);

function sendMessage() {
  const input = document.getElementById('messageInput');
  const message = input.value.trim();
  if (message === '') return;

  const chat = document.getElementById('chat');
  const msgDiv = document.createElement('div');
  msgDiv.className = 'msg right';
  msgDiv.innerHTML = `<div class="bubble right">${message}</div>`;
  
  chat.appendChild(msgDiv);
  input.value = '';

  // rola o chat para o fim
  chat.scrollTop = chat.scrollHeight;
}
