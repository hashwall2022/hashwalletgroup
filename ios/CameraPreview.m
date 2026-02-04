//
//  CameraPreviewView.m
//  hashWallet
//
//  Created by 宋航 on 2024/3/29.
//

#import "CameraPreview.h"
@interface CameraPreview () <AVCaptureMetadataOutputObjectsDelegate>
@property (nonatomic, strong) AVCaptureSession *session;
@end
@implementation CameraPreview

- (instancetype)initWithFrame:(CGRect)frame {
    self = [super initWithFrame:frame];
    if (self) {
        [self setupCameraSession];
    }
    return self;
}
- (void)setupCameraSession {
    self.session = [[AVCaptureSession alloc] init];
    // 配置session，例如设置sessionPreset
    
    AVCaptureDevice *device = [AVCaptureDevice defaultDeviceWithMediaType:AVMediaTypeVideo];
    if (!device) {
        NSLog(@"无法访问摄像头");
        // 在这里处理无摄像头的情况，例如显示一个错误消息
        return;
    }

    NSError *error = nil;
    AVCaptureDeviceInput *input = [AVCaptureDeviceInput deviceInputWithDevice:device error:&error];
    if (!input) {
        NSLog(@"创建摄像头输入失败: %@", error);
        // 在这里处理错误
        return;
    }
    
    if ([self.session canAddInput:input]) {
        [self.session addInput:input];
    }
    
    AVCaptureMetadataOutput *output = [[AVCaptureMetadataOutput alloc] init];
    if ([self.session canAddOutput:output]) {
        [self.session addOutput:output];
        
        // 设置代理并使用默认的派发队列来执行回调
        [output setMetadataObjectsDelegate:self queue:dispatch_get_main_queue()];
        // 设置元数据类型为QR code
        output.metadataObjectTypes = @[AVMetadataObjectTypeQRCode];
    }
    
    self.previewLayer = [AVCaptureVideoPreviewLayer layerWithSession:self.session];
    self.previewLayer.videoGravity = AVLayerVideoGravityResizeAspectFill;
    [self.layer addSublayer:self.previewLayer];
}
// 当视图布局发生变化时调用
- (void)layoutSubviews {
    [super layoutSubviews];
    // 确保previewLayer的frame匹配视图的bounds
    self.previewLayer.frame = self.bounds;
}
- (void)startSession {
    if (!self.previewLayer.session.isRunning) {
        dispatch_async(dispatch_get_global_queue(DISPATCH_QUEUE_PRIORITY_DEFAULT, 0), ^{
            [self.previewLayer.session startRunning];
        });
    }
}

- (void)stopSession {
    if (self.previewLayer.session.isRunning) {
        dispatch_async(dispatch_get_global_queue(DISPATCH_QUEUE_PRIORITY_DEFAULT, 0), ^{
            [self.previewLayer.session stopRunning];
        });
    }
}
- (void)setFlashMode:(BOOL)enabled {
    AVCaptureDevice *device = [AVCaptureDevice defaultDeviceWithMediaType:AVMediaTypeVideo];
    if ([device hasTorch] && [device isTorchModeSupported:enabled ? AVCaptureTorchModeOn : AVCaptureTorchModeOff]) {
        NSError *error = nil;
        if ([device lockForConfiguration:&error]) {
            device.torchMode = enabled ? AVCaptureTorchModeOn : AVCaptureTorchModeOff;
            [device unlockForConfiguration];
        } else {
            NSLog(@"Error setting torch mode: %@", error.localizedDescription);
        }
    }
}

// 确保包含代理方法的实现
- (void)captureOutput:(AVCaptureOutput *)output didOutputMetadataObjects:(NSArray<__kindof AVMetadataObject *> *)metadataObjects fromConnection:(AVCaptureConnection *)connection {
    for (AVMetadataMachineReadableCodeObject *metadata in metadataObjects) {
        if ([metadata.type isEqualToString:AVMetadataObjectTypeQRCode]) {
            NSString *qrCodeString = metadata.stringValue;
            if (qrCodeString && self.onQrResult) {
                self.onQrResult(@{@"qrCode": qrCodeString});
                // 停止会话或者进行其他必要的操作
                NSLog(@"Found QR code: %@", qrCodeString);
                break;
            }
        }
    }
}

@end
