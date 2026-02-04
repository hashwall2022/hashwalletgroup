import { StyleProp, ViewStyle, requireNativeComponent } from 'react-native';

const QRCameraView = requireNativeComponent('QRCameraView');
interface QRCameraViewProps {
  flashMode?: boolean
  cameraActive: boolean
  onQrResult?: (res: any) => void
  style: StyleProp<ViewStyle>
}
export default QRCameraView as React.ComponentType<QRCameraViewProps>;