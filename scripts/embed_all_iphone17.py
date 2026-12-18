"""
Batch-embed UI screenshots inside a transparent RGBA phone bezel PNG and optionally
render horizontal multi-phone showcase posters with soft studio drop shadows.

Usage:
  python embed_all_iphone17.py --assets ./screens --shell ./iphone17_bezel_3x.png --out ./output \
      [--board 01.png,02.png,03.png,04.png --board-name poster_light.png --board-bg 244,247,252]
"""
import argparse
import os
from PIL import Image, ImageDraw, ImageFilter


def parse_rgb(s: str):
    parts = [int(x.strip()) for x in s.split(",")]
    if len(parts) != 3:
        raise ValueError(f"Expected R,G,B color, got: {s}")
    return tuple(parts)


def make_board(phones_dict, items, bg_rgb, out_path, H, W, pw=520, gap=64, pad_x=120, pad_y=140):
    ph = int(round(pw * H / W))
    bw = pad_x * 2 + pw * len(items) + gap * (len(items) - 1)
    bh = pad_y * 2 + ph
    board = Image.new("RGBA", (bw, bh), (*bg_rgb, 255))

    for i, key in enumerate(items):
        phone = phones_dict[key].resize((pw, ph), Image.Resampling.LANCZOS)
        x = pad_x + i * (pw + gap)
        y = pad_y
        shadow_alpha = phone.split()[3].point(lambda p: int(p * 0.28))
        shadow = Image.new("RGBA", phone.size, (15, 23, 42, 0))
        shadow.putalpha(shadow_alpha)
        shadow_layer = Image.new("RGBA", board.size, (0, 0, 0, 0))
        shadow_layer.paste(shadow, (x, y + 26))
        shadow_layer = shadow_layer.filter(ImageFilter.GaussianBlur(24))
        board = Image.alpha_composite(board, shadow_layer)
        board.alpha_composite(phone, (x, y))

    board.convert("RGB").save(out_path, quality=95)
    print(f"BOARD {out_path} ({bw}x{bh})")


def main():
    parser = argparse.ArgumentParser(description="Batch wrap mobile UI PNGs inside a hardware bezel.")
    parser.add_argument("--assets", required=True, help="Directory of UI screenshot PNGs")
    parser.add_argument("--shell", required=True, help="Lossless RGBA phone bezel PNG")
    parser.add_argument("--out", required=True, help="Output directory for wrapped PNGs")
    parser.add_argument("--sx", type=int, default=90, help="Screen hole left X in bezel pixels")
    parser.add_argument("--sy", type=int, default=90, help="Screen hole top Y in bezel pixels")
    parser.add_argument("--sw", type=int, default=1179, help="Screen hole width in bezel pixels")
    parser.add_argument("--sh", type=int, default=2556, help="Screen hole height in bezel pixels")
    parser.add_argument("--radius", type=int, default=156, help="Inner rounded mask corner radius")
    parser.add_argument("--pad", type=int, default=4, help="Pixel bleed under inner black bezel")
    parser.add_argument("--board", help="Comma-separated input filenames to assemble into a horizontal board")
    parser.add_argument("--board-name", default="00_showcase_board.png", help="Filename for optional showcase board")
    parser.add_argument("--board-bg", default="244,247,252", help="RGB background for board, e.g. 244,247,252 or 16,20,28")
    args = parser.parse_args()

    os.makedirs(args.out, exist_ok=True)
    shell = Image.open(args.shell).convert("RGBA")
    W, H = shell.size

    ui_mask = Image.new("L", (args.sw + args.pad * 2, args.sh + args.pad * 2), 0)
    ImageDraw.Draw(ui_mask).rounded_rectangle(
        [0, 0, args.sw + args.pad * 2 - 1, args.sh + args.pad * 2 - 1],
        radius=args.radius,
        fill=255,
    )

    rendered = {}
    for fname in sorted(os.listdir(args.assets)):
        if not fname.lower().endswith(".png"):
            continue
        if os.path.abspath(os.path.join(args.assets, fname)) == os.path.abspath(args.shell):
            continue
        src_path = os.path.join(args.assets, fname)
        ui = (
            Image.open(src_path)
            .convert("RGBA")
            .resize((args.sw + args.pad * 2, args.sh + args.pad * 2), Image.Resampling.LANCZOS)
        )
        canvas = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        canvas.paste(ui, (args.sx - args.pad, args.sy - args.pad), ui_mask)
        comp = Image.alpha_composite(canvas, shell)
        stem, _ = os.path.splitext(fname)
        out_name = f"{stem}_手机壳.png"
        comp.save(os.path.join(args.out, out_name), optimize=True)
        rendered[fname] = comp
        print(f"OK {out_name} ({comp.size[0]}x{comp.size[1]})")

    if args.board:
        items = [x.strip() for x in args.board.split(",") if x.strip() in rendered]
        if items:
            make_board(
                rendered,
                items,
                parse_rgb(args.board_bg),
                os.path.join(args.out, args.board_name),
                H,
                W,
            )


if __name__ == "__main__":
    main()
