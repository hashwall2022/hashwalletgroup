//
//  ToolsManager.m
//  hashWallet
//
//  Created by Hans on 2024/2/28.
//

#import "ToolsManager.h"
#import <LocalAuthentication/LocalAuthentication.h>

static bool waiting = true;
static bool addedJsLoadErrorObserver = false;
static UIView* loadingView = nil;

@interface ToolsManager()
@property (nonatomic,strong)RCTPromiseResolveBlock selectQRImageResolve;
@property (nonatomic,strong)RCTPromiseRejectBlock selectQRImageReject;

@end

@implementation ToolsManager
RCT_EXPORT_MODULE(ToolsManager);

// 简单的 开屏设置 - 只有调用 hideSplashScreen 的时候才会隐藏 LaunchScreen
+ (void)showSplashScreen {
  if (!addedJsLoadErrorObserver) {
    [[NSNotificationCenter defaultCenter] addObserver:self selector:@selector(jsLoadError:) name:RCTJavaScriptDidFailToLoadNotification object:nil];
    addedJsLoadErrorObserver = true;
  }
  
  while (waiting) {
    NSDate* later = [NSDate dateWithTimeIntervalSinceNow:0.1];
    [[NSRunLoop mainRunLoop] runUntilDate:later];
  }
}
+ (void)hideSplashScreen {
  if (waiting) {
    dispatch_async(dispatch_get_main_queue(), ^{
      waiting = false;
    });
  } else {
    dispatch_after(dispatch_time(DISPATCH_TIME_NOW, (int64_t)(0.1 * NSEC_PER_SEC)), dispatch_get_main_queue(), ^{
      [loadingView removeFromSuperview];
    });
  }
}
+ (void)jsLoadError:(NSNotification*)notification{
  [ToolsManager hideSplashScreen];
}
/**
 * 关闭启动屏
 */
RCT_EXPORT_METHOD(hideSplashScreen) {
  [ToolsManager hideSplashScreen];
}
/**
 * 获取顶部，底部安全高度
 */
RCT_REMAP_METHOD(getSafeArea,getSafeBottomWithResolver:(RCTPromiseResolveBlock)resolve
                 rejecter:(RCTPromiseRejectBlock)reject) {
  if (@available(iOS 11.0, *)){
    dispatch_async(dispatch_get_main_queue(), ^{
      CGFloat top =  [[UIApplication sharedApplication] delegate].window.safeAreaInsets.top;
      CGFloat bottom =  [[UIApplication sharedApplication] delegate].window.safeAreaInsets.bottom;
      resolve(@{
        @"top":[NSNumber numberWithFloat:top],
        @"bottom":[NSNumber numberWithFloat:bottom]
      });
    });
    
  }
  else{
    resolve(@{
      @"top":@0,
      @"bottom":@0
    });
  }
}
/**
 * 获取版本号
 */
RCT_REMAP_METHOD(getVersion,andResolver:(RCTPromiseResolveBlock)resolve
                 rejecter:(RCTPromiseRejectBlock)reject) {
  NSDictionary *infoDict = [[NSBundle mainBundle] infoDictionary];
  NSString *appVersion = [infoDict objectForKey:@"CFBundleShortVersionString"]; // example: 1.0.0
  NSString *buildNumber = [infoDict objectForKey:@"CFBundleVersion"];
  resolve([NSString stringWithFormat:@"%@(%@)",appVersion,buildNumber]);
}
/**
 * 判断是否支持 faceid ,touchid ,none
 */
RCT_REMAP_METHOD(getBioType,getBioTypeResolver:(RCTPromiseResolveBlock)resolve
                 rejecter:(RCTPromiseRejectBlock)reject) {
  LAContext *context = [[LAContext alloc] init];
  NSError *error = nil;

  if ([context canEvaluatePolicy:LAPolicyDeviceOwnerAuthenticationWithBiometrics error:&error]) {
      switch (context.biometryType) {
          case LABiometryTypeFaceID:
              resolve(@1);
              break;
          case LABiometryTypeTouchID:
              resolve(@2);
              break;
          default:
              resolve(@0);
              break;
      }
  } else {
    resolve(@0);
  }

  
}

/**
 * 获取当前语言
 */
RCT_REMAP_METHOD(getLang,resolver:(RCTPromiseResolveBlock)resolve
                 rejecter:(RCTPromiseRejectBlock)reject) {
  NSArray<NSString *> *appLanguages = [NSLocale preferredLanguages];
  NSString *code = @"en";
  if(appLanguages.count > 0){
    NSString *lang = appLanguages[0];
    if([lang hasPrefix:@"zh"]){
      if([lang containsString:@"Hant"]){
        code = @"zh-hk";
      }
      else if([lang containsString:@"Hans"]){
        code = @"zh";
      }
    }
  }
  resolve(code);
}
/**
 * 使设备震动
 */
RCT_EXPORT_METHOD(impact) {
  if (@available(iOS 10.0, *)) {
    UIImpactFeedbackGenerator *feedbackGenerator = [[UIImpactFeedbackGenerator alloc] initWithStyle:UIImpactFeedbackStyleMedium];
    [feedbackGenerator prepare];
    [feedbackGenerator impactOccurred];
  }
}
/**
 * 使设备震动
 */
RCT_EXPORT_METHOD(impactType:(NSString *)level :(RCTPromiseResolveBlock)resolve
                rejecter:(RCTPromiseRejectBlock)reject) {
  if (@available(iOS 10.0, *)) {
    UINotificationFeedbackType type = UINotificationFeedbackTypeSuccess;
    if([level isEqualToString:@"error"]){
      type = UINotificationFeedbackTypeError;
    }
    if([level isEqualToString:@"warning"]){
      type = UINotificationFeedbackTypeWarning;
    }
    UINotificationFeedbackGenerator *feedbackGenerator = [[UINotificationFeedbackGenerator alloc] init];
    [feedbackGenerator prepare];
    [feedbackGenerator notificationOccurred:type];
  }
}
/**
 * 使设备震动
 */
RCT_EXPORT_METHOD(impactIOS:(NSString *)level :(RCTPromiseResolveBlock)resolve
                 rejecter:(RCTPromiseRejectBlock)reject) {
  
  if (@available(iOS 10.0, *)) {
    UIImpactFeedbackStyle style = UIImpactFeedbackStyleMedium;
    if([level isEqualToString:@"light"]){
      style = UIImpactFeedbackStyleLight;
    }
    if([level isEqualToString:@"medium"]){
      style = UIImpactFeedbackStyleMedium;
    }
    if([level isEqualToString:@"heavy"]){
      style = UIImpactFeedbackStyleHeavy;
    }
    if([level isEqualToString:@"soft"]){
      style = UIImpactFeedbackStyleSoft;
    }
    if([level isEqualToString:@"rigid"]){
      style = UIImpactFeedbackStyleRigid;
    }
    UIImpactFeedbackGenerator *feedbackGenerator = [[UIImpactFeedbackGenerator alloc] initWithStyle:style];
    [feedbackGenerator prepare];
    [feedbackGenerator impactOccurred];
  }
}
/**
 * 选择图片，并且解析里面的二维码
 */
RCT_REMAP_METHOD(selectQRImage,selectQRImage:(RCTPromiseResolveBlock)resolve
                 rejecter:(RCTPromiseRejectBlock)reject) {
  
  self.selectQRImageReject = reject;
  self.selectQRImageResolve = resolve;
  dispatch_async(dispatch_get_main_queue(), ^{
    UIImagePickerController *picker = [[UIImagePickerController alloc] init];
    picker.delegate = self;
    picker.sourceType = UIImagePickerControllerSourceTypePhotoLibrary;
    
    UIViewController *root = [[[[UIApplication sharedApplication] delegate] window] rootViewController];
    [root presentViewController:picker animated:YES completion:nil];
  });
}
// UIImagePickerControllerDelegate 方法
- (void)imagePickerController:(UIImagePickerController *)picker didFinishPickingMediaWithInfo:(NSDictionary<UIImagePickerControllerInfoKey,id> *)info {
  [picker dismissViewControllerAnimated:YES completion:nil];
  UIImage *selectedImage = info[UIImagePickerControllerOriginalImage];
  
  // 解析二维码
  CIDetector *detector = [CIDetector detectorOfType:CIDetectorTypeQRCode
                                            context:nil
                                            options:@{CIDetectorAccuracy: CIDetectorAccuracyHigh}];
  CIImage *ciImage = [[CIImage alloc] initWithImage:selectedImage];
  NSArray *features = [detector featuresInImage:ciImage];
  
  if (features.count > 0) {
    // 假设我们只关心图片中的第一个二维码
    CIQRCodeFeature *feature = [features firstObject];
    NSString *qrCodeString = feature.messageString;
    self.selectQRImageResolve(qrCodeString);
  } else {
    NSError *error = [NSError errorWithDomain:@"QRCodeScanner" code:200 userInfo:@{NSLocalizedDescriptionKey: @"No QR code found"}];
    self.selectQRImageReject(@"no_qr_codes", @"No QR codes were found in the image.", error);
  }
}

- (void)imagePickerControllerDidCancel:(UIImagePickerController *)picker {
  [picker dismissViewControllerAnimated:YES completion:nil];
  NSError *error = [NSError errorWithDomain:@"QRCodeScanner" code:201 userInfo:@{NSLocalizedDescriptionKey: @"Image picker was cancelled"}];
  self.selectQRImageReject(@"image_picker_cancelled", @"Image picker was cancelled.", error);
}

/**
 * 存储密码，这里应该用于 APP 密码，不涉及 私钥存储
 */
RCT_EXPORT_METHOD(savePassword:(NSString *)password forAccount:(NSString *)accountName service:(NSString *)serviceName resolver:(RCTPromiseResolveBlock)resolve rejecter:(RCTPromiseRejectBlock)reject){
    NSDictionary *keychainItem = @{
        (__bridge id)kSecClass: (__bridge id)kSecClassGenericPassword,
        (__bridge id)kSecAttrAccount: accountName,
        (__bridge id)kSecAttrService: serviceName,
        (__bridge id)kSecValueData: [password dataUsingEncoding:NSUTF8StringEncoding]
    };

    SecItemDelete((__bridge CFDictionaryRef)keychainItem);
    OSStatus status = SecItemAdd((__bridge CFDictionaryRef)keychainItem, NULL);

    if (status == errSecSuccess) {
        resolve(@YES);
    } else {
        NSError *error = [NSError errorWithDomain:NSOSStatusErrorDomain code:status userInfo:nil];
        reject(@"save_error", @"Failed to save the password", error);
    }
}
/**
 * 获取密码，这里应该用于 APP 密码，不涉及 私钥读取
 */
RCT_EXPORT_METHOD(getPassword:(NSString *)account service:(NSString *)service resolver:(RCTPromiseResolveBlock)resolve rejecter:(RCTPromiseRejectBlock)reject) {
    NSDictionary *query = @{
        (__bridge id)kSecClass: (__bridge id)kSecClassGenericPassword,
        (__bridge id)kSecAttrService: service,
        (__bridge id)kSecAttrAccount: account,
        (__bridge id)kSecReturnData: @YES,
        (__bridge id)kSecMatchLimit: (__bridge id)kSecMatchLimitOne
    };

    CFTypeRef dataTypeRef = NULL;
    OSStatus status = SecItemCopyMatching((__bridge CFDictionaryRef)query, &dataTypeRef);
    if (status == errSecSuccess) {
        NSData *resultData = (__bridge_transfer NSData *)dataTypeRef;
        NSString *password = [[NSString alloc] initWithData:resultData encoding:NSUTF8StringEncoding];
        resolve(password);
    } else {
        NSError *error = [NSError errorWithDomain:NSOSStatusErrorDomain code:status userInfo:nil];
        reject(@"no_password", @"Failed to retrieve the password from Keychain", error);
    }
}
/**
 * 验证 faceid 
 */
// 修改方法以使用Promise
RCT_EXPORT_METHOD(authenticateWithFaceID:(NSString *)localizedReason
                  resolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)
{
    LAContext *context = [[LAContext alloc] init];
    NSError *error = nil;

    // 检查是否支持Face ID
    if ([context canEvaluatePolicy:LAPolicyDeviceOwnerAuthenticationWithBiometrics error:&error]) {
        [context evaluatePolicy:LAPolicyDeviceOwnerAuthenticationWithBiometrics
                localizedReason:localizedReason // 使用从JS传入的localizedReason
                          reply:^(BOOL success, NSError *error) {
                              if (success) {
                                resolve(@YES);
                              } else {
                                resolve(@NO);
                              }
                          }];
    } else {
        if (error) {
            reject(@"BIOMETRICS_NOT_AVAILABLE", @"Biometrics not available or not enrolled", error);
        } else {
            reject(@"BIOMETRICS_NOT_AVAILABLE", @"Biometrics not available or not enrolled", nil);
        }
    }
}

/**
 getWalletFiles
 */
RCT_REMAP_METHOD(getWalletFiles,getWalletFilesResolver:(RCTPromiseResolveBlock)resolve
                  rejecter:(RCTPromiseRejectBlock)reject)
{
  NSArray *stringArray = @[];
  resolve(stringArray);
    
}

@end
