
import argparse
import csv
import hashlib
import json
import re
import sys
from datetime import datetime, timezone
from pathlib import Path


RAIZ = Path(__file__).resolve().parent.parent
ARQUIVO_ENTRADA = RAIZ / "data" / "tranco" / "dominios.txt"
ARQUIVO_INDICE = RAIZ / "data" / "tranco" / "bktree.json"
ARQUIVO_METADATA = RAIZ / "data" / "tranco" / "metadata.json"

PADRAO_LABEL = re.compile(
    r"^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$"
)


def normalizar_dominio(valor):
    if not isinstance(valor, str):
        return None

    dominio = valor.strip().lower().rstrip(".")

    if not dominio or any(c.isspace() for c in dominio):
        return None

    if "://" in dominio or "/" in dominio or "@" in dominio:
        return None

    if dominio.startswith("*."):
        return None

    dominio = dominio.removeprefix("www.")

    try:
        dominio = dominio.encode("idna").decode("ascii")
    except UnicodeError:
        return None

    if len(dominio) > 253:
        return None

    partes = dominio.split(".")

    if len(partes) < 2:
        return None

    if any(not PADRAO_LABEL.fullmatch(parte) for parte in partes):
        return None

    return dominio


def extrair_registro(linha):
    linha = linha.strip()

    if not linha:
        return None

    try:
        partes = next(csv.reader([linha]))
    except (csv.Error, StopIteration):
        return None

    if not partes:
        return None

    if len(partes) >= 2 and partes[0].strip().isdigit():
        return {
            "rank": int(partes[0].strip()),
            "dominio": partes[1].strip()
        }

    return {
        "rank": None,
        "dominio": partes[0].strip()
    }


def carregar_dominios(caminho, limite):
    if not caminho.exists():
        raise FileNotFoundError(
            f"Arquivo de entrada não encontrado: {caminho}"
        )

    registros = []
    dominios_vistos = set()
    invalidos = 0
    duplicados = 0

    with caminho.open(
        "r",
        encoding="utf-8-sig",
        newline=""
    ) as arquivo:
        for linha in arquivo:
            registro = extrair_registro(linha)

            if not registro:
                continue

            dominio = normalizar_dominio(
                registro["dominio"]
            )

            if not dominio:
                invalidos += 1
                continue

            if dominio in dominios_vistos:
                duplicados += 1
                continue

            dominios_vistos.add(dominio)

            registros.append({
                "rank": registro["rank"],
                "dominio": dominio,
                "chave": dominio.split(".")[0]
            })

    registros.sort(
        key=lambda item: (
            item["rank"] is None,
            item["rank"] or 0,
            item["dominio"]
        )
    )

    registros = registros[:limite]

    if not registros:
        raise ValueError(
            "Nenhum domínio válido foi encontrado."
        )

    return registros, invalidos, duplicados


def distancia_levenshtein(a, b):
    if a == b:
        return 0

    if len(a) > len(b):
        a, b = b, a

    anterior = list(range(len(a) + 1))

    for indice_b, caractere_b in enumerate(b, start=1):
        atual = [indice_b]

        for indice_a, caractere_a in enumerate(a, start=1):
            custo = (
                0
                if caractere_a == caractere_b
                else 1
            )

            atual.append(min(
                atual[-1] + 1,
                anterior[indice_a] + 1,
                anterior[indice_a - 1] + custo
            ))

        anterior = atual

    return anterior[-1]


def ordenar_chaves(chaves):
    return sorted(
        chaves,
        key=lambda chave: hashlib.sha256(
            chave.encode("utf-8")
        ).hexdigest()
    )


def construir_bktree(registros):
    agrupados = {}

    for registro in registros:
        chave = registro["chave"]

        agrupados.setdefault(chave, []).append({
            "dominio": registro["dominio"],
            "rank": registro["rank"]
        })

    nos = []

    for chave in ordenar_chaves(agrupados.keys()):
        dominios = agrupados[chave]

        if not nos:
            nos.append({
                "chave": chave,
                "dominios": dominios,
                "filhos": {}
            })
            continue

        indice = 0

        while True:
            no = nos[indice]

            distancia = distancia_levenshtein(
                chave,
                no["chave"]
            )

            if distancia == 0:
                no["dominios"].extend(dominios)
                break

            filho = no["filhos"].get(str(distancia))

            if filho is None:
                novo_indice = len(nos)

                nos.append({
                    "chave": chave,
                    "dominios": dominios,
                    "filhos": {}
                })

                no["filhos"][str(distancia)] = novo_indice
                break

            indice = filho

    return nos


def gerar_metadata(
    registros,
    nos,
    invalidos,
    duplicados,
    caminho_entrada,
    limite,
    list_id,
    fonte,
    licenca
):
    conteudo = "\n".join(
        item["dominio"] for item in registros
    ).encode("utf-8")

    return {
        "projeto": "Rastro",
        "formato": "BK-tree",
        "versao_indice": 1,
        "algoritmo_distancia": "Levenshtein",
        "fonte": fonte,
        "list_id": list_id,
        "licenca": licenca,
        "data_geracao": datetime.now(
            timezone.utc
        ).isoformat(),
        "arquivo_origem": str(
            caminho_entrada.relative_to(RAIZ)
            if caminho_entrada.is_relative_to(RAIZ)
            else caminho_entrada
        ),
        "limite_configurado": limite,
        "total_dominios": len(registros),
        "total_chaves": len(nos),
        "total_invalidos": invalidos,
        "total_duplicados": duplicados,
        "sha256_dominios": hashlib.sha256(
            conteudo
        ).hexdigest()
    }


def salvar_json(caminho, dados):
    caminho.parent.mkdir(
        parents=True,
        exist_ok=True
    )

    temporario = caminho.with_suffix(
        caminho.suffix + ".tmp"
    )

    with temporario.open(
        "w",
        encoding="utf-8"
    ) as arquivo:
        json.dump(
            dados,
            arquivo,
            ensure_ascii=False,
            separators=(",", ":")
        )

    temporario.replace(caminho)


def main():
    parser = argparse.ArgumentParser(
        description="Gera uma BK-tree de domínios para o Rastro."
    )

    parser.add_argument(
        "--limite",
        type=int,
        default=5000
    )

    parser.add_argument(
        "--entrada",
        type=Path,
        default=ARQUIVO_ENTRADA
    )

    parser.add_argument(
        "--list-id",
        default="nao-informado"
    )

    parser.add_argument(
        "--fonte",
        default="Tranco"
    )

    parser.add_argument(
        "--licenca",
        default="Pendente de verificacao"
    )

    args = parser.parse_args()

    if args.limite < 1:
        parser.error("O limite precisa ser maior que zero.")

    try:
        registros, invalidos, duplicados = carregar_dominios(
            args.entrada,
            args.limite
        )

        nos = construir_bktree(registros)

        metadata = gerar_metadata(
            registros,
            nos,
            invalidos,
            duplicados,
            args.entrada,
            args.limite,
            args.list_id,
            args.fonte,
            args.licenca
        )

        indice = {
            "versao": 1,
            "algoritmo": "levenshtein",
            "raiz": 0,
            "total_nos": len(nos),
            "nos": nos
        }

        salvar_json(
            ARQUIVO_INDICE,
            indice
        )

        salvar_json(
            ARQUIVO_METADATA,
            metadata
        )

        print("Indice gerado com sucesso.")
        print(f"Dominios processados: {len(registros)}")
        print(f"Chaves unicas: {len(nos)}")
        print(f"Dominios invalidos: {invalidos}")
        print(f"Duplicados: {duplicados}")
        print(f"ID da lista: {args.list_id}")
        print(f"Indice: {ARQUIVO_INDICE}")
        print(f"Metadados: {ARQUIVO_METADATA}")

    except (OSError, ValueError) as erro:
        print(f"Erro: {erro}", file=sys.stderr)
        sys.exit(1)


if __name__ == "__main__":
    main()
