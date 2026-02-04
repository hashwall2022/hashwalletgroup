package com.hashapp.tools.QRCamera;

import android.annotation.SuppressLint;
import android.content.Context;
import android.graphics.Matrix;
import android.media.Image;
import android.util.Size;
import android.view.Choreographer;
import android.view.SurfaceView;
import android.view.View;
import android.view.ViewGroup;
import android.widget.LinearLayout;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;
import androidx.annotation.OptIn;
import androidx.camera.core.Camera;
import androidx.camera.core.CameraControl;
import androidx.camera.core.CameraSelector;
import androidx.camera.core.ExperimentalGetImage;
import androidx.camera.core.ImageAnalysis;
import androidx.camera.core.ImageCapture;
import androidx.camera.core.ImageProxy;
import androidx.camera.core.Preview;
import androidx.camera.core.resolutionselector.ResolutionSelector;
import androidx.camera.core.resolutionselector.ResolutionStrategy;
import androidx.camera.lifecycle.ProcessCameraProvider;
import androidx.camera.view.PreviewView;
import androidx.core.content.ContextCompat;
import androidx.lifecycle.LifecycleOwner;

import com.facebook.react.bridge.Arguments;
import com.facebook.react.bridge.ReactContext;
import com.facebook.react.bridge.WritableMap;
import com.facebook.react.modules.core.DeviceEventManagerModule;
import com.facebook.react.uimanager.events.RCTEventEmitter;
import com.google.android.gms.tasks.OnFailureListener;
import com.google.android.gms.tasks.OnSuccessListener;
import com.google.android.gms.tasks.Task;
import com.google.common.util.concurrent.ListenableFuture;
import com.google.mlkit.vision.barcode.BarcodeScanner;
import com.google.mlkit.vision.barcode.BarcodeScannerOptions;
import com.google.mlkit.vision.barcode.BarcodeScanning;
import com.google.mlkit.vision.barcode.common.Barcode;
import com.google.mlkit.vision.common.InputImage;

import java.util.List;
import java.util.Objects;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class QRCameraView  extends LinearLayout {
    private PreviewView previewView;
    private ProcessCameraProvider cameraProvider;
    private CameraSelector cameraSelector;
    private CameraControl cameraControl;
    private BarcodeScanner scanner;
    private ExecutorService cameraExecutor;
    private ImageAnalysis imageAnalysis;
    ReactContext context;
    boolean cameraActive = false;
    boolean isCameraInitialized = false;
    boolean flashMode = false;
    private class MyAnalyzer implements ImageAnalysis.Analyzer {

        @OptIn(markerClass = ExperimentalGetImage.class) @Override
        public void analyze(@NonNull ImageProxy imageProxy) {
            final Image mediaImage = imageProxy.getImage();
            if(mediaImage != null){
                InputImage image = InputImage.fromMediaImage(mediaImage, imageProxy.getImageInfo().getRotationDegrees());
                Task<List<Barcode>> result = scanner.process(image)
                        .addOnSuccessListener(new OnSuccessListener<List<Barcode>>() {
                            @Override
                            public void onSuccess(List<Barcode> barcodes) {
                                boolean flag = false;
                                for (Barcode barcode:barcodes){
                                    String rawValue = barcode.getRawValue();
                                    int valueType = barcode.getValueType();
                                    if(rawValue != null){
                                        flag = true;
                                        imageProxy.close();
                                        WritableMap event = Arguments.createMap();
                                        event.putString("qrCode", rawValue);
                                        context.getJSModule(RCTEventEmitter.class).receiveEvent(getId(), "onQrResult", event);
                                        break;
                                    }

                                }
                                if(!flag)  imageProxy.close();
                            }
                        })
                        .addOnFailureListener(new OnFailureListener() {
                            @Override
                            public void onFailure(@NonNull Exception e) {
                                imageProxy.close();
                            }
                        });
                return;
            }
            imageProxy.close();
        }

        @Nullable
        @Override
        public Size getDefaultTargetResolution() {
            return ImageAnalysis.Analyzer.super.getDefaultTargetResolution();
        }

        @Override
        public int getTargetCoordinateSystem() {
            return ImageAnalysis.Analyzer.super.getTargetCoordinateSystem();
        }

        @Override
        public void updateTransform(@Nullable Matrix matrix) {
            ImageAnalysis.Analyzer.super.updateTransform(matrix);
        }
    }
    public QRCameraView(ReactContext context) {
        super(context);
        this.context = context;
        setUpView();
    }
    public void setUpView() {
        PreviewView previewView = new PreviewView(context);
        previewView.setLayoutParams(new LayoutParams(LayoutParams.MATCH_PARENT, LayoutParams.MATCH_PARENT));
        addView(previewView);
        this.previewView = previewView;
    }

    @Override
    protected void onAttachedToWindow() {
        super.onAttachedToWindow();
        initCamera();
        setupLayoutHack();
    }

    @Override
    protected void onDetachedFromWindow() {
        super.onDetachedFromWindow();
        stopCamera();
        if(cameraExecutor != null) cameraExecutor.shutdown();
    }

    private void initCamera() {
        ListenableFuture<ProcessCameraProvider> cameraProviderFuture = ProcessCameraProvider.getInstance(context);
        cameraProviderFuture.addListener(() -> {
            try {
                // 用于将相机的生命周期绑定到LifecycleOwner的生命周期
                cameraProvider = cameraProviderFuture.get();
                cameraSelector = new CameraSelector.Builder()
                        .requireLensFacing(CameraSelector.LENS_FACING_BACK)
                        .build();
                isCameraInitialized = true;

                ImageAnalysis imageAnalysis = new ImageAnalysis.Builder()
                        .setResolutionSelector(new ResolutionSelector.Builder()
                            .setResolutionStrategy(new ResolutionStrategy(new Size(1280, 720), ResolutionStrategy.FALLBACK_RULE_NONE))
                            .build())
                        .setBackpressureStrategy(ImageAnalysis.STRATEGY_KEEP_ONLY_LATEST)
                        .build();
                cameraExecutor = Executors.newSingleThreadExecutor();
                BarcodeScannerOptions options = new BarcodeScannerOptions.Builder().setBarcodeFormats(Barcode.FORMAT_QR_CODE).build();
                scanner = BarcodeScanning.getClient(options);
                imageAnalysis.setAnalyzer(cameraExecutor,new MyAnalyzer());
                this.imageAnalysis = imageAnalysis;
                if(cameraActive){
                    startCamera();
                }

            } catch (Exception e) {
                e.printStackTrace();
            }
        }, ContextCompat.getMainExecutor(context));
    }
    private void startCamera(){
        if (cameraProvider != null) {
            // 用于将相机的生命周期绑定到LifecycleOwner的生命周期
            // 创建Preview对象，并设置它的SurfaceProvider为PreviewView
            Preview preview = new Preview.Builder().build();
            preview.setSurfaceProvider(previewView.getSurfaceProvider());
            // 在重新绑定之前取消所有绑定
            cameraProvider.unbindAll();
            // 将相机生命周期绑定到LifecycleOwner，并将预览用例绑定到相机
            Camera camera = cameraProvider.bindToLifecycle((LifecycleOwner) Objects.requireNonNull(context.getCurrentActivity()), cameraSelector,imageAnalysis, preview);
            cameraControl = camera.getCameraControl();
            if(flashMode){
                cameraControl.enableTorch(true);
            }
        }
    }
    private void stopCamera() {
        if (cameraProvider != null) {
            if(cameraControl != null) cameraControl.enableTorch(false);
            cameraProvider.unbindAll();
            cameraControl = null;
        }
    }

    @Override
    protected void onLayout(boolean changed, int l, int t, int r, int b) {
        super.onLayout(changed, l, t, r, b);
    }
    void setupLayoutHack() {
        Choreographer.getInstance().postFrameCallback(new Choreographer.FrameCallback() {
            @Override
            public void doFrame(long frameTimeNanos) {
                manuallyLayoutChildren();
                getViewTreeObserver().dispatchOnGlobalLayout();
                Choreographer.getInstance().postFrameCallback(this);
            }
        });
    }

    void manuallyLayoutChildren() {
        for (int i = 0; i < getChildCount(); i++) {
            View child = getChildAt(i);
            child.measure(MeasureSpec.makeMeasureSpec(getMeasuredWidth(), MeasureSpec.EXACTLY),
                    MeasureSpec.makeMeasureSpec(getMeasuredHeight(), MeasureSpec.EXACTLY));
            child.layout(0, 0, child.getMeasuredWidth(), child.getMeasuredHeight());
        }
    }

    // 对外的方法
    public void setCameraActive(boolean cameraActive) {
        this.cameraActive = cameraActive;
        if(isCameraInitialized){
            if(cameraActive){
                startCamera();
            }else{
                stopCamera();
            }
        }
    }
    public void setFlashMode(boolean flashMode){
        this.flashMode = flashMode;
        if(isCameraInitialized){
            if(cameraControl != null)  {
                cameraControl.enableTorch(flashMode);
            }
        }

    }
}
