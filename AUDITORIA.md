# Auditoria do Projeto01 (Aprimorar)

## Grave: atrapalha o aluno ou o instrutor
1. **Não dá para agendar.** Não há link nem número de WhatsApp. Os botões "Escolher" levam a uma lista de passos.
2. **Cidade contraditória.** O logo diz Cocal, PI; o rodapé diz Parnaíba, PI.
3. **Site de um negócio real marcado como fictício** ("dados fictícios", "preços fictícios").
4. **Preços sem unidade.** R$ 50, 80 e 130 por hora, por aula ou por pacote?
5. **"Instrutor Credenciado" sem comprovação** na página (número da credencial, por exemplo).

## Visual e acessibilidade (contraste mínimo recomendado: 4,5 para texto normal)
| Onde | Contraste |
|---|---|
| Botão ao passar o mouse (branco no verde neon) | 1,58 |
| Título "Como agendar" (dourado no bege) | 1,65 |
| Menu ao passar o mouse | 2,05 |
| Frase laranja da abertura | 2,43 (medido na parte clara do degradê) |
| Botões laranja e preços | 3,46 |
| Menu | 4,17 |

- Bordas verde neon nos cartões destoam da marca.
- As cores do site não seguem as do logo (amarelo, preto e branco).
- "Vento no rosto" e "praticidade extrema" não dizem nada sobre a aula.

## Código
- `<div <div class="hero-ilustracao">`: tag quebrada.
- Pastas duplicadas: `css` e `CSS`, `img` e `IMG`, com arquivos idênticos.
- Variáveis com nome enganoso: `--vermelho` é laranja e `--vermelho-escuro` é verde.
- Imagens pesadas: o logo em PNG tem 2,5 MB e o ícone da aba, 1,6 MB.
- Sem prévia (Open Graph) para quando o link é enviado no WhatsApp.

## O que estava bom
HTML com `header`, `main`, `section` e `footer`, `lang="pt-BR"`, textos alternativos nas imagens, layout que se adapta ao celular e comentários no código.
