# Automação de Testes — Tainacan (Atividade Final Parte 2)

## Como executar os testes localmente
1. Instale as dependências:
   `npm install`
2. Execute a suíte de testes:
   `npm test`

## Normalização do Ambiente e Tratativas para Execução dos Testes

Durante a preparação do ambiente e a execução dos testes do **Tainacan**, foram realizadas as seguintes tratativas até a normalização completa:

1. **Clonagem e estrutura de diretórios:**
   - Clonagem dos repositórios `tainacan` e `tainacan-docker` no diretório do usuário (`~`) e conferência das URLs sem caracteres extras ao final.
2. **Disponibilização do `make` no terminal (UCRT64 / Git Bash):**
   - Como o `make` e o `pacman` não estavam disponíveis por padrão no ambiente, o binário do GNU Make (`make.exe`) foi adicionado a um diretório presente no `PATH` (verificado via `where git`) e validado com `make --version`.
3. **Configuração de containers e rede local:**
   - Verificação do serviço Docker/WSL2 e inicialização dos serviços do `tainacan-docker` com `make setup`, confirmando os containers ativos e o acesso em `http://localhost:8080` e `http://localhost:8080/wp-admin`.
4. **Ajuste de quebras de linha e permissões em scripts (`.sh`):**
   - Scripts com terminadores `CRLF` (`build.sh` e demais `.sh`) foram convertidos para `LF` (`sed -i 's/\r$//' ...`) e receberam permissão de execução (`chmod +x ...`), evitando falhas de execução no ambiente Linux do container.
5. **Atualização de reescrita de URLs (links permanentes):**
   - Execução de comandos `wp rewrite structure` e `wp rewrite flush` no serviço `wordpress` (com `MSYS_NO_PATHCONV=1` no Git Bash para evitar conversão indevida de caminhos) e validação em janela anônima para eliminar redirecionamentos em cache.
6. **Validação da suíte de testes:**
   - Após a normalização do ambiente e da base de testes, a execução da suíte passou a ocorrer de forma estável, permitindo registrar os cenários de teste, o ciclo do defeito e a regressão.