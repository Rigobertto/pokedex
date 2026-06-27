# ⚡ Pokedex

Uma aplicação Pokedex que consome a PokeAPI onde é possível navegar e pesquisar entre os Pokémon.

## 🎥 Demonstração

https://github.com/user-attachments/assets/6cbacbd8-6d76-46b2-a107-47cb62ca4296

---

## 🚀 Tecnologias Utilizadas

Este projeto foi desenvolvido utilizando as seguintes tecnologias:
- **[PokeAPI](https://pokeapi.co/)** (v16) - API de pokemons
- **[Next.js](https://nextjs.org/)** (v16) - Framework React
- **[React](https://react.dev/)** (v19) - Biblioteca JavaScript para construção de interfaces de usuário
- **[TypeScript](https://www.typescriptlang.org/)** - Superset do JavaScript que adiciona tipagem estática
- **[Tailwind CSS](https://tailwindcss.com/)** (v4) - Framework CSS utilitário
- **[shadcn/ui](https://ui.shadcn.com/)** - Componentes de interface reutilizáveis e acessíveis
- **[Lucide React](https://lucide.dev/)** - Biblioteca de ícones

## 🔌 Consumo da API

A aplicação utiliza a [PokéAPI](https://pokeapi.co/) pública para buscar os dados dos Pokémon. 
As requisições são feitas utilizando a função nativa `fetch` através de uma camada de serviço, tirando proveito do sistema de cache embutido do Next.js (com revalidação a cada 24 horas). Isso evita múltiplas requisições repetidas na rede e melhora consideravelmente a performance da Pokedex.

Os dados do Pokémon (como nome, tipos, imagens/sprites, altura, peso e atributos) são carregados baseados em buscas pelo ID ou pelo nome.
A URL base para consumo é https://pokeapi.co/api/v2/pokemon/{id}.

## 🛠️ Como Executar o Projeto

Siga os passos abaixo para rodar o projeto localmente na sua máquina.

### Pré-requisitos
- Node.js instalado
- NPM, Yarn, pnpm ou Bun

### Passo a Passo
1. Clone o repositório

```bash
git clone <https://github.com/rigobertto/pokedex.git>
```

2. Instale as dependências do projeto:
```bash
npm install
# ou
yarn install
# ou
pnpm install
```

3. Inicie o servidor de desenvolvimento:
```bash
npm run dev
# ou
yarn dev
# ou
pnpm dev
```

3. Abra [http://localhost:3000](http://localhost:3000) no seu navegador para ver o resultado.
