import {
  type ComponentRef,
  type ForwardedRef,
  forwardRef,
  useImperativeHandle,
  useRef,
} from 'react';
import { findNodeHandle, processColor, Text } from 'react-native';

import NativeRNPencilKitUtil from '../spec/NativeRNPencilKitUtil';
import NativePencilKitView, { Commands } from '../spec/RNPencilKitNativeComponent';
import { PencilKitUtil } from '../util/PencilKitUtil';

import type { PencilKitComponentType, PencilKitProps, PencilKitRef } from './PencilKit';

function PencilKitComponent(
  {
    alwaysBounceHorizontal = true,
    alwaysBounceVertical = true,
    isRulerActive = false,
    drawingPolicy = 'default',
    backgroundColor,
    isOpaque = true,
    onToolPickerFramesObscuredDidChange,
    onToolPickerIsRulerActiveDidChange,
    onToolPickerSelectedToolDidChange,
    onToolPickerVisibilityDidChange,
    onCanvasViewDidBeginUsingTool,
    onCanvasViewDidEndUsingTool,
    onCanvasViewDidFinishRendering,
    onCanvasViewDrawingDidChange,
    ...rest
  }: PencilKitProps,
  ref: ForwardedRef<PencilKitRef>,
) {
  const nativeRef = useRef<ComponentRef<typeof NativePencilKitView>>(null);

  useImperativeHandle(
    ref,
    () => ({
      clear: () => Commands.clear(nativeRef.current!),
      showToolPicker: () => Commands.showToolPicker(nativeRef.current!),
      hideToolPicker: () => Commands.hideToolPicker(nativeRef.current!),
      redo: () => Commands.redo(nativeRef.current!),
      undo: () => Commands.undo(nativeRef.current!),
      saveDrawing: async (path) => {
        const handle = findNodeHandle(nativeRef.current) ?? -1;

        return NativeRNPencilKitUtil.saveDrawing(handle, path);
      },
      loadDrawing: async (path) => {
        const handle = findNodeHandle(nativeRef.current) ?? -1;

        return NativeRNPencilKitUtil.loadDrawing(handle, path);
      },
      getBase64Data: async () => {
        const handle = findNodeHandle(nativeRef.current) ?? -1;

        return NativeRNPencilKitUtil.getBase64Data(handle);
      },
      getBase64PngData: async ({ scale = 0 } = { scale: 0 }) => {
        const handle = findNodeHandle(nativeRef.current) ?? -1;

        return NativeRNPencilKitUtil.getBase64PngData(handle, scale).then(
          (d) => `data:image/png;base64,${d}`,
        );
      },
      getBase64JpegData: async ({ scale = 0, compression = 0 } = { scale: 0, compression: 0 }) => {
        const handle = findNodeHandle(nativeRef.current) ?? -1;

        return NativeRNPencilKitUtil.getBase64JpegData(handle, scale, compression).then(
          (d) => `data:image/jpeg;base64,${d}`,
        );
      },
      loadBase64Data: async (base64) => {
        const handle = findNodeHandle(nativeRef.current) ?? -1;

        return NativeRNPencilKitUtil.loadBase64Data(handle, base64);
      },
      getDrawingBounds: async () => {
        const handle = findNodeHandle(nativeRef.current) ?? -1;

        return NativeRNPencilKitUtil.getDrawingBounds(handle);
      },
      transformDrawing: async ({ a = 1, b = 0, c = 0, d = 1, tx = 0, ty = 0 }) => {
        const handle = findNodeHandle(nativeRef.current) ?? -1;

        return NativeRNPencilKitUtil.transformDrawing(handle, a, b, c, d, tx, ty);
      },
      setTool: ({ color, toolType, width }) =>
        Commands.setTool(
          nativeRef.current!,
          toolType,
          width ?? 0,
          color ? (processColor(color) as number) : 0,
        ),
    }),
    [],
  );

  if (!PencilKitUtil.isPencilKitAvailable()) {
    return (
      <Text>{"This iOS version doesn't support pencilkit. The minimum requirement is 14.0"}</Text>
    );
  }

  return (
    <NativePencilKitView
      ref={nativeRef}
      {...{
        alwaysBounceHorizontal,
        alwaysBounceVertical,
        isRulerActive,
        drawingPolicy,
        canvasBackgroundColor: processColor(backgroundColor) as number,
        isOpaque,
        onToolPickerFramesObscuredDidChange,
        onToolPickerIsRulerActiveDidChange,
        onToolPickerSelectedToolDidChange,
        onToolPickerVisibilityDidChange,
        onCanvasViewDidBeginUsingTool,
        onCanvasViewDidEndUsingTool,
        onCanvasViewDidFinishRendering,
        onCanvasViewDrawingDidChange,
      }}
      {...rest}
    />
  );
}

export const PencilKit: PencilKitComponentType = forwardRef(PencilKitComponent);
