package com.hashapp.tools;

import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Handler;
import android.os.Looper;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.util.Log;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;
import androidx.biometric.BiometricManager;
import androidx.biometric.BiometricPrompt;
import androidx.core.content.ContextCompat;
import androidx.fragment.app.FragmentActivity;

import com.facebook.react.bridge.ActivityEventListener;
import com.facebook.react.bridge.Arguments;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.ReadableMap;
import com.facebook.react.bridge.WritableArray;
import com.facebook.react.bridge.WritableMap;
import com.facebook.react.bridge.WritableNativeMap;
import com.google.mlkit.vision.barcode.BarcodeScanner;
import com.google.mlkit.vision.barcode.BarcodeScannerOptions;
import com.google.mlkit.vision.barcode.BarcodeScanning;
import com.google.mlkit.vision.barcode.common.Barcode;
import com.google.mlkit.vision.common.InputImage;
import com.google.protobuf.ByteString;
import com.google.protobuf.Type;
import com.hashapp.tools.keyChain.KeyChain;
import java.io.BufferedReader;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStreamReader;
import java.math.BigInteger;
import java.util.Arrays;
import java.util.concurrent.Executor;

import wallet.core.jni.BitcoinAddress;
import wallet.core.jni.CoinType;
import wallet.core.jni.HDWallet;
import wallet.core.jni.PrivateKey;
import wallet.core.jni.PublicKey;
import wallet.core.jni.proto.Ethereum;
public class ToolsManager extends ReactContextBaseJavaModule implements ActivityEventListener {
    ReactApplicationContext reactContext;
    private static final int IMAGE_PICKER_REQUEST = 1;
    private static final String E_ACTIVITY_DOES_NOT_EXIST = "E_ACTIVITY_DOES_NOT_EXIST";
    private static final String E_FAILED_TO_PICK_IMAGE = "E_FAILED_TO_PICK_IMAGE";
    private Promise promise;

    public ToolsManager(@javax.annotation.Nullable ReactApplicationContext reactContext) {
        super(reactContext);
        this.reactContext = reactContext;
        assert reactContext != null;
        reactContext.addActivityEventListener(this);
    }
    @Override
    public void onActivityResult(Activity activity, int i, int i1, @Nullable Intent intent) {
        if (i== IMAGE_PICKER_REQUEST){
            if (i1 == Activity.RESULT_OK) {
                Uri uri = intent.getData();
                InputImage image;
                try {
                    image = InputImage.fromFilePath(reactContext, uri);
                    BarcodeScannerOptions options = new BarcodeScannerOptions.Builder().setBarcodeFormats(Barcode.FORMAT_QR_CODE).build();
                    BarcodeScanner scanner = BarcodeScanning.getClient(options);
                    scanner.process(image).addOnSuccessListener(barcodes -> {
                        if (barcodes.size() > 0) {
                            Barcode barcode = barcodes.get(0);
                            promise.resolve(barcode.getDisplayValue());
                        } else {
                            promise.reject(E_FAILED_TO_PICK_IMAGE, "No QR code found");
                        }
                    }).addOnFailureListener(e -> {
                        promise.reject(E_FAILED_TO_PICK_IMAGE, e);
                    });
                } catch (IOException e) {
                    promise.reject(E_FAILED_TO_PICK_IMAGE, e);
                }


            } else {
                promise.reject(E_FAILED_TO_PICK_IMAGE, "Image picking cancelled");
            }

        }
    }

    @Override
    public void onNewIntent(Intent intent) {

    }

    @NonNull
    @Override
    public String getName() {
        return "ToolsManager";
    }

    /**
     * 关闭启动屏
     */
    @ReactMethod
    public void hideSplashScreen() {
        SplashScreen.close(getCurrentActivity());
    }
    /**
     * 获取版本号
     */
    @ReactMethod
    public void getVersion(Promise promise) {
        try {
            Context context = reactContext;
            String packageName = context.getPackageName();
            String versionName = context.getPackageManager().getPackageInfo(packageName, 0).versionName;
            int versionCode = context.getPackageManager().getPackageInfo(packageName, 0).versionCode;
            promise.resolve(versionName + "(" + versionCode + ")");
        } catch (Exception e) {
            promise.reject(e);
        }
    }

    /**
     * 判断是否支持 biometric
     */
    @ReactMethod
    public void getBioType(Promise promise) {
        try {
            BiometricManager biometricManager = BiometricManager.from(reactContext);
            switch (biometricManager.canAuthenticate(BiometricManager.Authenticators.BIOMETRIC_WEAK | BiometricManager.Authenticators.BIOMETRIC_STRONG)) {
                case BiometricManager.BIOMETRIC_SUCCESS:
                    promise.resolve(1);
                    break;
                case BiometricManager.BIOMETRIC_ERROR_NO_HARDWARE, BiometricManager.BIOMETRIC_ERROR_HW_UNAVAILABLE, BiometricManager.BIOMETRIC_ERROR_NONE_ENROLLED:
                    promise.resolve(0);
                    break;
                case BiometricManager.BIOMETRIC_ERROR_SECURITY_UPDATE_REQUIRED:
                    break;
                case BiometricManager.BIOMETRIC_ERROR_UNSUPPORTED:
                    break;
                case BiometricManager.BIOMETRIC_STATUS_UNKNOWN:
                    break;
            }
        } catch (Exception e) {
            promise.reject(e);
        }
    }

    /**
     * 获取语言
     * getLang: () => Promise<string>
     */
    @ReactMethod
    public void getLang(Promise promise) {
        try {
            promise.resolve(reactContext.getResources().getConfiguration().locale.getLanguage());
        } catch (Exception e) {
            promise.reject(e);
        }
    }

    /**
     * 震动
     */
    @ReactMethod
    public void impact() {
        Vibrator vibrator = (Vibrator) reactContext.getSystemService(Context.VIBRATOR_SERVICE);
        VibrationEffect effect = VibrationEffect.createOneShot(500, VibrationEffect.DEFAULT_AMPLITUDE);
        vibrator.vibrate(200);
    }
    /**
     * 震动
     */
    @ReactMethod
    public void impactAndroid(String type) {
        Vibrator vibrator = (Vibrator) reactContext.getSystemService(Context.VIBRATOR_SERVICE);
        if (vibrator != null && vibrator.hasVibrator()) { // 检查设备是否具备振动器
            // 检查API级别
            VibrationEffect effect = null;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                int amplitude = switch (type) {
                    case "click" -> VibrationEffect.EFFECT_CLICK;
                    case "heavyClick" -> VibrationEffect.EFFECT_HEAVY_CLICK;
                    case "doubleClick" -> VibrationEffect.EFFECT_DOUBLE_CLICK;
                    default -> VibrationEffect.EFFECT_TICK;
                };
                effect = VibrationEffect.createPredefined(amplitude);
            }
            vibrator.vibrate(effect);
        }
    }
    /**
     * 震动
     * impactType: (type: 'success' | 'warning' | 'error') => void
     */
    @ReactMethod
    public void impactType(String type) {
        VibrationEffect effect;
        switch (type) {
            case "success":
                effect = VibrationEffect.createOneShot(50, VibrationEffect.DEFAULT_AMPLITUDE);
                break;
            case "warning":
                long[] timings = {0, 100, 50, 100}; // pause, vibrate, pause, vibrate
                int[] amplitudes = {0, VibrationEffect.DEFAULT_AMPLITUDE, 0, VibrationEffect.DEFAULT_AMPLITUDE};
                effect = VibrationEffect.createWaveform(timings, amplitudes, -1);
                break;
            case "error":
                effect = VibrationEffect.createOneShot(400, VibrationEffect.DEFAULT_AMPLITUDE);
                break;
            default:
                return; // No action on unkn
        }
        Vibrator vibrator = (Vibrator) reactContext.getSystemService(Context.VIBRATOR_SERVICE);
        vibrator.vibrate(effect);

    }

    /**
     * 选择图片，并且解析里面的二维码
     */
    @ReactMethod
    public void selectQRImage(Promise promise) {
        Activity currentActivity = getCurrentActivity();
        if (currentActivity == null) {
            promise.reject(E_ACTIVITY_DOES_NOT_EXIST, "Activity doesn't exist");
            return;
        }
        this.promise = promise;
        try{
            Intent intent = new Intent(Intent.ACTION_PICK);
            intent.setType("image/*");
            getCurrentActivity().startActivityForResult(intent, IMAGE_PICKER_REQUEST);
        }
        catch (Exception e){
            promise.reject(E_FAILED_TO_PICK_IMAGE, e);
        }
    }

    /**
     * 存储密码，这里应该用于 APP 密码，不涉及 私钥存储
     * savePassword: (password: string, accountName: string, serviceName: string) => Promise<boolean>
     */
    @ReactMethod
    public void savePassword(String password, String accountName, String serviceName, Promise promise) {
        try {
            KeyChain keyChain = new KeyChain();
            promise.resolve(keyChain.saveContent(reactContext, password, accountName, serviceName));
        } catch (Exception e) {
            promise.reject(e);
        }
    }

    /**
     * 获取密码，这里应该用于 APP 密码，不涉及 私钥存储
     * getPassword: (accountName: string, serviceName: string) => Promise<string>
     */
    @ReactMethod
    public void getPassword(String accountName, String serviceName, Promise promise) {
        try {
            KeyChain keyChain = new KeyChain();
            promise.resolve(keyChain.getContent(reactContext, accountName, serviceName));
        } catch (Exception e) {
            promise.reject(e);
        }
    }

    /**
     * 生物识别
     *
     */
    @ReactMethod
    public void authenticateWithBiometrics(ReadableMap options, Promise promise) {
        new Handler(Looper.getMainLooper()).post(new Runnable() {
            @Override
            public void run() {
                FragmentActivity activity = (FragmentActivity) getCurrentActivity();
                if (activity == null) {
                    promise.reject("ACTIVITY_NULL", "Activity is null");
                    return;
                }

                Executor executor = ContextCompat.getMainExecutor(reactContext);
                String title = options.hasKey("title") ? options.getString("title") : "Authenticate";
                String subtitle = options.hasKey("subtitle") ? options.getString("subtitle") : "";
                String negativeButtonText = options.hasKey("negativeButtonText") ? options.getString("negativeButtonText") : "Cancel";
                boolean requireConfirmation = options.hasKey("requireConfirmation") && options.getBoolean("requireConfirmation");

                BiometricPrompt.PromptInfo promptInfo = new BiometricPrompt.PromptInfo.Builder()
                        .setTitle(title)
                        .setSubtitle(subtitle)
                        .setNegativeButtonText(negativeButtonText)
                        .setConfirmationRequired(requireConfirmation)
                        .build();

                BiometricPrompt biometricPrompt = new BiometricPrompt(activity, executor, new BiometricPrompt.AuthenticationCallback() {
                    @Override
                    public void onAuthenticationError(int errorCode, @NonNull CharSequence errString) {
                        super.onAuthenticationError(errorCode, errString);
//                        promise.resolve(false);
                        promise.reject(errorCode + "", (String) errString);
                    }

                    @Override
                    public void onAuthenticationSucceeded(@NonNull BiometricPrompt.AuthenticationResult result) {
                        super.onAuthenticationSucceeded(result);
                        promise.resolve(true);
                    }

                    @Override
                    public void onAuthenticationFailed() {
                        super.onAuthenticationFailed();
                        promise.resolve(false);
                    }
                });

                biometricPrompt.authenticate(promptInfo);
            }
        });
    }

    /**
     * 复制文本
     *
     */
    @ReactMethod
    public void copyText(String text, Promise promise) {
        try {
            android.content.ClipboardManager clipboard = (android.content.ClipboardManager) reactContext.getSystemService(Context.CLIPBOARD_SERVICE);
            android.content.ClipData clip = android.content.ClipData.newPlainText("Copied Text", text);
            clipboard.setPrimaryClip(clip);
            promise.resolve(true);
        } catch (Exception e) {
            promise.reject(e);
        }
    }
    /**
     * 生成 ETH 钱包助记词
     *
     */
    @ReactMethod
    public void generateETHWallet(Promise promise) {
        try {
            HDWallet wallet = new HDWallet(128,"");
            String mnemonic = wallet.mnemonic();
            String address = wallet.getAddressForCoin(CoinType.ETHEREUM);
            PublicKey publicKey = wallet.getKeyForCoin(CoinType.BITCOIN).getPublicKey(CoinType.BITCOIN);
            BitcoinAddress btcAddressP2pKh = new BitcoinAddress(publicKey, CoinType.BITCOIN.p2pkhPrefix());
            BitcoinAddress btcAddressP2sh = new BitcoinAddress(publicKey, CoinType.BITCOIN.p2shPrefix());
            String btcAddress = wallet.getAddressForCoin(CoinType.BITCOIN);
            String solAddress = wallet.getAddressForCoin(CoinType.SOLANA);
            String tronAddress = wallet.getAddressForCoin(CoinType.TRON);
            // 构建返回 map
            WritableMap map = new WritableNativeMap();
            map.putString("mnemonic", mnemonic);
            map.putString("address", address);
            map.putString("btcAddress", btcAddress);
            map.putString("btcAddressP2pKh", btcAddressP2pKh.description());
            map.putString("btcAddressP2sh", btcAddressP2sh.description());
            map.putString("solAddress", solAddress);
            map.putString("tronAddress", tronAddress);
            promise.resolve(map);

        } catch (Exception e) {
            Log.e("ToolsManager", "generateETHWallet: ", e);
            promise.reject(e);
        }
    }
    /**
     * 通过私钥生成 ETH 钱包
     *
     */
    @ReactMethod
    public void generateETHWalletByPrivateKey(String privateKey,String type, Promise promise) {
        try {
            String address = "";
            String btcAddress = "";
            String solAddress = "";
            String tronAddress = "";
            String btcAddressP2pKh = "";
            String btcAddressP2sh = "";
            byte[] data = Helper.hexToBytes(privateKey);
            PrivateKey pk = new PrivateKey(data);

            if (type.equals("eth")) {
                address =  CoinType.ETHEREUM.deriveAddress(pk);
            } else if (type.equals("btc")) {
                btcAddress = CoinType.BITCOIN.deriveAddress(pk);
                PublicKey publicKey = pk.getPublicKey(CoinType.BITCOIN);
                BitcoinAddress btcAddressP2pKhObject =  new BitcoinAddress(publicKey, CoinType.BITCOIN.p2pkhPrefix());
                BitcoinAddress btcAddressP2shObject =  new BitcoinAddress(publicKey, CoinType.BITCOIN.p2shPrefix());
                btcAddressP2pKh = btcAddressP2pKhObject.description();
                btcAddressP2sh = btcAddressP2shObject.description();
                address = btcAddress;
            } else if (type.equals("sol")) {
                solAddress = CoinType.SOLANA.deriveAddress(pk);
                address = solAddress;
            } else if (type.equals("tron")) {
                tronAddress = CoinType.TRON.deriveAddress(pk);
                address = tronAddress;
            }
//            // 构建返回 map
            WritableMap map = new WritableNativeMap();
            map.putString("address", address);
            map.putString("btcAddress", btcAddress);
            map.putString("btcAddressP2pKh", btcAddressP2pKh);
            map.putString("btcAddressP2sh", btcAddressP2sh);
            map.putString("solAddress", solAddress);
            map.putString("tronAddress", tronAddress);
            promise.resolve(map);
        } catch (Exception e) {
            Log.e("ToolsManager", "generateETHWalletByPrivateKey: ", e);
            promise.reject(e);
        }
    }
    // generateETHWalletByMnemonic
    /**
     * 通过助记词生成 ETH 钱包
     *
     */
    @ReactMethod
    public void generateETHWalletByMnemonic(String mnemonic, Promise promise) {
        try {
            Log.e("ToolsManager", "generateETHWalletByMnemonic: "+ mnemonic);
            HDWallet wallet = new HDWallet(mnemonic, "");
            String address = wallet.getAddressForCoin(CoinType.ETHEREUM);
            String btcAddress = wallet.getAddressForCoin(CoinType.BITCOIN);
            String solAddress = wallet.getAddressForCoin(CoinType.SOLANA);
            String tronAddress = wallet.getAddressForCoin(CoinType.TRON);
            PublicKey publicKey = wallet.getKeyForCoin(CoinType.BITCOIN).getPublicKey(CoinType.BITCOIN);
            BitcoinAddress btcAddressP2pKh = new BitcoinAddress(publicKey, CoinType.BITCOIN.p2pkhPrefix());
            BitcoinAddress btcAddressP2sh = new BitcoinAddress(publicKey, CoinType.BITCOIN.p2shPrefix());
            // 构建返回 map
            WritableMap map = new WritableNativeMap();
            map.putString("address", address);
            map.putString("btcAddress", btcAddress);
            map.putString("solAddress", solAddress);
            map.putString("tronAddress", tronAddress);
            map.putString("btcAddressP2pKh", btcAddressP2pKh.description());
            map.putString("btcAddressP2sh", btcAddressP2sh.description());
            promise.resolve(map);
        } catch (Exception e) {
            Log.e("ToolsManager", "generateETHWalletByMnemonic: ", e);
            promise.reject(e);
        }
    }
    /**
     * 进行交易
     * map 包换  to, value（可选gasPrice, gasLimit,）
     * signETHTransaction(map,promise)
     */
    @ReactMethod
    public void signETHTransaction(ReadableMap map, String rpcUrl, Promise promise) {
        try {
            String privateKey = map.getString("privateKey");
            String to = map.getString("to");
            String value = map.getString("value");
            if(privateKey != null && !privateKey.isEmpty() && to != null && !to.isEmpty() && value != null && !value.isEmpty()) {
                byte[] data = Helper.hexToBytes(privateKey);
                PrivateKey pk = new PrivateKey(data);
                Ethereum.SigningInput.Builder builder = Ethereum.SigningInput.newBuilder();
                String gasPrice = map.getString("gasPrice");
                if (gasPrice != null && !gasPrice.isEmpty()) {
                    builder.setGasPrice(ByteString.copyFrom(Helper.hexToBytes(gasPrice))); // gas 价格
                }
                String gasLimit = map.getString("gasLimit");
                if (gasLimit != null && !gasLimit.isEmpty()) {
                    builder.setGasLimit(ByteString.copyFrom(Helper.hexToBytes(gasLimit))); // gas 限制
                }
                builder.setChainId(ByteString.copyFrom(new byte[]{1})); // 主网
                builder.setToAddress(to); // 接收地址
//                builder.setTransaction(ByteString.copyFrom(new byte[0])); // 交易数据

            }
            throw new Exception("params error");
        } catch (Exception e) {
            Log.e("ToolsManager", "signETHTransaction: ", e);
            promise.reject(e);
        }
    }

    /**
     * 把 json 写到文件中去
     *
     */
    @ReactMethod
    public void writeJsonToFile(String json, String fileName, Promise promise) {
        try {
            FileOutputStream fos = reactContext.openFileOutput(fileName, Context.MODE_PRIVATE);
            fos.write(json.getBytes());
            fos.close();
            promise.resolve(true);
        } catch (Exception e) {
            promise.reject(e);
        }
    }
    /**
     * 读取文件中的 json
     *
     */
    @ReactMethod
    public void readJsonFromFile(String fileName, Promise promise) {
        try {
            StringBuilder stringBuilder = new StringBuilder();
            FileInputStream fis = reactContext.openFileInput(fileName);
            InputStreamReader inputStreamReader = new InputStreamReader(fis);
            BufferedReader bufferedReader = new BufferedReader(inputStreamReader);
            String line;
            while ((line = bufferedReader.readLine()) != null) {
                stringBuilder.append(line);
            }

            fis.close();
            promise.resolve(stringBuilder.toString());
        } catch (Exception e) {
            promise.reject(e);
        }
    }
    /**
     * 删除 文件
     *
     */
    @ReactMethod
    public void deleteFile(String fileName, Promise promise) {
        try {
            boolean result = reactContext.deleteFile(fileName);
            promise.resolve(result);
        } catch (Exception e) {
            promise.reject(e);
        }
    }
    /**
     * 获取 所有 wallet_ 开头的文件
     *
     */
    @ReactMethod
    public void getWalletFiles(Promise promise) {
        try {
            String[] files = reactContext.fileList();
            // 返回一个数组
            WritableArray array =  Arguments.createArray();
            for (String file : files) {
                if (file.startsWith("wallet_")) {
                    // 去掉 wallet_ 前缀
                    array.pushString(file.substring(7));
                }
            }
            promise.resolve(array);
        } catch (Exception e) {
            promise.reject(e);
        }
    }
}
