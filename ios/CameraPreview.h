//
//  CameraPreviewView.h
//  hashWallet
//
//  Created by 宋航 on 2024/3/29.
//

#import <UIKit/UIKit.h>
#import <AVFoundation/AVFoundation.h>
#import <React/RCTComponent.h>
NS_ASSUME_NONNULL_BEGIN

@interface CameraPreview : UIView
@property (nonatomic, strong) AVCaptureVideoPreviewLayer *previewLayer;
- (void)startSession;
- (void)stopSession;
- (void)setFlashMode:(BOOL)enabled;
@property (nonatomic, copy) RCTDirectEventBlock onQrResult;
@end

NS_ASSUME_NONNULL_END
