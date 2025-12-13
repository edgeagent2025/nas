#!/usr/bin/env python3
import os
from PIL import Image
from pathlib import Path

def compress_png(input_path, output_path=None):
    """Compress PNG image with optimization"""
    if output_path is None:
        output_path = input_path

    img = Image.open(input_path)

    # Save with optimization
    img.save(output_path, 'PNG', optimize=True, compress_level=9)

    # Get file sizes
    original_size = os.path.getsize(input_path) if input_path != output_path else 0
    new_size = os.path.getsize(output_path)

    return original_size, new_size

def main():
    images_dir = Path('images')
    png_files = list(images_dir.glob('*.png'))

    print(f"Found {len(png_files)} PNG files to compress\n")

    total_original = 0
    total_compressed = 0

    for i, png_file in enumerate(png_files, 1):
        print(f"[{i}/{len(png_files)}] Processing {png_file.name}...", end=' ')

        # Save to temp file first
        temp_file = png_file.with_suffix('.tmp.png')

        try:
            # Get original size
            original_size = os.path.getsize(png_file)
            total_original += original_size

            # Compress to temp file
            img = Image.open(png_file)
            img.save(temp_file, 'PNG', optimize=True, compress_level=9)

            # Get compressed size
            compressed_size = os.path.getsize(temp_file)
            total_compressed += compressed_size

            # Replace original with compressed
            os.replace(temp_file, png_file)

            # Calculate savings
            saved = original_size - compressed_size
            percent = (saved / original_size) * 100 if original_size > 0 else 0

            print(f"{original_size/1024/1024:.2f}MB -> {compressed_size/1024/1024:.2f}MB ({percent:.1f}% reduction)")

        except Exception as e:
            print(f"Error: {e}")
            if temp_file.exists():
                temp_file.unlink()

    print(f"\nTotal: {total_original/1024/1024:.2f}MB -> {total_compressed/1024/1024:.2f}MB")
    total_saved = total_original - total_compressed
    total_percent = (total_saved / total_original) * 100 if total_original > 0 else 0
    print(f"Saved: {total_saved/1024/1024:.2f}MB ({total_percent:.1f}% reduction)")

if __name__ == '__main__':
    main()
