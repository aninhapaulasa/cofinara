# Cofinara

Projeto acadêmico de interface web para finanças pessoais, originalmente chamado A-A e modernizado de Angular 6 para Angular 22. O Cofinara preserva a estrutura e as telas do projeto original.

## Tecnologias e requisitos

- Angular e Angular Material 22, TypeScript, RxJS e Bootstrap.
- Node.js 24.21.0 e npm 11.19.0 foram usados na validação.

## Executar com Docker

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

Abra `http://localhost:4200/`; interrompa o servidor com `Ctrl+C`. O polling permite detectar alterações no bind mount do Windows.

Para compilar usando o mesmo volume:

```powershell
docker run --rm -v "${PWD}:/workspace" -v cofinara-node-modules:/workspace/node_modules -w /workspace node:24.21.0 npm run build
docker run --rm -v "${PWD}:/workspace" -v cofinara-node-modules:/workspace/node_modules -w /workspace node:24.21.0 npm run build -- --configuration production
```

## Executar sem Docker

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

A imagem oficial do Node usada acima não inclui Chrome. Para executar os testes dentro do Docker é necessário disponibilizar um navegador para o Karma; o comando acima utiliza o Chrome instalado no ambiente local.

## Telas e limitações

Há página inicial, cadastro, confirmação, login, perfil e acesso negado. O perfil exibe os dados cadastrados localmente. As opções de categorias e serviços estão identificadas como indisponíveis; os módulos financeiros do projeto original não estão implementados.

**O cadastro e o acesso são somente uma demonstração local.** Os dados são armazenados no `localStorage` do navegador e o acesso depende de uma marca de sessão no `sessionStorage`. O CPF não é uma senha, a validação confere apenas se contém 11 dígitos, e o acesso pode ser contornado. Não há servidor, autenticação segura ou proteção de dados: não use informações pessoais reais.

O projeto ainda usa builders Webpack e ferramentas legadas de teste; há vulnerabilidades em dependências de desenvolvimento na auditoria npm. O teste e2e legado não foi atualizado nem validado. Não execute o servidor de desenvolvimento como servidor de produção.
