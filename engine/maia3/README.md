# Maia 3 browser model

KnightCore uses the Maia3 5M FP16 ONNX export for browser inference. The
weights are from CSSLab's Maia3 release and were converted to ONNX by bqrio.
The export is pinned to Hugging Face revision
`923df9a2e9396b54a09b168bb858ebbd5e5b76bc` and uses the input contract in
`UPSTREAM.md`.

The model and upstream Maia3 project are licensed under AGPL-3.0. The upstream
license is included as `LICENSE`.

The GitHub Pages workflow downloads the pinned ONNX file into this directory
when it builds the published site.

Upstream model: https://huggingface.co/UofTCSSLab/Maia3-5M
ONNX export: https://huggingface.co/bqrio/maia3-onnx/tree/923df9a2e9396b54a09b168bb858ebbd5e5b76bc
Maia3 source: https://github.com/CSSLab/maia3/tree/1e13597c42d4858b7cfd7cfdae01e297263364b2
