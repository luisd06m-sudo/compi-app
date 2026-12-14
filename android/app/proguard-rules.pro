# Keep Compi! JavaScriptInterface bridge methods
-keepclassmembers class com.compi.app.CompiBridge {
    @android.webkit.JavascriptInterface <methods>;
}
-keep class com.compi.app.CompiBackgroundWorker { *; }
-keep class com.compi.app.ReminderReceiver { *; }
-keep class com.compi.app.BootReceiver { *; }
