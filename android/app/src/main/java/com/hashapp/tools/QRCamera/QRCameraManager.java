package com.hashapp.tools.QRCamera;

import android.view.View;

import androidx.annotation.Nullable;
import androidx.camera.core.CameraSelector;
import androidx.camera.core.Preview;
import androidx.camera.lifecycle.ProcessCameraProvider;
import androidx.camera.view.PreviewView;
import androidx.core.content.ContextCompat;
import androidx.lifecycle.LifecycleOwner;

import com.facebook.react.bridge.ReactContext;
import com.facebook.react.uimanager.SimpleViewManager;
import com.facebook.react.uimanager.ThemedReactContext;
import com.facebook.react.uimanager.annotations.ReactProp;
import com.google.common.util.concurrent.ListenableFuture;

import java.util.Map;

public class QRCameraManager extends SimpleViewManager<View> {
    @Override
    public String getName() {
        return "QRCameraView";
    }

    @Override
    protected View createViewInstance(ThemedReactContext reactContext) {
        return new QRCameraView(reactContext);
    }
    @ReactProp(name = "cameraActive")
    public void setCameraActive(View view, boolean cameraActive) {
        ((QRCameraView) view).setCameraActive(cameraActive);
    }
    //flashMode
    @ReactProp(name = "flashMode")
    public void setFlashMode(View view, boolean flashMode) {
        ((QRCameraView) view).setFlashMode(flashMode);
    }
    @Nullable
    @Override
    public Map<String, Object> getExportedCustomBubblingEventTypeConstants() {
        return Map.of(
                "onQrResult",
                Map.of(
                        "phasedRegistrationNames",
                        Map.of("bubbled", "onQrResult")
                )
        );
    }
}
