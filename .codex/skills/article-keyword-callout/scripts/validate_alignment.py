#!/usr/bin/env python3
"""Validate the measurable spatial and timing invariants of a callout shot."""

from __future__ import annotations

import argparse
import json
import math
from pathlib import Path
from typing import Any


class ManifestError(ValueError):
    pass


def number(value: Any, label: str) -> float:
    if not isinstance(value, (int, float)) or isinstance(value, bool):
        raise ManifestError(f"{label} must be a number")
    if not math.isfinite(float(value)):
        raise ManifestError(f"{label} must be finite")
    return float(value)


def point(value: Any, label: str) -> tuple[float, float]:
    if not isinstance(value, list) or len(value) != 2:
        raise ManifestError(f"{label} must be a two-number array")
    return number(value[0], f"{label}[0]"), number(value[1], f"{label}[1]")


def obj(data: dict[str, Any], key: str) -> dict[str, Any]:
    value = data.get(key)
    if not isinstance(value, dict):
        raise ManifestError(f"{key} must be an object")
    return value


def near(actual: float, expected: float, tolerance: float, label: str) -> None:
    if abs(actual - expected) > tolerance:
        raise ManifestError(
            f"{label}: got {actual:.3f}, expected {expected:.3f} +/- {tolerance:.3f}"
        )


def validate(data: dict[str, Any]) -> dict[str, float]:
    canvas = obj(data, "canvas")
    width = number(canvas.get("width"), "canvas.width")
    height = number(canvas.get("height"), "canvas.height")
    fps = number(canvas.get("fps"), "canvas.fps")
    duration = number(canvas.get("durationInFrames"), "canvas.durationInFrames")
    if min(width, height, fps, duration) <= 0:
        raise ManifestError("canvas values must be positive")

    source = obj(data, "sourceLine")
    source_x, source_y = point(source.get("opticalCenter"), "sourceLine.opticalCenter")

    main = obj(data, "mainBar")
    main_x = number(main.get("x"), "mainBar.x")
    main_y = number(main.get("y"), "mainBar.y")
    main_w = number(main.get("width"), "mainBar.width")
    main_h = number(main.get("height"), "mainBar.height")
    if main_w <= 0 or main_h <= 0:
        raise ManifestError("mainBar dimensions must be positive")

    tolerance = obj(data, "tolerance")
    tolerance_x = number(tolerance.get("opticalCenterX"), "tolerance.opticalCenterX")
    tolerance_y = number(tolerance.get("opticalCenterY"), "tolerance.opticalCenterY")
    if tolerance_x < 0 or tolerance_y < 0:
        raise ManifestError("alignment tolerances cannot be negative")

    main_center_x = main_x + main_w / 2
    main_center_y = main_y + main_h / 2
    near(main_center_x, source_x, tolerance_x, "horizontal optical alignment")
    near(main_center_y, source_y, tolerance_y, "vertical optical alignment")

    camera = obj(data, "camera")
    anchor_x, anchor_y = point(camera.get("anchor"), "camera.anchor")
    close_scale = number(camera.get("closeScale"), "camera.closeScale")
    if not 1.7 <= close_scale <= 2.2:
        raise ManifestError("camera.closeScale must remain within the approved 1.7-2.2 range")

    close_left = anchor_x + (main_x - anchor_x) * close_scale
    close_top = anchor_y + (main_y - anchor_y) * close_scale
    close_right = close_left + main_w * close_scale
    expected_left, expected_top = point(
        camera.get("expectedCloseBarLeftTop"), "camera.expectedCloseBarLeftTop"
    )
    close_tolerance = number(
        tolerance.get("closeBarLeftTop"), "tolerance.closeBarLeftTop"
    )
    near(close_left, expected_left, close_tolerance, "close bar left")
    near(close_top, expected_top, close_tolerance, "close bar top")

    min_crop = number(camera.get("minimumRightCrop"), "camera.minimumRightCrop")
    if close_right < width + min_crop:
        raise ManifestError(
            f"close bar must crop at least {min_crop:.1f}px beyond the right edge"
        )

    timeline = obj(data, "timeline")
    reveal_start = number(timeline.get("revealStart"), "timeline.revealStart")
    reveal_end = number(timeline.get("revealEnd"), "timeline.revealEnd")
    medium_last = number(timeline.get("mediumLast"), "timeline.mediumLast")
    close_first = number(timeline.get("closeFirst"), "timeline.closeFirst")
    shake_start = number(timeline.get("shakeStart"), "timeline.shakeStart")
    shake_end = number(timeline.get("shakeEnd"), "timeline.shakeEnd")

    if not (0 <= reveal_start < reveal_end <= medium_last < duration):
        raise ManifestError("reveal and medium-view frames are out of order")
    if close_first != medium_last + 1:
        raise ManifestError("the close view must hard-cut exactly one frame after mediumLast")
    if not (close_first < shake_start < shake_end < duration):
        raise ManifestError("shake must start after the close cut and settle before the end")
    if (shake_end - shake_start) / fps > 0.5:
        raise ManifestError("impact disturbance must settle within 0.5 seconds")

    return {
        "mainCenterX": main_center_x,
        "mainCenterY": main_center_y,
        "closeLeft": close_left,
        "closeTop": close_top,
        "closeRight": close_right,
    }


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("manifest", type=Path, help="Path to alignment-manifest.json")
    args = parser.parse_args()

    try:
        payload = json.loads(args.manifest.read_text(encoding="utf-8"))
        if not isinstance(payload, dict):
            raise ManifestError("manifest root must be an object")
        result = validate(payload)
    except (OSError, json.JSONDecodeError, ManifestError) as error:
        parser.error(str(error))

    print(
        "Alignment OK: "
        f"medium center=({result['mainCenterX']:.1f},{result['mainCenterY']:.1f}), "
        f"close left/top=({result['closeLeft']:.1f},{result['closeTop']:.1f}), "
        f"close right={result['closeRight']:.1f}"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
