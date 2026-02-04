package com.hashapp.tools;

import android.app.Activity;
import android.app.Dialog;
import android.os.Build;
import android.view.WindowManager;


import com.hashapp.R;

import java.lang.ref.WeakReference;

public class SplashScreen {
    private static Dialog mSplashDialog;
    private static WeakReference<Activity> mActivity;

    public static void show(Activity activity) {
        if(activity == null) return;
        if(mSplashDialog != null && mSplashDialog.isShowing()) return;
        activity.runOnUiThread(() -> {
            mActivity = new WeakReference<>(activity);
            mSplashDialog = new Dialog(activity, R.style.SplashScreen);
            mSplashDialog.setContentView(R.layout.launch_screen);
            mSplashDialog.setCancelable(false);
            setActivityAndroidP(mSplashDialog);
            if(!mSplashDialog.isShowing()){
                mSplashDialog.show();
            }
        });
    }
    public static void close(Activity activity) {
        if(activity == null) return;
        final Activity _activity = activity;

        _activity.runOnUiThread(new Runnable() {
            @Override
            public void run() {
                if (mSplashDialog != null && mSplashDialog.isShowing()) {
                    boolean isDestroyed = false;

                    if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.JELLY_BEAN_MR1) {
                        isDestroyed = _activity.isDestroyed();
                    }

                    if (!_activity.isFinishing() && !isDestroyed) {
                        mSplashDialog.dismiss();
                    }
                    mSplashDialog = null;
                }
            }
        });
    }
    private static void setActivityAndroidP(Dialog dialog) {
        //设置全屏展示
        if (Build.VERSION.SDK_INT >= 28) {
            if (dialog != null && dialog.getWindow() != null) {
                dialog.getWindow().addFlags(WindowManager.LayoutParams.FLAG_LAYOUT_NO_LIMITS);//全屏显示
                WindowManager.LayoutParams lp = dialog.getWindow().getAttributes();
                lp.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
                dialog.getWindow().setAttributes(lp);
            }
        }
    }
}
