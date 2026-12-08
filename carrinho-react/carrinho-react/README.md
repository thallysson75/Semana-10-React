# Carrinho de compras com React

## Como executar

```bash
npm install
npm run dev
```

## Reflexão

**Por que não mutar o estado diretamente e qual a importância do spread operator?**

Se eu fizer `carrinho.push(item)`, o array continua sendo o mesmo, só mudou o conteúdo. O React compara a referência, então pode entender que nada mudou e não atualizar a tela. Usando `[...carrinho, item]` junto com a função que atualiza o estado, eu crio um array novo com os itens antigos mais o novo, e o React percebe a mudança e renderiza de novo.
