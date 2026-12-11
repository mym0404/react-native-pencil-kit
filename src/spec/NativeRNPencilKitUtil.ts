import { type CodegenTypes, type TurboModule, TurboModuleRegistry } from 'react-native';

export interface Spec extends TurboModule {
  isPencilKitAvailable(): boolean;
  isiOSEqualsOrGreaterThan17(): boolean;
  isiOSEqualsOrGreaterThan16_4(): boolean;
  getAvailableTools(): string[];
  getBase64Data(viewId: CodegenTypes.Double): Promise<string>;
  getBase64PngData(viewId: CodegenTypes.Double, scale: CodegenTypes.Double): Promise<string>;
  getBase64JpegData(
    viewId: CodegenTypes.Double,
    scale: CodegenTypes.Double,
    compression: CodegenTypes.Double,
  ): Promise<string>;
  saveDrawing(viewId: CodegenTypes.Double, path: string): Promise<string>;
  loadDrawing(viewId: CodegenTypes.Double, path: string): Promise<void>;
  loadBase64Data(viewId: CodegenTypes.Double, base64: string): Promise<void>;
  getDrawingBounds(viewId: CodegenTypes.Double): Promise<{
    x: CodegenTypes.Double;
    y: CodegenTypes.Double;
    width: CodegenTypes.Double;
    height: CodegenTypes.Double;
  }>;
  transformDrawing(
    viewId: CodegenTypes.Double,
    a: CodegenTypes.Double,
    b: CodegenTypes.Double,
    c: CodegenTypes.Double,
    d: CodegenTypes.Double,
    tx: CodegenTypes.Double,
    ty: CodegenTypes.Double,
  ): Promise<void>;
}

export default TurboModuleRegistry.getEnforcing<Spec>('RNPencilKitUtil');
