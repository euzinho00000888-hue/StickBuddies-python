# Como transformar em .exe usando o CMD, git e gh

## 1. Instalar (uma vez só)
Abra o CMD (tecla Windows, digite `cmd`, Enter):

    winget install --id Git.Git -e
    winget install --id GitHub.cli -e

**Feche e abra o CMD de novo.** Crie uma conta em github.com se não tiver.

## 2. Entrar na conta

    gh auth login

Escolha: GitHub.com → HTTPS → Yes → Login with a web browser. Copie o código e cole no navegador.

    git config --global user.name "Seu Nome"
    git config --global user.email "seu@email.com"

## 3. Enviar o projeto
Extraia o zip e entre na pasta (a que tem o `stickbuddies.py`):

    cd /d "%USERPROFILE%\Downloads\StickBuddies-python"
    git init -b main
    git add .
    git commit -m "Versao em Python"
    gh repo create StickBuddies-python --private --source=. --push

## 4. Acompanhar e baixar o exe
O envio já dispara o Actions. Espere cerca de um minuto para aparecer e rode:

    gh run watch
    gh run download -n StickBuddies-windows -D exe
    start exe

O download é uma pasta: mantenha o `StickBuddies.exe` junto da pasta `_internal`. A memória e a configuração ficam ao lado do exe.

## 5. Depois de mudar algo

    git add .
    git commit -m "minha mudanca"
    git push

Para gerar de novo sem mudar nada: `gh workflow run build.yml`. Se der erro: `gh run view --log-failed`.

## Ligar a IA (opcional)
1. Crie uma chave em openrouter.ai/keys.
2. Clique com o botão direito no ícone laranja perto do relógio → **Configurar IA** (ou Ctrl+Alt+O).
3. Cole a chave, marque **Usar IA** e salve.

- O modelo `openrouter/free` é grátis, mas tem limite de uso e pode falhar às vezes. Os provedores podem registrar as mensagens.
- São enviados nomes, personalidades, necessidades e ações dos bonecos. Os títulos das janelas não vão como texto (mas aparecem nas capturas, se a visão estiver ligada).
- A chave fica em texto puro em `config.json`. Não compartilhe esse arquivo; defina um limite de gasto na chave.

## Testar sem gerar exe (precisa de Python e Node)

    pip install -r requirements.txt
    python stickbuddies.py --config

## Diferenças da versão original
- Eles escutam o som que sai do alto-falante padrão (não o microfone). O som é só medido, nunca salvo nem enviado.
- Para verem a tela: ligue a IA e marque **Deixar verem a tela**. Vem desligado. Cada pergunta envia uma captura da tela principal ao OpenRouter, então desligue antes de abrir senhas, conversas ou dados pessoais.
- Na pasta `music` (ao lado do exe), prefira `.ogg` ou `.wav`; `.mp3` pode não tocar.
- Para manter a memória antiga, copie o `memory.json` para a pasta do exe.
- O Windows SmartScreen pode avisar sobre um exe sem assinatura.
