# Construtor de Formação de Futebol - Blue Lock

Um aplicativo web interativo para criar formações de futebol 5x5 e 8x8 com personagens do Blue Lock.

## Recursos

- **Modos de Jogo**: Suporte para formações 5x5 e 8x8
- **Formações Pré-definidas**: Várias formações disponíveis para cada modo
- **Jogadores Personalizáveis**:
  - Adicione seus próprios jogadores com fotos
  - Use personagens pré-carregados do Blue Lock
- **Interface Intuitiva**:
  - Arraste e solte jogadores nas posições
  - Clique em uma posição para selecionar um jogador
  - Interface responsiva que funciona em dispositivos móveis
- **Salve Suas Formações**: Exporte sua formação como imagem

## Como Usar

1. **Selecione o Modo de Jogo**: Escolha entre 5x5 ou 8x8
2. **Escolha uma Formação**: Selecione entre as formações disponíveis
3. **Adicione Jogadores**:
   - Arraste jogadores do painel lateral para o campo
   - Ou clique em uma posição no campo para selecionar um jogador
4. **Personalize**:
   - Arraste os jogadores para ajustar suas posições
   - Use o botão "Reiniciar" para limpar o campo
5. **Salve Sua Formação**: Exporte como imagem (disponível na versão completa)

## Tecnologias Utilizadas

- HTML5, CSS3 e JavaScript puro (Vanilla JS)
- Drag and Drop API para interatividade
- Design responsivo com CSS Grid e Flexbox
- Ícones do Font Awesome

## Instalação

1. Clone este repositório:
   ```bash
   git clone https://github.com/seu-usuario/blue-lock-formation-builder.git
   ```
2. Navegue até o diretório do projeto:
   ```bash
   cd blue-lock-formation-builder
   ```
3. Abra o arquivo `index.html` no seu navegador

## Personalização

### Adicionando Novos Jogadores

1. Clique em "Adicionar Jogadores"
2. Selecione as imagens dos jogadores que deseja adicionar
3. Arraste os jogadores para o campo ou clique nas posições para atribuí-los

### Adicionando Novas Formações

Para adicionar novas formações, edite o arquivo `script.js` e adicione suas formações personalizadas no objeto `formations`.

## Licença

Este projeto está sob a licença MIT - veja o arquivo [LICENSE](LICENSE) para detalhes.

## Créditos

- Personagens do Blue Lock © Muneyuki Kaneshiro, Yusuke Nomura, Kodansha
- Ícones por [Font Awesome](https://fontawesome.com/)
- Fonte Roboto do Google Fonts
