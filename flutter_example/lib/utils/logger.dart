import 'dart:developer' as developer;

class Logger {
  static const String _name = 'FlutterExample';
  
  static void debug(String message, {String? tag}) {
    developer.log(
      message,
      name: tag ?? _name,
      level: 500, // DEBUG level
    );
  }
  
  static void info(String message, {String? tag}) {
    developer.log(
      message,
      name: tag ?? _name,
      level: 800, // INFO level
    );
  }
  
  static void warning(String message, {String? tag}) {
    developer.log(
      message,
      name: tag ?? _name,
      level: 900, // WARNING level
    );
  }
  
  static void error(String message, {Object? error, StackTrace? stackTrace, String? tag}) {
    developer.log(
      message,
      name: tag ?? _name,
      level: 1000, // ERROR level
      error: error,
      stackTrace: stackTrace,
    );
  }
  
  static void fatal(String message, {Object? error, StackTrace? stackTrace, String? tag}) {
    developer.log(
      message,
      name: tag ?? _name,
      level: 1200, // FATAL level
      error: error,
      stackTrace: stackTrace,
    );
  }
}