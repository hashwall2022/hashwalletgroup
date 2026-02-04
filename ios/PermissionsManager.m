//
//  PermissionsManager.m
//  hashWallet
//
//  Created by 宋航 on 2024/3/29.
//

#import "PermissionsManager.h"
#import <AVFoundation/AVFoundation.h>

@implementation PermissionsManager
RCT_EXPORT_MODULE();

// 检查相机的权限
// 检查相机权限
RCT_EXPORT_METHOD(checkCameraAccess:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject) {
    AVAuthorizationStatus status = [AVCaptureDevice authorizationStatusForMediaType:AVMediaTypeVideo];
    switch (status) {
        case AVAuthorizationStatusAuthorized:
            resolve(@"Authorized");
            break;
        case AVAuthorizationStatusDenied:
            resolve(@"Denied");
            break;
        case AVAuthorizationStatusRestricted:
            resolve(@"Restricted");
            break;
        case AVAuthorizationStatusNotDetermined:
            resolve(@"Undetermined");
            break;
    }
}

/**
 * 请求相机的权限
 * add NSCameraUsageDescription to Info.plist
*/
// 请求相机权限
RCT_EXPORT_METHOD(requestCameraPermission:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject) {
    [AVCaptureDevice requestAccessForMediaType:AVMediaTypeVideo completionHandler:^(BOOL granted) {
        if (granted) {
            resolve(@YES);
        } else {
            resolve(@NO);
        }
    }];
}
// 跳转到系统 Setting 页面
RCT_EXPORT_METHOD(openSettings) {
    // 检查是否能够打开URL
  dispatch_async(dispatch_get_main_queue(), ^{
    NSURL *settingsURL = [NSURL URLWithString:UIApplicationOpenSettingsURLString];
    if ([[UIApplication sharedApplication] canOpenURL:settingsURL]) {
      [[UIApplication sharedApplication] openURL:settingsURL options:@{} completionHandler:nil];
    }
  });
}

@end
