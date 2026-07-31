#!/usr/bin/env python3
"""
Remove os elementos de UI do Instagram das fotos do site, divide os casos em
antes/depois e comprime tudo para a web.

O que ele tira
--------------
- contador de slide ("3/6", "4/6", "5/6", "6/6"), no topo à direita
- ícone de mudo / alto-falante, embaixo à direita
- ícone de perfil, embaixo à esquerda

O que ele NUNCA toca
--------------------
O texto explicativo das etapas ("3. condicionamento seletivo", "concha
palatina", "resina WE") e o balão de mensagem da paciente. Isso é conteúdo
feito pela Dra. Isabel e é o que dá valor à imagem.

Duas técnicas, escolhidas por onde o selo cai
---------------------------------------------
- **Corte**, quando o selo está numa faixa sem texto. O contador fica no topo,
  sobre lençol de borracha liso: cortar 8,5% do topo o elimina sem custo algum
  e sem deixar artefato.
- **Clone**, quando o selo está na mesma faixa da legenda. O ícone de mudo fica
  embaixo, na mesma altura do texto da etapa — cortar ali comeria palavra. Então
  a região logo acima do ícone é copiada por cima dele.

Por que clone e não preenchimento com cor média: os selos caem sobre o lençol
roxo com glitter e sobre pele, que são texturas. Um retângulo de cor chapada
fica visível de longe — fica pior que o selo. Copiar pixels vizinhos preserva a
textura. (Isto foi testado nas fotos reais: a versão com cor média produzia três
retângulos lilases evidentes.)

Uso
---
    python scripts/limpar_overlays.py              # aplica o plano abaixo
    python scripts/limpar_overlays.py --simular    # mostra o que faria
    python scripts/limpar_overlays.py --arquivo caso-final-sorriso.jpg

Dependência:
    pip install Pillow
"""

from __future__ import annotations

import argparse
import sys
from pathlib import Path

try:
    from PIL import Image, ImageFilter
except ImportError:
    sys.exit("Pillow não está instalado.\n\n    pip install Pillow\n")

RAIZ = Path(__file__).resolve().parent.parent
ASSETS = RAIZ / "src" / "assets"
BACKUP = ASSETS / "_originais"

# As composições empilhadas (duas etapas, ou antes e depois, num só arquivo) não
# são exibidas pelo site: só servem de origem para gerar as metades. Ficam nesta
# subpasta para não entrarem no bundle. `src/assets/` guarda apenas o que o site
# realmente mostra, porque `src/lib/images.js` importa tudo o que está lá.
COMPOSTAS = ASSETS / "_compostas"
LARGURA_MAX = 1600
QUALIDADE = 84

# Caixas dos ícones, em fração da imagem JÁ CORTADA no topo — o corte desloca
# tudo para cima, e caixa curta demais deixa meia-lua do ícone na borda.
# Formato: (x0, y0, x1, y1)
MUDO = (0.855, 0.865, 0.985, 1.0)
PERFIL = (0.0, 0.865, 0.125, 1.0)

# Plano por imagem. `dividir_em` é a fração da altura ORIGINAL onde termina o
# "antes" e começa o "depois"; o script reajusta sozinho quando há corte.
PLANO = {
    # As fotos de procedimento trazem duas etapas empilhadas. `separar_etapas`
    # detecta a linha entre as duas fotos e gera `-topo` e `-base` — é para
    # essas metades que a timeline do site aponta, uma imagem por etapa.
    "procedimento-01-mapeamento-isolamento.jpg": {"separar_etapas": True},
    "procedimento-02-condicionamento-concha.jpg": {
        "topo": 0.085,
        "clones": [MUDO, PERFIL],
        "separar_etapas": True,
    },
    "procedimento-03-dentina-mamelos.jpg": {
        "topo": 0.085,
        "clones": [MUDO],
        "separar_etapas": True,
    },
    "procedimento-04-esmalte-acabamento.jpg": {
        "topo": 0.085,
        "clones": [MUDO],
        "separar_etapas": True,
    },
    "caso-diastema-mensagem.jpg": {"dividir_em": 0.51},
    # Aqui o ícone de mudo fica em cima da palavra "novo": cobrir deixaria a
    # palavra pela metade, então a faixa de baixo sai inteira. A legenda desse
    # caso o site já traz em texto.
    "caso-final-sorriso.jpg": {"topo": 0.07, "baixo": 0.12, "dividir_em": 0.49},
}


def clonar(img: Image.Image, caixas: list[tuple[float, ...]]) -> Image.Image:
    """Copia a área imediatamente acima de cada selo por cima dele."""
    saida = img.copy()
    largura, altura = saida.size

    for fx0, fy0, fx1, fy1 in caixas:
        x0, y0 = int(largura * fx0), int(altura * fy0)
        x1, y1 = int(largura * fx1), int(altura * fy1)
        alto = y1 - y0
        if x1 - x0 < 2 or alto < 2:
            continue

        origem_y = max(0, y0 - int(alto * 1.15))
        # `blur` leve disfarça a emenda sem apagar a textura.
        remendo = saida.crop((x0, origem_y, x1, origem_y + alto)).filter(
            ImageFilter.GaussianBlur(1.2)
        )
        saida.paste(remendo, (x0, y0))

    return saida


def detectar_divisao(img: Image.Image) -> float:
    """Acha a linha onde uma foto termina e a outra começa.

    Percorre as linhas entre 35% e 65% da altura procurando o maior salto de
    brilho médio entre linhas vizinhas. Detectar é mais confiável que fixar 50%:
    a proporção entre as duas fotos varia de post para post.
    """
    pequena = img.convert("L").resize((60, img.height * 60 // img.width))
    largura, altura = pequena.size
    pixels = pequena.load()

    medias = [sum(pixels[x, y] for x in range(largura)) / largura for y in range(altura)]

    melhor_y, maior_salto = altura // 2, -1.0
    for y in range(int(altura * 0.35), int(altura * 0.65)):
        salto = abs(medias[y] - medias[y - 1])
        if salto > maior_salto:
            maior_salto, melhor_y = salto, y

    return melhor_y / altura


def redimensionar(img: Image.Image) -> Image.Image:
    if img.width <= LARGURA_MAX:
        return img
    return img.resize((LARGURA_MAX, round(img.height * LARGURA_MAX / img.width)), Image.LANCZOS)


def salvar(img: Image.Image, destino: Path) -> int:
    img.convert("RGB").save(
        destino, "JPEG", quality=QUALIDADE, optimize=True, progressive=True
    )
    return destino.stat().st_size


def processar(nome: str, receita: dict, simular: bool) -> list[str]:
    # A composição limpa vai para `_compostas/`; as metades derivadas, que são o
    # que o site exibe, vão para `src/assets/`.
    COMPOSTAS.mkdir(exist_ok=True)
    alvo = COMPOSTAS / nome

    # Aceita a foto recém-salva na raiz de src/assets e a move para cá.
    recem_salva = ASSETS / nome
    if recem_salva.exists() and not alvo.exists():
        alvo.write_bytes(recem_salva.read_bytes())
        recem_salva.unlink()

    if not alvo.exists():
        return [f"(ausente: salve {nome} em src/assets/)"]

    # Backup antes de qualquer escrita; nas próximas execuções lê dele, o que
    # torna o script idempotente.
    BACKUP.mkdir(exist_ok=True)
    backup = BACKUP / nome
    if not backup.exists():
        backup.write_bytes(alvo.read_bytes())

    original = Image.open(backup).convert("RGB")
    largura, altura_total = original.size

    topo_frac = receita.get("topo", 0.0)
    baixo_frac = receita.get("baixo", 0.0)
    topo = int(altura_total * topo_frac)
    altura = altura_total - topo - int(altura_total * baixo_frac)

    if simular:
        acoes = [f"{largura}x{altura_total} → {largura}x{altura}"]
        if receita.get("clones"):
            acoes.append(f"{len(receita['clones'])} clone(s)")
        if receita.get("dividir_em"):
            acoes.append("+ divisão antes/depois")
        if receita.get("separar_etapas"):
            acoes.append("+ separação -topo / -base")
        return [" · ".join(acoes)]

    imagem = original.crop((0, topo, largura, topo + altura))
    if receita.get("clones"):
        imagem = clonar(imagem, receita["clones"])

    tamanho = salvar(redimensionar(imagem), alvo)
    relatos = [f"{largura}x{altura_total} → {largura}x{altura} · {tamanho // 1024} kB"]

    if receita.get("dividir_em"):
        # O corte do topo desloca a linha que separa antes de depois.
        razao = (receita["dividir_em"] - topo_frac) / (1 - topo_frac - baixo_frac)
        corte = int(altura * razao)
        base = nome[:-4]
        for sufixo, box in (
            ("antes", (0, 0, largura, corte)),
            ("depois", (0, corte, largura, altura)),
        ):
            salvar(redimensionar(imagem.crop(box)), ASSETS / f"{base}-{sufixo}.jpg")
        relatos.append(f"dividida em {razao:.0%} → -antes / -depois")

    if receita.get("separar_etapas"):
        fracao = detectar_divisao(imagem)
        corte = int(altura * fracao)
        base = nome[:-4]
        for sufixo, box in (
            ("topo", (0, 0, largura, corte)),
            ("base", (0, corte, largura, altura)),
        ):
            salvar(redimensionar(imagem.crop(box)), ASSETS / f"{base}-{sufixo}.jpg")
        relatos.append(f"etapas separadas em {fracao:.0%} → -topo / -base")

    return relatos


def main() -> int:
    p = argparse.ArgumentParser(description=__doc__.split("\n")[1])
    p.add_argument("--simular", action="store_true", help="mostra o que faria, sem escrever")
    p.add_argument("--arquivo", help="processa só este arquivo do plano")
    args = p.parse_args()

    plano = PLANO
    if args.arquivo:
        if args.arquivo not in PLANO:
            print(f"'{args.arquivo}' não está no plano. Opções:")
            for nome in PLANO:
                print(f"  {nome}")
            return 1
        plano = {args.arquivo: PLANO[args.arquivo]}

    print(f"{'[simulação] ' if args.simular else ''}Processando {len(plano)} imagem(ns)\n")

    ok = falhas = 0
    for nome, receita in plano.items():
        try:
            for relato in processar(nome, receita, args.simular):
                print(f"  ✓ {nome}  {relato}")
            ok += 1
        except Exception as erro:  # noqa: BLE001 — segue para as outras
            print(f"  ✗ {nome}  {erro}")
            falhas += 1

    print(f"\n{ok} processada(s), {falhas} com erro.")
    if not args.simular and ok:
        print("Originais intactos em src/assets/_originais/ — dá para refazer quando quiser.")
    return 1 if falhas else 0


if __name__ == "__main__":
    raise SystemExit(main())
