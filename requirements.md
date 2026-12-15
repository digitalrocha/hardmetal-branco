# Requisitos — Hard Metal Serralheria (landing page)

Baseado em https://www.hardmetal.com.br/ (site Wix da própria empresa). O usuário pediu um
site de uma página, moderno e responsivo, com todas as informações do site original
(endereço em Porto Alegre, telefones, serviços e imagens), para anunciar no Google Ads.

## Conteúdo (do site original)
- Empresa: Serralheria Hard Metal, +26 anos no ramo.
- Endereço: Rua Prof. Carvalho de Freitas, 519 — Teresópolis, Porto Alegre - RS.
- WhatsApp: (51) 99806-7006 · Fixo: (51) 3377-0494 · Facebook: facebook.com/hardmetal.serralheria
- Serviços: portões (social, deslizante, basculante, contra peso, cortina, pantográfico);
  grades (segurança, fechamento, área de serviço, artística); janelas (basculante, de correr,
  maxi ar); escadas (caracol, marinheiro, com corrimão, sob medida); sacadas e guarda-corpos;
  portas de aço; estruturas metálicas e mezaninos.
- Público: residências, construtoras, engenheiros, arquitetos, edifícios, condomínios, empresas.
- Visão: ser empresa de referência pela qualidade de produtos, serviços e relacionamento.
- Imagens: fotos reais do site (slideshow e logo) reutilizadas em hero, serviços e galeria.

## Funcional
- Página única com âncoras: Início, Serviços, Obras, Sobre, Como funciona, Localização, Orçamento.
- Botões de WhatsApp com mensagem pré-preenchida (geral e por serviço) em todos os pontos-chave.
- Formulário de orçamento que monta a mensagem e abre o WhatsApp (sem backend).
- Galeria com filtros por categoria e lightbox.
- Mapa Google embed e link "Como chegar".
- Barra fixa mobile (Ligar / WhatsApp / Como chegar) e botão flutuante no desktop.
- No mobile, exibir por inteiro o título "Orçamento rápido e sem compromisso" na faixa de CTA, sem corte e sem ocultar a barra fixa inferior.
- Na primeira tela mobile, manter visível acima da barra fixa a frase do hero "Orçamento rápido, sem compromisso".
- Usar um parágrafo de apoio conciso na hero para reduzir a sensação de excesso, preservando o tamanho original do título e dos botões.

## Google Ads / SEO
- Instalar uma única vez o container do Google Tag Manager `GTM-P4JBXNDH`; disponibilizar no `dataLayer` os eventos já usados pelo site.
- Eventos no dataLayer: whatsapp_click, phone_click, generate_lead e conversion
  (IDs do Google Ads configuráveis em `client/src/lib/site.ts` e no bloco comentado do index.html).
- HTML inicial com título, descrição, H1, conteúdo textual e JSON-LD LocalBusiness.
