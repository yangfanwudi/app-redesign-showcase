"""
Extract a lossless RGBA hardware phone bezel (with transparent outer edges &
transparent screen aperture) from two renders over pure black and pure white backing.

Usage:
  python extract_iphone_shell.py --black black.png --white white.png --out shell_3x.png \
      [--test-ui screen.png --test-out preview.png]
"""
import argparse
import os
import numpy as np
from PIL import Image, ImageDraw


def main():
    parser = argparse.ArgumentParser(description="Two-background difference matting for phone hardware bezels.")
    parser.add_argument("--black", required=True, help="PNG rendered over pure black (0,0,0)")
    parser.add_argument("--white", required=True, help="PNG rendered over pure white (255,255,255)")
    parser.add_argument("--out", required=True, help="Output RGBA bezel PNG path")
    parser.add_argument("--alpha-threshold", type=float, default=0.015, help="Noise floor below which alpha snaps to 0")
    parser.add_argument("--test-ui", help="Optional UI screenshot to preview inside the extracted shell")
    parser.add_argument("--test-out", help="Optional output path for the composite preview PNG")
    parser.add_argument("--corner-radius", type=int, default=156, help="Corner radius for optional preview mask")
    args = parser.parse_args()

    cb = np.array(Image.open(args.black).convert("RGB"), dtype=np.float32)
    cw = np.array(Image.open(args.white).convert("RGB"), dtype=np.float32)
    if cb.shape != cw.shape:
        raise ValueError(f"Input dimensions mismatch: {cb.shape} vs {cw.shape}")

    # C_w - C_b = 255 * (1 - alpha)
    diff = (cw - cb).mean(axis=2)
    alpha = np.clip(1.0 - diff / 255.0, 0.0, 1.0)

    # Un-premultiply foreground RGB from pure black backing (C_b = alpha * F)
    rgb = np.zeros_like(cb)
    mask = alpha > args.alpha_threshold
    for c in range(3):
        rgb[:, :, c][mask] = np.clip(cb[:, :, c][mask] / alpha[mask], 0.0, 255.0)

    alpha_u8 = np.where(alpha < args.alpha_threshold, 0, np.clip(np.round(alpha * 255.0), 0, 255)).astype(np.uint8)
    rgba = np.dstack([np.clip(np.round(rgb), 0, 255).astype(np.uint8), alpha_u8])

    os.makedirs(os.path.dirname(os.path.abspath(args.out)), exist_ok=True)
    Image.fromarray(rgba, "RGBA").save(args.out, optimize=True)

    H, W = alpha_u8.shape
    mid_y = H // 2
    row_a = alpha_u8[mid_y, :]
    hole_xs = np.where((row_a < 10) & (np.arange(W) > 40) & (np.arange(W) < W - 40))[0]
    col_x = int(W * 0.35)  # off-center to miss Dynamic Island
    col_a = alpha_u8[:, col_x]
    hole_ys = np.where((col_a < 10) & (np.arange(H) > 40) & (np.arange(H) < H - 40))[0]
    body_xs = np.where(alpha_u8[mid_y, :] > 20)[0]

    print(f"Shell size: {W}x{H}")
    print(f"Body bounds X at mid_y: {body_xs.min()}..{body_xs.max()}")
    print(f"Screen hole X at mid_y: {hole_xs.min()}..{hole_xs.max()} (w={hole_xs.max() - hole_xs.min() + 1})")
    print(f"Screen hole Y at col_x={col_x}: {hole_ys.min()}..{hole_ys.max()} (h={hole_ys.max() - hole_ys.min() + 1})")
    print(f"Saved: {args.out}")

    if args.test_ui and args.test_out:
        sx0, sx1 = int(hole_xs.min()), int(hole_xs.max())
        sy0, sy1 = int(hole_ys.min()), int(hole_ys.max())
        sw, sh = sx1 - sx0 + 1, sy1 - sy0 + 1
        canvas = Image.new("RGBA", (W, H), (242, 246, 255, 255))
        ui = Image.open(args.test_ui).convert("RGBA").resize((sw + 8, sh + 8), Image.Resampling.LANCZOS)
        ui_mask = Image.new("L", ui.size, 0)
        ImageDraw.Draw(ui_mask).rounded_rectangle([0, 0, ui.width - 1, ui.height - 1], radius=args.corner_radius, fill=255)
        ui_layer = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        ui_layer.paste(ui, (sx0 - 4, sy0 - 4), ui_mask)
        canvas = Image.alpha_composite(canvas, ui_layer)
        shell_im = Image.open(args.out).convert("RGBA")
        canvas = Image.alpha_composite(canvas, shell_im)
        os.makedirs(os.path.dirname(os.path.abspath(args.test_out)), exist_ok=True)
        canvas.resize((W // 2, H // 2), Image.Resampling.LANCZOS).save(args.test_out)
        print(f"Saved preview: {args.test_out}")


if __name__ == "__main__":
    main()
