# Changelog

Todas as mudanças relevantes do projeto. Formato [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/), versões [SemVer](https://semver.org/lang/pt-BR/). Regras de manutenção: skill `.claude/skills/changelog/SKILL.md`.

## [Não lançado]

## [2.3.3] - 2026-11-28

### Alterado
- Aviso de cookies passa a ser só informativo: texto novo ("Aviso de Cookies"), um único botão "Ok" e o aviso aparece em todo acesso ao site (o "Ok" só fecha o aviso naquela visita, nada é gravado). O Google Analytics (GA4) fica sempre ativo em produção, sem depender de aceite.

### Removido
- Botões "Aceitar"/"Cancelar" do aviso de cookies e o `ConsentService`, que guardava o aceite em `localStorage` e condicionava o carregamento do GA4.

## [2.3.2] - 2026-11-28

### Adicionado
- `site-factory/`: motor reutilizável para criar landing pages em Angular a partir de um brief (texto + link do Figma). Inclui o contrato `site-spec.json` (schema + validador), o `verifier` com Playwright e axe, template de brief e o mapeador de Figma por API REST (todas as páginas do arquivo; token em `~/.config/site-factory/.env`, fora do repositório).
- Agentes `intake`, `designer`, `builder` e `verifier` em `.claude/agents/`; skills `angular-conventions`, `landing-sections` e `changelog`.
- Templates de deploy `vercel-static` e `aws-static` (S3 + CloudFront via CloudFormation, role OIDC do GitHub, workflows) em `site-factory/deploy-templates/`, aplicados por `apply.mjs` só para o provedor escolhido no spec; não criam workflows se o repositório já tem deploy do mesmo provedor.
- `figma-map.mjs check`: confere se cada `figmaNode` do spec existe no Figma.
- Campo `locales.fallback` no `site-spec` (idioma para quem não tem cookie nem `Accept-Language` conhecido).
- Agente `strategist` (pequeno e opcional), skill `/build-landing <cliente>` (pipeline retomável com três portões humanos) e `site-factory/status.mjs` (etapa do pipeline descoberta pelos artefatos).
- Modo `project.contentMode: placeholder` (Lorem Ipsum de tamanho realista): o spec só aceita Lorem nesse modo e o verifier avisa se ele aparecer no site (`placeholder-content`).
- Prova do pipeline com o cliente fictício `studio-aurora` (landing de 3 seções, deploy AWS estático, textos em Lorem Ipsum): verifier completo aprovado sem alterar o motor. Resultado e lacunas em `site-factory/ROADMAP.md`.
- QA visual assistido: agente `qa-visual`, skill `/qa-visual`, `verifier/qa-capture.mjs` (recortes, estilos medidos, altura vs. Figma e achados automáticos como palavra quebrada) e `figma-map.mjs variants`/`image`. Campo `figmaVariants` no `site-spec` (desktop/mobile x light/dark). O QA classifica cada achado como automático (fonte da verdade escrita, correção local e reversível), dependente do usuário ou ignorado, e só leva ao usuário o que depende dele.
- QA visual de mobile e dark na `studio-aurora`: 21 itens corrigidos, geometria e cores conferidas contra o Figma.
- Segurança: risco aceito do GHSA-vfj7-8cjw-p6xm (`braces <= 3.0.3` via Stylelint), sem correção publicada, só em dependência de desenvolvimento (produção em 0); revisar quando o upstream corrigir. A crítica em ferramenta de desenvolvimento passa a barrar, como em produção.
- Agente `resolved-vulnerability`: degrau 4 (trocar a biblioteca quando a escolhida não tem correção publicada), com critérios, protótipo isolado e limite (nunca enfraquecer regra do projeto).
- `bem-block` resolve BEM aninhado (`&__x`, `&--y`) com o parser de SCSS e detecta regra duplicada no mesmo contexto; template de Stylelint passa a estender `stylelint-config-recommended-scss` (a `standard` traz formatação que o Prettier cobre); `templates/angular/CLAUDE.md` substitui o gerado pelo Angular (template inline deixa de ser recomendado).
- Fase 6: skill `clean-code-angular` (padrão de código com exemplos de como não fazer) e portão `code-quality` (`verifier/code-quality.mjs`, sem navegador): ESLint com limites numéricos, Stylelint com BEM e tokens, testes só na lógica com 100% de cobertura, `.html`/`.scss` separados, tokens sem ponta solta. Templates em `templates/angular/` (ESLint, Stylelint, `_breakpoints.scss`). Campo `quality.mode` (`enforce`/`report`) no spec. Provado na `studio-aurora` (refatorada sem mudar o visual).
- Smoke de interação no `verifier` (checks `interaction-toggles`, `interaction-anchors`, `focus-indicator`): menus e diálogos (foco, Escape, painel fechado), `aria-pressed`, âncoras e indicador de foco, validado com 12 defeitos plantados e nos dois sites.
- `design.variants` no `site-spec`; o `status.mjs` não libera o `builder` enquanto faltar variante mapeada ou medida de mobile/dark no documento de design.
- Relatório do verifier também por cliente (`reports/by-client/`); o `status.mjs` passa a ler o do cliente certo.
- Convenção de contato na skill `landing-sections`: telefone sem quebra; e-mail quebra só antes do `@`.
- Fase 7a: template de repositório. `site-factory/template/` (manifesto, arquivos genéricos e `export.mjs`, que gera e verifica o template contra vazamento e referência quebrada), `site-factory/bootstrap.mjs` (pré-requisitos e dependências), cliente `example`, CI opcional `templates/ci/code-quality.yaml` e `templates/angular/i18n-multilocale.md`. O template passa a ser a fonte do motor; a prova com outro Figma é a fase 7b.
- Agentes, skills e docs do motor generalizados (sem referência ao site e ao cliente pessoais).
- Fase 7b (prova do template com o Figma do OrangeBank, cópia descartável): `figma-map.mjs assets` exporta ícones, logos e imagens listados em `clients/<id>/assets.json` para `public/assets/`; `figma/contrast.mjs` confere o contraste WCAG dos pares de cor do Figma antes do `builder` (o `designer` passa a entregar a seção "Contraste"); seção `status: deferred` e `openQuestions` opcionais (`{text, blocking:false}`) permitem build parcial e não travam o `status.mjs`; `validate.mjs --ready` exige ao menos uma seção `ready`; `apply.mjs` cria o `.nvmrc`; a receita do `builder` cobre `outputMode: static` (remove as sobras do `--ssr`) e a fonte self-hosted. Testes: `node --test site-factory/spec/validate.test.mjs site-factory/figma/lib/*.test.mjs`.
- `intake` deixa de perguntar ao usuário o que é do pipeline (quem extrai e aprova os textos).
- `site-factory/template/sync.mjs --to <repo do template>`: exporta e verifica, compara, deixa o template idêntico à exportação (sem tocar em `.git` e `node_modules`, removendo o que sobra) e roda os testes do motor; para na primeira falha e nunca commita nem envia. Decisão em `lib/sync-plan.mjs` (testada). Fluxo em `site-factory/template/README.md`.
- Refino pós-prova: `verifier` rola a página até o fim antes de conferir imagens e fotografar (imagens `loading="lazy"` apareciam em branco nas capturas e o `broken-images` passava em falso; `lib/lazy-images.mjs` testado), abre as capturas de menor viewport e tema escuro e reconhece risco de auditoria já registrado; `figma-map.mjs fx` (rotação, blend, filtros, efeitos e trechos de texto com estilo próprio) e saída padrão sempre na raiz do repo; `assets` reconhece webp/avif como versão otimizada e há um manifesto de assets por cliente; `status.mjs` exige assets exportados antes do `builder` e mostra a causa quando o validador não roda; `verifier/qa-compose.mjs` gera o lado a lado Figma × site; `designer` reescrito (só scripts REST, sem MCP; seção de decisões intencionais obrigatória); skill `qa-visual` confere conflito entre decisões antes de aplicar e usa página de decisões quando há a ferramenta `Artifact`; regras novas em `landing-sections` (texto com destaque/negrito parcial, chaves de header/footer) e `clean-code-angular` (controle sem ação, imagem, scrim mínimo).
- Fase 7b (fechamento): `verifier` ganha o check `a11y-contrast-manual` (aviso para contraste que o axe não mediu, como texto sobre imagem); `figma-map.mjs assets` não sobrescreve arquivo existente (`--force`); regras novas no `builder` (coordenadas relativas à seção, sem controle sem ação, imagem em WebP, scrim mínimo), no `designer` (nó de referência das coordenadas, contraste sobre imagem exportada), no `qa-visual` (capturas novas por rodada) e na skill `build-landing` (pontos que o pipeline não pega sozinho). Cliente de prova `orangebank` em `site-factory/clients/orangebank/` (projeto em `site-factory/sandbox/orangebank/`, ignorado pelo git).
- Campo `deploy` no `site-spec` (provedor, formato do build, ambientes), para o pipeline ser agnóstico de provedor.
- Servidor MCP `angular-cli` no `.mcp.json` da raiz.

### Alterado
- `builder`: padrão `clean-code-angular` obrigatório (vence o `CLAUDE.md` gerado pelo Angular), testes só na lógica com teste primeiro, modo adoção de qualidade para projetos existentes.
- Pipeline de site: experimentos, refatorações e QA em projetos oficiais ficam limitados a cópias em `site-factory/sandbox/`; mudanças no original exigem autorização explícita.
- `verifier`: auditoria separada em dependências de produção e ferramentas de desenvolvimento; vulnerabilidade crítica em qualquer uma reprova, alta ou moderada avisa.
- `designer` passa a tratar mobile, dark e menus como variantes de design (`figmaVariants`), não só desktop; `builder` ganha o modo ajustes (QA).
- `verifier`: servidor estático e descoberta do spec extraídos para `verifier/lib/site.mjs` (compartilhados com o QA).
- Agente `resolved-vulnerability` reescrito: escada de preferência (atualização compatível com a família `@angular/*` junta, depois faixa de pacote direto, `overrides` só para transitivo sem correção do pai), nunca `--force`, major e "sem correção" reportados e não aplicados. Ensaiado e executado no `angular-app`.
- Verifier: novo check `npm-audit`; relatório sempre em `site-factory/reports/latest/`; telas limpas a cada execução; overflow nomeia o elemento culpado; canonical conhece o spec do cliente.
- `builder`: receita de criação de projeto validada em projeto novo (flags do `ng new`, lint, `$localize`, `sourceLocale`, `lang`), política de instalação e de auditoria; template de ESLint em `site-factory/templates/angular/`.
- `apply.mjs`: projeto de sandbox é tratado como raiz do próprio repositório; workflows AWS de produção ganham portão de `npm audit` crítico.
- Schema do `site-spec`: seção `draft` pode ter só estrutura; conteúdo mínimo passa a ser exigido apenas em `ready`/`migrated`.
- `designer` e `builder` generalizados; `angular-scaffold` e `angular-components` foram fundidos no `builder`.
- Lições de bugs de Angular e CSS saíram de `docs/ai-instructions.md` para a skill `angular-conventions`.
- `docs/ai-instructions.md`: descreve o legado e o Angular convivendo e deixa de proibir Angular.

### Corrigido
- QA visual: palavras hifenizadas e imagens com `object-fit` não geram falsos positivos; capturas indisponíveis são registradas sem interromper a medição. Verificar uma cópia não sobrescreve o relatório do projeto oficial.

### Segurança
- `angular-app`: atualizada a família `@angular/*` para 22.2.1 (dentro de `^22.1.0`) e aplicado `npm audit fix` sem `--force`, zerando o `npm audit` (antes: 2 críticas, 3 altas, 2 moderadas). Corrige DoS por SSR no `@angular/router` e no `@angular/platform-server`, prototype pollution/RCE no `piscina` (via `@angular/build`), DoS no `brace-expansion` e falhas no `fast-uri` e no `ip-address`. Só o `package-lock.json` mudou; sem `overrides`.
- `angular-app`: família `@angular/*` atualizada para 22.3.0 (dentro de `^22.1.0`) e `npm audit fix` sem `--force`, zerando o `npm audit` (antes: 5 altas, 12 moderadas, 1 baixa). Corrige `@modelcontextprotocol/server` e `zod` (via `@angular/cli`), `vite` (via `@angular/build`), `undici`, `fast-uri` e `@vitest/mocker`. Adicionado `overrides` de `minimatch` `^11.0.1` restrito ao `typescript-eslint` (fixado em 8.67.0, que pede o `minimatch` `^10` vulnerável a GHSA-g3hv-75wg-m249); remover quando o `typescript-eslint` for atualizado para ≥ 8.73.
- Raiz: removido o `rimraf` (devDependency sem uso em scripts, workflows ou código), única origem de `glob` e `minimatch` vulneráveis (GHSA-3g3m-2fjr-6pw4, GHSA-g3hv-75wg-m249; 3 moderadas). Removido também o `overrides` de `minimatch`, que prendia a faixa vulnerável `^9`. `npm audit` da raiz zerado sem `--force`.

### Removido
- `docs/design-tokens.css`: duplicado e desatualizado; os tokens vivem em `angular-app/src/styles/_tokens.scss`.
- Procedimentos e pontes antigos de `designer`, `angular-scaffold` e `angular-components` em `docs/agent-rules/` e `.github/agents/`.

## [2.3.1] - 2026-09-28

### Adicionado
- Capturas do site em PDF.

### Corrigido
- PDFs do currículo completos e conteúdo do currículo sincronizado com o site.

## Histórico anterior

Versões anteriores estão nas tags do git (`v1.0.0` a `v2.3.0`). A narrativa detalhada da migração para Angular (decisões, bugs e correções, 06–09/2026) está no "Log de evolução" de `docs/PLANO-MIGRACAO-ANGULAR.md` e de `docs/design-system.md`; esses registros ficam onde estão.
