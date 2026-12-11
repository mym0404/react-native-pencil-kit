import type {
  PencilKitAffineTransform,
  PencilKitProps,
  PencilKitRect,
  PencilKitRef,
  PencilKitTool,
} from './component/PencilKit';
import { PencilKit } from './component/PencilKit';
import { PencilKitUtil } from './util/PencilKitUtil';

export const PencilKitView = PencilKit;
export default PencilKitView;

export type {
  PencilKitAffineTransform,
  PencilKitProps,
  PencilKitRect,
  PencilKitRef,
  PencilKitTool,
};
export { PencilKitUtil };
