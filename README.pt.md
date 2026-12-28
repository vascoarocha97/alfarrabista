# Alfarrabista

**A tua biblioteca do Calibre numa biblioteca vitoriana em 3D.** · [English](README.md)

![A nave da biblioteca, com passadeira vermelha, lustres e estantes dos dois lados](docs/nave.jpg)

O Alfarrabista pega nos ebooks que tens no [Calibre](https://calibre-ebook.com) e arruma-os por secção, autor e título numa biblioteca vitoriana que percorres na primeira pessoa, com chuva lá fora e a lareira acesa. Corre no browser, a partir do teu computador.

- Título, autor e ano em todas as lombadas, e a capa original nos livros virados para a frente
- Pega num livro para veres a capa, a sinopse e a bandeira da língua (distingue português de Portugal e do Brasil)
- Letreiros em todos os corredores e um catálogo com pesquisa que te leva à estante
- Carrinho: junta livros durante a visita e exporta a lista
- Marca os livros que já tens no Kobo
- Antena 2 por defeito, outras rádios por género com as tuas favoritas à mão, ou as tuas músicas

![Um corredor com banco à janela e chuva lá fora](docs/corredor.jpg)

![Ver um livro](docs/livro.jpg)

As imagens são da biblioteca de demonstração: livros, autores e capas são inventados.

## Experimentar

Precisas de [Python](https://www.python.org) 3.10+, [Node.js](https://nodejs.org) 20+ e um browser com WebGL 2.

```
git clone https://github.com/vascoarocha97/alfarrabista
cd alfarrabista
python -m pip install -r requirements.txt
python preparar.py --demo
python servidor.py
```

O `--demo` cria uma biblioteca com 3000 livros inventados. A luz da sala é calculada uma única vez, o que pode demorar vários minutos.

## Usar a tua biblioteca

```
python preparar.py "C:/Users/eu/Biblioteca do Calibre"
python servidor.py
```

A pasta do Calibre só é lida, nunca alterada. Quando juntares livros, corre outra vez `python preparar.py`. No Windows podes abrir com o `Abrir Biblioteca.bat`.

Só os ficheiros `.epub` e `.kepub` são lidos por completo. As secções são adivinhadas pelas etiquetas, autores e sinopses, com regras feitas para uma biblioteca sobretudo em português; noutras, conta com algumas escolhas estranhas.

Se um ficheiro danificado aparecer com o título errado, corrige-o em `build/titulos.json`, com `{"id do Calibre": "Título"}`, e corre outra vez o `preparar.py`.

## Teclas

| Tecla | O que faz |
| --- | --- |
| `W` `A` `S` `D`, `Shift` | andar, mais depressa |
| `C` / roda | baixar / aproximar |
| clique | ver o livro |
| `E` | pôr no carrinho |
| `R` | virar o livro |
| `F` / `L` / `M` | catálogo / carrinho / som |
| `Esc` | arrumar |

## Carrinho e Kobo

As listas exportadas ficam em `listas/`, em `.txt` para ler e `.json` para scripts. Copiar os livros para o leitor fica contigo, por exemplo com o Calibre.

Com o Kobo ligado por USB, `python -I tools/kobo.py --gravar` marca os livros que ele já tem. Só lê o aparelho. Foi usado em Windows; em macOS e Linux não foi testado.

## Privacidade

O servidor só aceita ligações do teu próprio computador, e os teus livros, capas e listas ficam aí. Só o som usa a internet: a emissão da rádio e o género ou nome que procurares no [Radio Browser](https://www.radio-browser.info).

## Mexer no código

O código 3D está em `src/` (three.js com shaders próprios). O `app/app.js` é o ficheiro compilado:

```
cd src
npm install
npm run build
```

## Licença

[GPL-3.0-or-later](LICENSE). Inclui o [three.js](docs/LICENSE-three.txt) (MIT) e os tipos de letra Cinzel e EB Garamond ([OFL](app/fonts)). Sem ligação ao Calibre, à Rakuten Kobo ou à RTP.

Feito com o [Claude Code](https://claude.com/claude-code).
