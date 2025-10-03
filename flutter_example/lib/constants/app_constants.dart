class AppConstants {
  // API 相关
  static const String baseUrl = 'https://jsonplaceholder.typicode.com';
  static const Duration apiTimeout = Duration(seconds: 30);
  
  // 应用信息
  static const String appName = 'Flutter Example';
  static const String appVersion = '1.0.0';
  
  // UI 相关
  static const double defaultPadding = 16.0;
  static const double defaultRadius = 12.0;
  static const double defaultElevation = 2.0;
  
  // 动画时长
  static const Duration shortAnimation = Duration(milliseconds: 200);
  static const Duration mediumAnimation = Duration(milliseconds: 300);
  static const Duration longAnimation = Duration(milliseconds: 500);
  
  // 本地存储键
  static const String userTokenKey = 'user_token';
  static const String userInfoKey = 'user_info';
  static const String themeKey = 'theme_mode';
  
  // 错误消息
  static const String networkError = '网络连接失败，请检查网络设置';
  static const String serverError = '服务器错误，请稍后重试';
  static const String unknownError = '未知错误，请联系客服';
}