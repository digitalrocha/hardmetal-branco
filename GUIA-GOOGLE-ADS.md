# Guia rápido: Hard Metal no Google Ads

## 1. Ativar a tag do Google Ads
Depois de criar a conta no Google Ads (Objetivo: "Leads" > "Visitas ao site"), abra `client/index.html` e procure o bloco comentado **GOOGLE ADS / GA4 TAG**. Remova os marcadores `<!--` e `-->`, cole o seu ID no lugar de `AW-XXXXXXXXXX` e salve. A tag fica ativa em todas as páginas.

## 2. Registrar as conversões
No Google Ads, vá em **Metas > Conversões > Nova ação de conversão > Site**. Crie duas ações: "Clique no WhatsApp" e "Clique para Ligar". Depois abra `client/src/lib/site.ts` e preencha:

```ts
export const GOOGLE_ADS_CONVERSION_ID = "AW-123456789";
export const GOOGLE_ADS_CONVERSION_LABEL = "AbC-D_efGhIjKl";
```

A partir daí, todo clique em WhatsApp ou em telefone envia o evento `conversion` (valor R$ 1,00) para o Google Ads.

## 3. Eventos já enviados ao dataLayer
| Evento | Quando dispara |
| --- | --- |
| `whatsapp_click` | Botões de WhatsApp, formulário e barra mobile |
| `phone_click` | Links de telefone e botão "Ligar" |
| `generate_lead` | Pedido de orçamento enviado pelo WhatsApp |
| `conversion` | Disparado junto com WhatsApp/Ligar, se o ID estiver preenchido |

Se preferir usar o Google Tag Manager, basta importar o contêiner e criar gatilhos para esses eventos.

## 4. Sugestão de palavras-chave
serralheria porto alegre · serralheria em porto alegre · portão porto alegre · fabrica de portões porto alegre · grade de segurança porto alegre · escada metálica porto alegre · guarda-corpo porto alegre · estrutura metálica porto alegre · mezanino porto alegre · serralheria teresópolis · portão deslizante porto alegre

## 5. Configuração recomendada da campanha
Rede de Pesquisa, segmentação por local: Porto Alegre + 40 km (Viamão, Canoas, Gravataí, São Leopoldo, Alvorada, Cachoeirinha, Esteio, Sapucaia, Guaíba). Títulos com "Serralheria em Porto Alegre", "Orçamento no WhatsApp" e "+26 Anos de Experiência". Link final: o endereço publicado do site.

## 6. Revisão
Antes de publicar a campanha, revise os textos dos serviços e o endereço/telefones em `client/src/lib/site.ts` (tudo o que aparece no site sai desse arquivo).
