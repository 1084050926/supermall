#!/usr/bin/env python3
"""
广东省数据中心能耗监控大屏 - 本地服务器启动脚本
使用Python内置的HTTP服务器来运行大屏系统
"""

import http.server
import socketserver
import webbrowser
import os
import sys
from pathlib import Path

# 配置
PORT = 8000
HOST = "localhost"

def main():
    # 确保在正确的目录中运行
    script_dir = Path(__file__).parent
    os.chdir(script_dir)
    
    # 检查必要文件是否存在
    required_files = ['index.html', 'styles.css', 'script.js']
    missing_files = [f for f in required_files if not Path(f).exists()]
    
    if missing_files:
        print(f"❌ 缺少必要文件: {', '.join(missing_files)}")
        sys.exit(1)
    
    print("🚀 启动广东省数据中心能耗监控大屏...")
    print(f"📡 服务器地址: http://{HOST}:{PORT}")
    print("🎯 正在启动HTTP服务器...")
    
    try:
        # 创建HTTP服务器
        handler = http.server.SimpleHTTPRequestHandler
        
        # 设置MIME类型
        handler.extensions_map.update({
            '.js': 'application/javascript',
            '.css': 'text/css',
            '.html': 'text/html',
        })
        
        with socketserver.TCPServer((HOST, PORT), handler) as httpd:
            print(f"✅ 服务器已启动在端口 {PORT}")
            print("🌐 正在打开浏览器...")
            
            # 自动打开浏览器
            try:
                webbrowser.open(f"http://{HOST}:{PORT}")
                print("✅ 浏览器已打开")
            except Exception as e:
                print(f"⚠️  无法自动打开浏览器: {e}")
                print(f"请手动访问: http://{HOST}:{PORT}")
            
            print("\n📊 大屏功能说明:")
            print("   • 全网PUE、总市电负载、IT用电负载、其他负载实时监控")
            print("   • 全网近24小时PUE曲线图")
            print("   • 站点PUE排行榜")
            print("   • 数据接入明细")
            print("   • 站点PUE分析预警事件")
            print("   • 站点IT用电稽核偏差预警事件")
            
            print(f"\n🔄 数据每5秒自动更新")
            print("🛑 按 Ctrl+C 停止服务器")
            print("-" * 50)
            
            # 启动服务器
            httpd.serve_forever()
            
    except KeyboardInterrupt:
        print("\n\n🛑 服务器已停止")
    except OSError as e:
        if e.errno == 48:  # Address already in use
            print(f"❌ 端口 {PORT} 已被占用，请尝试其他端口或关闭占用该端口的程序")
        else:
            print(f"❌ 启动服务器时出错: {e}")
        sys.exit(1)
    except Exception as e:
        print(f"❌ 未知错误: {e}")
        sys.exit(1)

if __name__ == "__main__":
    main()