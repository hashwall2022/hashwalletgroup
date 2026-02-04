//
//  QRCameraView.m
//  hashWallet
//
//  Created by 宋航 on 2024/3/29.
//

#import "QRCameraViewManager.h"
#import "CameraPreview.h"
@interface QRCameraViewManager ()
@end
@implementation QRCameraViewManager
RCT_EXPORT_MODULE(QRCameraView)
// 定义React属性
RCT_CUSTOM_VIEW_PROPERTY(cameraActive, BOOL, CameraPreview) {
    if ([RCTConvert BOOL:json]) {
        [view startSession];
    } else {
        [view stopSession];
    }
}
RCT_EXPORT_VIEW_PROPERTY(onQrResult, RCTDirectEventBlock)
// 添加用于React Native属性的宏，以控制闪光灯
RCT_CUSTOM_VIEW_PROPERTY(flashMode, BOOL, CameraPreview) {
    BOOL flashModeEnabled = [RCTConvert BOOL:json];
    [view setFlashMode:flashModeEnabled];
}
- (UIView *)view {
  CameraPreview *view = [[CameraPreview alloc] initWithFrame:CGRectZero];
//  view.onQrResult = ^(NSDictionary *body) {
//    
//  };
  return view;
}

@end
