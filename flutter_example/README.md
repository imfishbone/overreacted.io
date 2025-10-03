# Flutter Example Project

这是一个完整的 Flutter 项目示例，展示了 Flutter 开发的最佳实践和常用功能。

## 项目结构

```
lib/
├── constants/          # 常量定义
│   └── app_constants.dart
├── models/            # 数据模型
│   └── user.dart
├── screens/           # 页面
│   └── home_screen.dart
├── services/          # 业务逻辑
│   └── api_service.dart
├── utils/             # 工具类
│   └── logger.dart
├── widgets/           # 自定义组件
│   ├── user_card.dart
│   ├── loading_widget.dart
│   └── error_widget.dart
└── main.dart          # 应用入口
```

## 功能特性

- ✅ 响应式设计 (使用 flutter_screenutil)
- ✅ 网络请求 (HTTP API)
- ✅ 状态管理 (Provider)
- ✅ 错误处理
- ✅ 加载状态
- ✅ 下拉刷新
- ✅ 图片缓存
- ✅ 自定义组件
- ✅ 日志记录
- ✅ 单元测试

## 安装和运行

### 1. 环境要求
- Flutter SDK 3.0.0+
- Dart SDK 3.0.0+

### 2. 安装依赖
```bash
flutter pub get
```

### 3. 运行项目
```bash
# 调试模式
flutter run

# 发布模式
flutter run --release

# 指定设备
flutter run -d chrome  # Web
flutter run -d android # Android
flutter run -d ios     # iOS
```

### 4. 测试
```bash
# 运行所有测试
flutter test

# 运行特定测试
flutter test test/widget_test.dart
```

## 开发命令

```bash
# 代码格式化
flutter format .

# 代码分析
flutter analyze

# 构建应用
flutter build apk          # Android APK
flutter build appbundle    # Android App Bundle
flutter build ios          # iOS
flutter build web          # Web

# 清理项目
flutter clean
flutter pub get
```

## 主要依赖

- `flutter_screenutil`: 屏幕适配
- `provider`: 状态管理
- `http`: HTTP 请求
- `dio`: 高级 HTTP 客户端
- `cached_network_image`: 网络图片缓存
- `shared_preferences`: 本地存储

## 开发指南

### 1. 添加新页面
1. 在 `lib/screens/` 创建新的页面文件
2. 在 `main.dart` 中配置路由
3. 添加导航逻辑

### 2. 添加新组件
1. 在 `lib/widgets/` 创建组件文件
2. 遵循 Flutter 组件命名规范
3. 添加必要的文档注释

### 3. 添加新服务
1. 在 `lib/services/` 创建服务文件
2. 使用依赖注入模式
3. 添加错误处理

### 4. 添加新模型
1. 在 `lib/models/` 创建模型文件
2. 实现 `fromJson` 和 `toJson` 方法
3. 添加必要的验证逻辑

## 最佳实践

1. **代码组织**: 按功能模块组织代码
2. **命名规范**: 使用清晰的命名约定
3. **错误处理**: 统一处理网络和业务错误
4. **状态管理**: 合理使用 Provider 管理状态
5. **性能优化**: 使用 const 构造函数和懒加载
6. **测试覆盖**: 编写单元测试和集成测试

## 故障排除

### 常见问题

1. **依赖冲突**
   ```bash
   flutter clean
   flutter pub get
   ```

2. **构建失败**
   ```bash
   flutter doctor
   flutter upgrade
   ```

3. **热重载不工作**
   - 重启应用
   - 检查代码语法错误

## 贡献指南

1. Fork 项目
2. 创建功能分支
3. 提交更改
4. 创建 Pull Request

## 许可证

MIT License