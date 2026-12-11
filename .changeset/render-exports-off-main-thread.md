---
"react-native-pencil-kit": patch
---

Render `getBase64PngData` and `getBase64JpegData` on a background queue, so exporting while the canvas is rendering no longer leaves part of the canvas unpainted.
