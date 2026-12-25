"""Confere no áudio como a voz de IA falou as palavras difíceis, pelos sons e não pela palavra.

A transcrição (Whisper) "corrige" para a palavra que conhece: ouve "Claude Code" até quando a voz disse "Clóud Cádi",
que soa como "Claude, Claude". Aqui um reconhecedor de fonemas (wav2vec2 XLSR-53 espeak, local e gratuito, ~1,2 GB,
baixado na primeira vez que precisar) escreve os sons que ouviu, e cada palavra difícil tem o padrão que separa o
certo do errado. A pessoa não precisa ouvir nada: o "voz" confere sozinho e gera de novo a frase que saiu errada.

As regras vêm de REGRAS (as que já se sabe que erram) e da terceira coluna do pronuncia.md ("Sons"), uma expressão
regular sobre os fonemas separados por espaço. Exemplo, calibrado com a voz Will em 2026-11-26:
  certo:  k l aʊ tʃ k oː dʒ i   ("Clóud Côudi")
  errado: k l aʊ d ɨ k aː d i   ("Clóud Cádi")
"""
from __future__ import annotations

import json
import re
import subprocess

M = "facebook/wav2vec2-xlsr-53-espeak-cv-ft"

# Na tela (palavras seguidas, como no palavras.json) -> regex que os sons têm que seguir.
REGRAS = {
    ("Claude", "Code"): r"k l aʊ.*k o",  # o "Code" com O; com A ("cádi") soa como outro "Claude"
}

_mod = None
_sem_modelo = False


def _carregar():
    global _mod, _sem_modelo
    if _mod is None and not _sem_modelo:
        try:
            import torch
            from huggingface_hub import hf_hub_download
            from transformers import AutoModelForCTC, Wav2Vec2FeatureExtractor
            print("conferindo a pronúncia pelos sons (na primeira vez, baixa o reconhecedor de fonemas, ~1,2 GB)")
            # o vocabulário é lido direto: o tokenizer dele pede o espeak instalado, e aqui não precisa
            voc = {v: k for k, v in json.load(open(hf_hub_download(M, "vocab.json"), encoding="utf-8")).items()}
            _mod = (torch, Wav2Vec2FeatureExtractor.from_pretrained(M), AutoModelForCTC.from_pretrained(M).eval(), voc)
        except Exception as e:  # sem internet na primeira vez, por exemplo: segue sem conferir, e avisa
            _sem_modelo = True
            print(f"AVISO: não deu para carregar o reconhecedor de fonemas ({e}). A pronúncia não foi conferida: "
                  "peça para a pessoa ouvir as palavras difíceis.")
    return _mod


def sons(wav: str, ini: float, fim: float) -> str | None:
    mod = _carregar()
    if mod is None:
        return None
    import numpy as np
    torch, fe, modelo, voc = mod
    b = subprocess.run(["ffmpeg", "-v", "error", "-ss", str(max(0.0, ini)), "-t", str(fim - ini), "-i", wav,
                        "-f", "s16le", "-ac", "1", "-ar", "16000", "-"], capture_output=True).stdout
    x = np.frombuffer(b, np.int16).astype(np.float32) / 32768
    with torch.no_grad():
        ids = modelo(**fe(x, sampling_rate=16000, return_tensors="pt")).logits.argmax(-1)[0].tolist()
    out, prev = [], None
    for i in ids:
        if i != prev and voc[i] not in ("<pad>", "<s>", "</s>"):
            out.append(voc[i])
        prev = i
    return " ".join(out)


# "IA" não se confere pelos fonemas: quando a voz põe a força no "i" ("Ía"), o "a" sai fechado e se ouve "ea", mas o
# reconhecedor escreve os mesmos sons. O que separa é a abertura do "a" (o primeiro formante, em Hz). Calibrado na voz Will
# em 2026-12-25: as erradas, perto de 500; as certas, de 680 para cima. Em outra voz é só um aviso: ver o conferir().
A_ABERTO = 680


def abertura_ia(wav: str, ini: float, fim: float) -> int | None:
    """O quanto o "a" de "IA" abre, em Hz: a melhor janela de 40 ms depois do "i", pela mediana (um pico isolado não
    conta). None se o trecho não deu para medir. Só numpy: predição linear (Burg) em janelas de 25 ms."""
    import numpy as np
    sr, passo, jan = 10000, 50, 500
    ini = max(0.0, ini - .05)
    b = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{ini:.3f}", "-t", f"{fim + .05 - ini:.3f}", "-i", wav,
                        "-f", "f32le", "-ac", "1", "-ar", str(sr), "-"], capture_output=True).stdout
    x = np.frombuffer(b, np.float32).astype(float)
    if len(x) < jan * 2:
        return None
    y = np.append(x[0], x[1:] - np.exp(-2 * np.pi * 50 / sr) * x[:-1])
    peso = np.exp(-12 * (np.arange(jan) / (jan - 1) - .5) ** 2)
    forte = max(np.std(x[k:k + jan]) for k in range(0, len(x) - jan, passo))
    quadros = []
    for k in range(0, len(x) - jan, passo):
        q = x[k:k + jan] - x[k:k + jan].mean()
        ac = np.correlate(q, q, "full")[jan - 1:]
        # só a voz de verdade: vibrando (60 a 350 Hz) e até uns 24 dB abaixo do ponto mais forte. No fim fraco da palavra
        # o primeiro formante some da conta e o segundo passa por ele
        if q.std() < forte * .06 or ac[sr // 350:sr // 60].max() / (ac[0] + 1e-12) < .3:
            continue
        f, g, a = y[k:k + jan] * peso, y[k:k + jan] * peso, np.array([1.0])
        for _ in range(10):
            f1, g1 = f[1:], g[:-1]
            r = -2 * (f1 @ g1) / (f1 @ f1 + g1 @ g1 + 1e-12)
            f, g = f1 + r * g1, g1 + r * f1
            a = np.append(a, 0) + r * np.append(a, 0)[::-1]
        z = np.roots(a)
        z = z[z.imag > 0]
        hz = np.sort(np.angle(z) * sr / 2 / np.pi)
        hz = hz[(hz > 50) & (hz < sr / 2 - 50)]
        if len(hz) > 1 and hz[0] < 1100:
            quadros.append(hz[:2])
    if len(quadros) < 10:
        return None
    def liso(v):
        w = np.pad(v, 3, "edge")
        return np.array([np.median(w[k:k + 7]) for k in range(len(v))])
    q = np.array(quadros)
    f1, f2 = liso(q[:, 0]), liso(q[:, 1])
    i = int(np.argmax((f2 - f1)[:max(5, int(len(q) * .75))]))
    return int(max(np.median(f1[k:k + 8]) for k in range(i, max(i + 1, len(q) - 7))))


def _limpa(t: str) -> str:
    return re.sub(r"[^\w%]", "", t.lower())


def regras(extras: list[tuple[str, str]] = ()) -> dict:
    """REGRAS mais as do pronuncia.md (Na tela -> Sons). A do pronuncia.md vem por cima."""
    r = {tuple(_limpa(p) for p in k): v for k, v in REGRAS.items()}
    for tela, padrao in extras:
        r[tuple(_limpa(p) for p in tela.split())] = padrao
    return r


def conferir(wav: str, palavras: list, extras: list[tuple[str, str]] = (), refaz_ia: bool = True) -> list[int]:
    """As posições (no palavras.json) das palavras difíceis que saíram erradas. Vazia se tudo bateu ou se não deu
    para conferir. refaz_ia=False: o "IA" que parece "ea" só vira aviso, para uma voz diferente da calibrada não
    gastar crédito sem fim nem parar o vídeo."""
    falhas = []
    for i, p in enumerate(palavras):
        if re.sub(r"[^\w]", "", p["texto"]) == "IA":
            hz = abertura_ia(wav, p["inicio"], p["fim"])
            if hz is not None and hz < A_ABERTO:
                print(f"  \"IA\" em {p['inicio']:.2f} s parece ter saído \"ea\" ({hz} Hz)"
                      + ("" if refaz_ia else ". AVISO: ficou assim. Peça para a pessoa ouvir esse ponto."))
                if refaz_ia:
                    falhas.append(i)
    for chave, padrao in regras(extras).items():
        n = len(chave)
        for i in range(len(palavras) - n + 1):
            if tuple(_limpa(p["texto"]) for p in palavras[i:i + n]) == chave:
                s = sons(wav, palavras[i]["inicio"] - .05, palavras[i + n - 1]["fim"] + .08)
                if s is None:
                    return falhas
                ok = re.search(padrao, s) is not None
                print(f"  pronúncia de \"{' '.join(p['texto'] for p in palavras[i:i + n])}\" em "
                      f"{palavras[i]['inicio']:.2f} s: {s} -> {'certa' if ok else 'ERRADA'}")
                if not ok:
                    falhas.append(i)
    return falhas
