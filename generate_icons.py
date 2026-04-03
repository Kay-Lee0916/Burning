#!/usr/bin/env python3
"""
生成简单的 PWA 图标（绿色正方形）
需要 pillow 库：pip install pillow
"""
import os
from PIL import Image, ImageDraw

def generate_icon(size, color, output_path):
    """生成指定尺寸和颜色的正方形图标"""
    img = Image.new('RGB', (size, size), color)
    draw = ImageDraw.Draw(img)
    # 添加一个白色圆圈，使图标更有趣
    margin = size // 10
    draw.ellipse([margin, margin, size - margin, size - margin], fill=(255, 255, 255))
    # 保存
    img.save(output_path, 'PNG')
    print(f'生成图标: {output_path} ({size}x{size})')

def main():
    icon_dir = 'pwa/icons'
    os.makedirs(icon_dir, exist_ok=True)
    
    # 定义需要生成的尺寸和颜色（主题绿色 #4CAF50）
    color = (76, 175, 80)  # #4CAF50
    sizes = [72, 96, 128, 144, 152, 192, 384, 512]
    
    for size in sizes:
        output_path = os.path.join(icon_dir, f'icon-{size}x{size}.png')
        generate_icon(size, color, output_path)
    
    # 同时生成 favicon.ico（32x32）
    favicon_path = 'images/favicon.ico'
    os.makedirs('images', exist_ok=True)
    img = Image.new('RGB', (32, 32), color)
    img.save(favicon_path, 'ICO')
    print(f'生成 favicon: {favicon_path}')
    
    print('图标生成完成。')

if __name__ == '__main__':
    try:
        main()
    except ImportError:
        print('错误：需要 Pillow 库。请运行: pip install pillow')
        print('由于缺少依赖，跳过图标生成。')
        # 创建空目录以便后续手动添加图标
        os.makedirs('pwa/icons', exist_ok=True)
        open('pwa/icons/README.txt', 'w').write('请在此处放置 PWA 图标文件。')
        print('已创建空图标目录。')