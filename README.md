# Aprimorar---Instrutor-Aut-nomo
# Como publicar

1. Abra `js/script.js` e preencha `whatsapp` e, se quiser, os `precos`.
2. No repositório, apague as pastas antigas `CSS`, `IMG`, `css` e `img`.
3. Envie `index.html` e as pastas `css`, `js`, `img` e `fonts`. Os nomes são em minúsculas (o GitHub Pages diferencia).
4. Abra o site no celular e faça um agendamento de teste.

## Confirme com o instrutor
- [ ] Número do WhatsApp
- [ ] Cidade: Cocal (usada agora, como no logo) ou Parnaíba
- [ ] Preços e unidade
- [ ] Horário de atendimento (mantive segunda a sexta, 8h às 18h)
- [ ] Credencial de instrutor autônomo no Detran-PI (com o número, dá para destacar no topo)
- [ ] Fotos reais dos veículos dele, no lugar das atuais, e se você pode usar as atuais

Para mudar a cidade, procure "Cocal" no `index.html`. A cidade também aparece escrita nas imagens do logo.

## Fotos de alunos aprovados
A galeria fica escondida até existir foto. Coloque os arquivos em `img/alunos/` e liste em `fotos`, no começo de `js/script.js`.
Publique só fotos reais, com autorização de cada aluno (menor de idade: autorização do responsável).

## Mapa
Desenho próprio em SVG dentro do `index.html`, com os limites municipais do IBGE obtidos em github.com/tbrugz/geodata-br. Não depende do Google Maps.

## Protótipo: o que trocar antes de virar site oficial
- Procure por colchetes `[ ]` no `index.html`: nome, experiência, credencial e endereço do polo.
- Depoimentos são modelos. Troque por depoimentos reais, com autorização, ou apague a seção.
- Fotos em `img/aula-carro.webp`, `aula-moto.webp` e `conquista.webp` foram geradas por IA (ElevenLabs). São pequenas (512 px): baixe as originais de 1024 px na sua conta ou use fotos reais.
- Preços vieram do site original (sem unidade definida). Pagamento: confirmar Pix e débito.
