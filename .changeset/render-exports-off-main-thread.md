---
"react-native-pencil-kit": patch
---

Render `getBase64PngData` and `getBase64JpegData` on a background queue, so encoding the image no longer blocks the main thread.
