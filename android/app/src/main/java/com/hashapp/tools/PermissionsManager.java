package com.hashapp.tools;

import android.Manifest;
import android.app.Activity;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.net.Uri;
import android.provider.Settings;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;
import androidx.annotation.RequiresPermission;
import androidx.core.app.ActivityCompat;
import androidx.core.content.ContextCompat;

import com.facebook.react.bridge.ActivityEventListener;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.modules.core.PermissionAwareActivity;
import com.facebook.react.modules.core.PermissionListener;

public class PermissionsManager extends ReactContextBaseJavaModule implements PermissionListener {
    ReactApplicationContext reactContext;
    private static final int CAMERA_PERMISSION_REQUEST_CODE = 101;
    private Promise promise;

    public PermissionsManager(@javax.annotation.Nullable ReactApplicationContext reactContext) {
        super(reactContext);
        this.reactContext = reactContext;
    }
    @NonNull
    @Override
    public String getName() {
        return "PermissionsManager";
    }

    @ReactMethod
    public void checkCameraAccess(Promise promise) {
        switch (ContextCompat.checkSelfPermission(reactContext, Manifest.permission.CAMERA)) {
            case PackageManager.PERMISSION_GRANTED:
                promise.resolve("Authorized");
                break;
            case PackageManager.PERMISSION_DENIED:
                promise.resolve("Denied");
                break;
            default:
                promise.resolve("Undetermined");
        }
    }
    // requestCameraPermission
    @ReactMethod
    public void requestCameraPermission(Promise promise) {
        this.promise = promise;
        PermissionAwareActivity activity = (PermissionAwareActivity) getCurrentActivity();
        activity.requestPermissions(new String[]{Manifest.permission.CAMERA}, CAMERA_PERMISSION_REQUEST_CODE, this);
    }

    // openSettings
    @ReactMethod
    public void openSettings() {
        // 打开设置页面
        Intent intent = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS);
        Uri uri = Uri.fromParts("package", reactContext.getPackageName(), null);
        intent.setAction(Settings.ACTION_APPLICATION_DETAILS_SETTINGS);
        intent.setData(uri);
        intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
        reactContext.startActivity(intent);
    }

    @Override
    public boolean onRequestPermissionsResult(int i, String[] strings, int[] ints) {
        if (i == CAMERA_PERMISSION_REQUEST_CODE) {
            if (ints.length > 0 && ints[0] == PackageManager.PERMISSION_GRANTED) {
                promise.resolve(true);
            } else {
                promise.resolve(false);
            }
            return true;
        }
        return false;
    }
}
