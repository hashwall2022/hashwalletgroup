//
//  ToolsManager.h
//  hashWallet
//
//  Created by Hans on 2024/2/28.
//

#import <Foundation/Foundation.h>
#import <UIKit/UIKit.h>
#import <Foundation/Foundation.h>
#import <React/RCTBridgeModule.h>
#import <React/RCTEventEmitter.h>
#import <UIKit/UIKit.h>
NS_ASSUME_NONNULL_BEGIN

@interface ToolsManager : NSObject<RCTBridgeModule,UINavigationControllerDelegate, UIImagePickerControllerDelegate>
+ (void)showSplashScreen;
+ (void)hideSplashScreen;
@end


NS_ASSUME_NONNULL_END
