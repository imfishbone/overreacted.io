# Flutter 使用流程完整指南

## 1. 环境搭建

### 1.1 系统要求
- **操作系统**: Windows 10+, macOS 10.14+, Linux (Ubuntu 18.04+)
- **磁盘空间**: 至少 2.8 GB (不包括IDE/工具)
- **工具**: Git, curl, unzip, xz-utils

### 1.2 安装 Flutter SDK

#### Linux/macOS:
```bash
# 下载 Flutter SDK
cd ~/development
curl -O https://storage.googleapis.com/flutter_infra_release/releases/stable/linux/flutter_linux_3.16.0-stable.tar.xz
tar xf flutter_linux_3.16.0-stable.tar.xz

# 添加到 PATH
export PATH="$PATH:`pwd`/flutter/bin"
echo 'export PATH="$PATH:$HOME/development/flutter/bin"' >> ~/.bashrc
source ~/.bashrc
```

#### Windows:
```powershell
# 下载 Flutter SDK 并解压到 C:\flutter
# 将 C:\flutter\bin 添加到系统 PATH 环境变量
```

### 1.3 安装开发工具

#### Android 开发:
```bash
# 安装 Android Studio
# 下载地址: https://developer.android.com/studio

# 配置 Android SDK
# 在 Android Studio 中安装 Android SDK Command-line Tools
```

#### iOS 开发 (仅 macOS):
```bash
# 安装 Xcode
# 从 App Store 安装 Xcode

# 安装 CocoaPods
sudo gem install cocoapods
```

### 1.4 验证安装
```bash
flutter doctor
```

## 2. 创建 Flutter 项目

### 2.1 创建新项目
```bash
# 创建 Flutter 应用
flutter create my_flutter_app
cd my_flutter_app

# 创建 Flutter 包
flutter create --template=package my_flutter_package

# 创建 Flutter 插件
flutter create --template=plugin my_flutter_plugin
```

### 2.2 项目结构
```
my_flutter_app/
├── android/          # Android 平台代码
├── ios/              # iOS 平台代码
├── lib/              # Dart 代码
│   └── main.dart     # 应用入口
├── test/             # 测试代码
├── pubspec.yaml      # 项目配置和依赖
└── README.md
```

## 3. 开发流程

### 3.1 基础开发命令
```bash
# 获取依赖
flutter pub get

# 运行应用
flutter run

# 热重载 (在运行状态下按 'r')
# 热重启 (在运行状态下按 'R')

# 构建应用
flutter build apk          # Android APK
flutter build appbundle    # Android App Bundle
flutter build ios          # iOS 应用
flutter build web          # Web 应用
```

### 3.2 调试和测试
```bash
# 运行测试
flutter test

# 分析代码
flutter analyze

# 格式化代码
flutter format .

# 检查依赖
flutter pub deps
```

### 3.3 状态管理
Flutter 支持多种状态管理方案：

#### Provider (推荐新手)
```dart
// pubspec.yaml
dependencies:
  provider: ^6.0.0

// 使用示例
class CounterProvider extends ChangeNotifier {
  int _count = 0;
  int get count => _count;
  
  void increment() {
    _count++;
    notifyListeners();
  }
}
```

#### Riverpod (推荐进阶)
```dart
// pubspec.yaml
dependencies:
  flutter_riverpod: ^2.4.0

// 使用示例
final counterProvider = StateProvider<int>((ref) => 0);
```

#### Bloc
```dart
// pubspec.yaml
dependencies:
  flutter_bloc: ^8.1.0

// 使用示例
class CounterBloc extends Bloc<CounterEvent, int> {
  CounterBloc() : super(0) {
    on<Increment>((event, emit) => emit(state + 1));
  }
}
```

## 4. 常用 Widget 和布局

### 4.1 基础 Widget
```dart
// 文本
Text('Hello Flutter')

// 按钮
ElevatedButton(
  onPressed: () {},
  child: Text('Click me'),
)

// 图片
Image.network('https://example.com/image.jpg')

// 容器
Container(
  width: 100,
  height: 100,
  color: Colors.blue,
  child: Text('Container'),
)
```

### 4.2 布局 Widget
```dart
// 列布局
Column(
  children: [
    Text('Item 1'),
    Text('Item 2'),
  ],
)

// 行布局
Row(
  children: [
    Text('Left'),
    Text('Right'),
  ],
)

// 弹性布局
Flexible(
  child: Text('Flexible content'),
)

// 滚动视图
ListView(
  children: [
    Text('Item 1'),
    Text('Item 2'),
  ],
)
```

## 5. 导航和路由

### 5.1 基础导航
```dart
// 导航到新页面
Navigator.push(
  context,
  MaterialPageRoute(builder: (context) => SecondPage()),
);

// 返回上一页
Navigator.pop(context);

// 替换当前页面
Navigator.pushReplacement(
  context,
  MaterialPageRoute(builder: (context) => NewPage()),
);
```

### 5.2 命名路由
```dart
// main.dart
MaterialApp(
  routes: {
    '/': (context) => HomePage(),
    '/second': (context) => SecondPage(),
  },
);

// 导航
Navigator.pushNamed(context, '/second');
```

### 5.3 Go Router (推荐)
```dart
// pubspec.yaml
dependencies:
  go_router: ^12.0.0

// 使用示例
final router = GoRouter(
  routes: [
    GoRoute(
      path: '/',
      builder: (context, state) => HomePage(),
    ),
    GoRoute(
      path: '/second',
      builder: (context, state) => SecondPage(),
    ),
  ],
);
```

## 6. 网络请求和数据处理

### 6.1 HTTP 请求
```dart
// pubspec.yaml
dependencies:
  http: ^1.1.0

// 使用示例
import 'package:http/http.dart' as http;

Future<Map<String, dynamic>> fetchData() async {
  final response = await http.get(
    Uri.parse('https://api.example.com/data'),
  );
  
  if (response.statusCode == 200) {
    return json.decode(response.body);
  } else {
    throw Exception('Failed to load data');
  }
}
```

### 6.2 JSON 序列化
```dart
// pubspec.yaml
dependencies:
  json_annotation: ^4.8.0
dev_dependencies:
  json_serializable: ^6.7.0
  build_runner: ^2.4.0

// 模型类
@JsonSerializable()
class User {
  final String name;
  final String email;
  
  User({required this.name, required this.email});
  
  factory User.fromJson(Map<String, dynamic> json) => _$UserFromJson(json);
  Map<String, dynamic> toJson() => _$UserToJson(this);
}
```

## 7. 本地存储

### 7.1 SharedPreferences
```dart
// pubspec.yaml
dependencies:
  shared_preferences: ^2.2.0

// 使用示例
SharedPreferences prefs = await SharedPreferences.getInstance();
await prefs.setString('username', 'john_doe');
String? username = prefs.getString('username');
```

### 7.2 SQLite (sqflite)
```dart
// pubspec.yaml
dependencies:
  sqflite: ^2.3.0

// 使用示例
Database db = await openDatabase(
  'my_database.db',
  version: 1,
  onCreate: (db, version) {
    db.execute('CREATE TABLE users (id INTEGER PRIMARY KEY, name TEXT)');
  },
);
```

## 8. 发布和部署

### 8.1 Android 发布
```bash
# 生成签名密钥
keytool -genkey -v -keystore ~/upload-keystore.jks -keyalg RSA -keysize 2048 -validity 10000 -alias upload

# 配置签名 (android/key.properties)
storePassword=<password>
keyPassword=<password>
keyAlias=upload
storeFile=<path-to-keystore>

# 构建发布版本
flutter build appbundle --release
```

### 8.2 iOS 发布
```bash
# 构建 iOS 应用
flutter build ios --release

# 使用 Xcode 进行发布
# 1. 打开 ios/Runner.xcworkspace
# 2. 配置签名和证书
# 3. 选择 "Product" -> "Archive"
# 4. 上传到 App Store Connect
```

### 8.3 Web 部署
```bash
# 构建 Web 应用
flutter build web

# 部署到服务器
# 将 build/web 目录内容上传到 Web 服务器
```

## 9. 性能优化

### 9.1 图片优化
```dart
// 使用缓存图片
CachedNetworkImage(
  imageUrl: 'https://example.com/image.jpg',
  placeholder: (context, url) => CircularProgressIndicator(),
  errorWidget: (context, url, error) => Icon(Icons.error),
)

// 压缩图片
Image.file(
  File('path/to/image.jpg'),
  fit: BoxFit.cover,
  cacheWidth: 200,
  cacheHeight: 200,
)
```

### 9.2 列表优化
```dart
// 使用 ListView.builder 进行懒加载
ListView.builder(
  itemCount: items.length,
  itemBuilder: (context, index) {
    return ListTile(
      title: Text(items[index].title),
    );
  },
)

// 使用 const 构造函数
const Text('Static text')
```

## 10. 调试技巧

### 10.1 调试工具
```dart
// 打印调试信息
print('Debug message');
debugPrint('Debug message'); // 在 release 模式下不会打印

// 断点调试
// 在 IDE 中设置断点

// 检查 Widget 树
debugDumpApp();
```

### 10.2 性能分析
```bash
# 性能分析
flutter run --profile

# 内存分析
flutter run --trace-startup --profile
```

## 11. 常用包推荐

### 11.1 UI 相关
- `flutter_screenutil`: 屏幕适配
- `cached_network_image`: 网络图片缓存
- `shimmer`: 骨架屏效果
- `lottie`: 动画效果

### 11.2 功能相关
- `permission_handler`: 权限管理
- `image_picker`: 图片选择
- `url_launcher`: 打开外部链接
- `device_info_plus`: 设备信息

### 11.3 状态管理
- `provider`: 简单状态管理
- `riverpod`: 现代状态管理
- `flutter_bloc`: Bloc 模式

### 11.4 网络和存储
- `dio`: HTTP 客户端
- `retrofit`: REST API 客户端
- `hive`: 本地数据库
- `get_storage`: 轻量级存储

## 12. 最佳实践

### 12.1 代码组织
```
lib/
├── models/          # 数据模型
├── services/        # 业务逻辑
├── widgets/         # 自定义 Widget
├── screens/         # 页面
├── utils/           # 工具类
└── constants/       # 常量
```

### 12.2 命名规范
- 文件名使用下划线: `user_profile.dart`
- 类名使用大驼峰: `UserProfile`
- 变量名使用小驼峰: `userName`
- 常量使用全大写: `API_BASE_URL`

### 12.3 错误处理
```dart
try {
  final result = await apiCall();
  return result;
} catch (e) {
  // 记录错误
  logger.error('API call failed: $e');
  // 显示用户友好的错误信息
  showErrorDialog('网络连接失败，请稍后重试');
  return null;
}
```

这个指南涵盖了 Flutter 开发的完整流程，从环境搭建到项目发布。建议按照这个流程逐步学习和实践 Flutter 开发。