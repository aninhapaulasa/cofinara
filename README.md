# Cofinara

Aplicação web demonstrativa de cadastro, acesso e gerenciamento de informações pessoais, desenvolvida em Angular 22.

O Cofinara nasceu como um projeto acadêmico em Angular 6 (chamado originalmente A-A) e foi modernizado para Angular 22, com interface responsiva e identidade visual própria.

> **Aviso:** este projeto é uma demonstração local. Não há backend nem autenticação segura. Não use informações pessoais reais.

## Sobre o projeto

O Cofinara permite cadastrar um usuário, acessar o sistema informando o CPF e consultar as informações cadastradas em uma página de perfil. Toda a informação fica no navegador de quem usa a aplicação.

A modernização preservou a estrutura e as telas do projeto original e atualizou a plataforma, a interface, a responsividade e a navegação.

## Funcionalidades implementadas

- **Página inicial** com título animado (Typed.js).
- **Cadastro de usuário** organizado em Informações, Endereço e Contatos, com validação de nome, CPF (11 dígitos) e e-mail.
- **Login demonstrativo por CPF**, com mensagens para CPF vazio, inválido ou não cadastrado.
- **Perfil** com as informações cadastradas (rota `/home-logada`).
- **Proteção de acesso ao Perfil**: sem sessão, o usuário é enviado para Acesso Negado.
- **Páginas de Cadastro Concluído** (redireciona para o Login após 5 segundos) **e Acesso Negado**.
- **Navegação responsiva**, com menu recolhível em telas pequenas que fecha após a navegação.

### Rotas

| Rota | Página |
|---|---|
| `/` | Página inicial |
| `/cadastro-clientes` | Cadastro |
| `/cadastro-concluido` | Cadastro concluído |
| `/login` | Login |
| `/home-logada` | Perfil (protegida) |
| `/acesso-negado` | Acesso negado |
| qualquer outra | Redireciona para `/` |

### Armazenamento local

- O cadastro é salvo no `localStorage`, na chave `cadastro`. Há um único cadastro por navegador; um novo cadastro válido substitui o anterior.
- A sessão é registrada no `sessionStorage`, na chave `cofinara-sessao`, com o CPF do usuário. Ela termina ao fechar a aba ou o navegador.
- O acesso ao Perfil é liberado quando o CPF da sessão coincide com o CPF cadastrado.

## Tecnologias utilizadas

- Angular 22 (módulos NgModule), Angular Material 22 e TypeScript.
- RxJS 6.
- Bootstrap 4 e jQuery.
- Typed.js (animação do título da página inicial).
- Karma e Jasmine para os testes unitários.
- Docker (opcional) para executar a aplicação com Node.js 24.21.0.

Node.js 24.21.0 e npm 11.19.0 foram usados na validação.

## Identidade visual — Amber Walnut Morning

A paleta é centralizada em variáveis CSS no arquivo `src/styles.css`.

| Cor | Hexadecimal | Uso |
|---|---|---|
| Gelo | `#EBEFEE` | Fundo das páginas |
| Bege | `#CCB499` | Bordas e detalhes |
| Caramelo | `#C8906D` | Elementos secundários |
| Terracota | `#BB6C43` | Destaques da marca |
| Nogueira | `#4A413C` | Cabeçalho, rodapé, títulos e textos |

Além dessas, a interface usa branco para cards e formulários e um terracota mais escuro (`#A65330`) nos botões principais, com texto branco. Cores semânticas de erro são mantidas para comunicar estados. A tipografia usa a pilha de fontes do sistema, sem dependências externas.

## Como executar o projeto

### Com Docker

Com Docker instalado e em execução, abra o PowerShell no diretório do projeto. Crie um volume para as dependências e instale as versões do arquivo de lock:

```powershell
docker volume create cofinara-node-modules
docker run --rm -v "${PWD}:/workspace" -v cofinara-node-modules:/workspace/node_modules -w /workspace node:24.21.0 npm ci
```

`npm ci` recria o conteúdo de `node_modules` no volume. Não execute esse comando sobre um volume com dados que queira preservar.

Inicie o servidor:

```powershell
docker run --rm -p 127.0.0.1:4200:4200 -v "${PWD}:/workspace" -v cofinara-node-modules:/workspace/node_modules -w /workspace node:24.21.0 npm start -- --host 0.0.0.0 --port 4200 --poll 2000
```

Abra `http://localhost:4200/` e interrompa o servidor com `Ctrl+C`. O polling permite detectar alterações no bind mount do Windows.

Para compilar usando o mesmo volume:

```powershell
docker run --rm -v "${PWD}:/workspace" -v cofinara-node-modules:/workspace/node_modules -w /workspace node:24.21.0 npm run build
docker run --rm -v "${PWD}:/workspace" -v cofinara-node-modules:/workspace/node_modules -w /workspace node:24.21.0 npm run build -- --configuration production
```

### Sem Docker

No diretório do projeto:

```bash
npm install
npm start
```

Abra `http://localhost:4200/`. Para compilar:

```bash
npm run build
npm run build -- --configuration production
```

Para os testes unitários, com Chrome instalado:

```bash
npm test -- --watch=false --browsers=ChromeHeadless
```

## Estrutura de pastas

```
cofinara/
├── e2e/                      # Teste e2e legado (Protractor), não validado
├── src/
│   ├── app/
│   │   ├── acesso-negado/        # Página de acesso negado
│   │   ├── app-routing/          # Rotas da aplicação
│   │   ├── cadastro-clientes/    # Formulário de cadastro
│   │   ├── cadastro-concluido/   # Confirmação de cadastro
│   │   ├── content/              # Página inicial
│   │   ├── footer/               # Rodapé
│   │   ├── header/               # Cabeçalho e menu
│   │   ├── home-logada/          # Perfil
│   │   ├── login/                # Login por CPF
│   │   └── modal-not-cadastro/   # Diálogo de CPF inválido
│   ├── karma.conf.js             # Configuração do Karma
│   └── styles.css                # Estilos globais e paleta
├── auth.guard.ts             # Proteção da rota do Perfil
├── auth.service.ts           # Sessão e acesso demonstrativos
├── angular.json
└── package.json
```

## Testes e validação

Resultados confirmados na modernização:

- **Build Angular:** aprovado.
- **Fluxos funcionais:** validados manualmente no navegador (cadastro, login, perfil, proteção de acesso, navegação, menus e páginas auxiliares), com dados fictícios.
- **Responsividade:** verificada em 1280px, 768px e 375px, com as dimensões reais da janela confirmadas e sem rolagem horizontal.
- **Testes unitários:** 21 testes aprovados e nenhuma falha.

Os testes unitários foram executados com Karma/Jasmine em um container Docker temporário, com o Chrome Headless instalado no computador local (host) conectado ao servidor do Karma. A imagem oficial do Node não inclui Chrome; por isso, para rodar `npm test` diretamente dentro do container seria necessário disponibilizar um navegador.

Não existe suíte end-to-end automatizada validada. O teste e2e legado (Protractor) não foi atualizado nem executado.

## Limitações da versão demonstrativa

**O cadastro e o acesso são somente uma demonstração local.**

- Não há backend, banco de dados nem autenticação segura.
- Os dados ficam no `localStorage` do navegador, sem criptografia, e o acesso depende de uma marca no `sessionStorage`.
- O CPF não é uma senha: o login só confere se o CPF informado é o cadastrado, e a validação do CPF verifica apenas se há 11 dígitos. O acesso pode ser contornado.
- Existe um único cadastro por navegador.
- Os menus Categorias e Serviços aparecem identificados como indisponíveis. Não são funcionalidades implementadas, assim como os demais módulos do projeto original.
- O projeto ainda usa builders Webpack e ferramentas legadas de teste. A auditoria npm aponta vulnerabilidades em dependências de desenvolvimento.
- Não execute o servidor de desenvolvimento como servidor de produção.

## Histórico e modernização do projeto

1. **Projeto original:** aplicação acadêmica em Angular 6, chamada A-A.
2. **Atualização da plataforma:** migração para Angular 22, com execução via Docker, mantendo a estrutura e as telas existentes.
3. **Modernização da interface:** Home, Cadastro, Login e Perfil redesenhados em cards responsivos, com rodapé fixo ao fim da página, páginas auxiliares corrigidas e cabeçalho com menu responsivo que fecha após a navegação.
4. **Revisão dos fluxos:** correção do erro de rota inexistente (agora redireciona para a página inicial) e atualização dos textos, que deixaram de apresentar o projeto como sistema de finanças.
5. **Identidade visual:** aplicação da paleta Amber Walnut Morning com variáveis CSS globais.
6. **Validação final:** build, fluxos, responsividade em 1280px, 768px e 375px e 21 testes unitários aprovados.
