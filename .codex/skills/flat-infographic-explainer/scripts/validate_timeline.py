#!/usr/bin/env python3
"""Validate a flat-infographic scene and caption timing manifest."""

from __future__ import annotations

import argparse
import json
import math
import sys
from pathlib import Path
from typing import Any


def _number(value: Any) -> bool:
    return isinstance(value, (int, float)) and not isinstance(value, bool) and math.isfinite(value)


def _visible_chars(text: str) -> int:
    return len("".join(text.split()))


def _to_frame(seconds: float, fps: float) -> int:
    """Match JavaScript Math.round for non-negative timeline values."""
    return math.floor(seconds * fps + 0.5)


def validate_manifest(data: Any) -> tuple[list[str], list[str]]:
    errors: list[str] = []
    warnings: list[str] = []

    if not isinstance(data, dict):
        return ["manifest root must be a JSON object"], warnings

    duration = data.get("durationSeconds")
    fps = data.get("fps", 30)
    max_caption_chars = data.get("maxCaptionChars", 24)
    if not _number(duration) or duration <= 0:
        errors.append("durationSeconds must be a finite positive number")
        duration = 0
    if not _number(fps) or fps <= 0:
        errors.append("fps must be a finite positive number")
        fps = 30
    if not isinstance(max_caption_chars, int) or max_caption_chars <= 0:
        errors.append("maxCaptionChars must be a positive integer")
        max_caption_chars = 24

    fps_value = float(fps)
    duration_value = float(duration) if duration else 0.0
    total_frames = math.ceil(duration_value * fps_value) if duration else 0
    time_epsilon = 1e-6
    scenes = data.get("scenes")
    if not isinstance(scenes, list) or not scenes:
        errors.append("scenes must be a non-empty array")
    else:
        previous_end = 0.0
        previous_end_frame = 0
        scene_ids: set[str] = set()
        for index, scene in enumerate(scenes):
            prefix = f"scene {index}"
            if not isinstance(scene, dict):
                errors.append(f"{prefix} must be an object")
                continue
            scene_id = scene.get("id")
            start = scene.get("from")
            end = scene.get("to")
            if not isinstance(scene_id, str) or not scene_id.strip():
                errors.append(f"{prefix} id must be a non-empty string")
            elif scene_id in scene_ids:
                errors.append(f"{prefix} repeats id {scene_id!r}")
            else:
                scene_ids.add(scene_id)
            if not _number(start) or not _number(end):
                errors.append(f"{prefix} from/to must be finite numbers")
                continue
            start = float(start)
            end = float(end)
            start_frame = _to_frame(start, fps_value)
            is_final_scene = index == len(scenes) - 1
            end_frame = (
                total_frames
                if is_final_scene and total_frames
                else _to_frame(end, fps_value)
            )
            if start < 0 or end <= start:
                errors.append(f"{prefix} has invalid range {start}-{end}s")
            if end_frame <= start_frame:
                errors.append(
                    f"{prefix} collapses to an empty frame range {start_frame}-{end_frame}"
                )
            if abs(start - previous_end) > time_epsilon:
                errors.append(
                    f"{prefix} starts at {start}s; previous scene ends at {previous_end}s"
                )
            if start_frame != previous_end_frame:
                errors.append(
                    f"{prefix} starts at frame {start_frame}; previous scene ends at frame {previous_end_frame}"
                )
            if duration and end > duration_value + time_epsilon:
                errors.append(f"{prefix} ends beyond durationSeconds at {end}s")
            if total_frames and end_frame > total_frames:
                errors.append(f"{prefix} ends beyond total frame count at frame {end_frame}")
            previous_end = end
            previous_end_frame = end_frame
        if duration and abs(previous_end - duration_value) > time_epsilon:
            errors.append(
                f"scenes end at {previous_end}s; expected durationSeconds {duration}s"
            )
        if total_frames and previous_end_frame != total_frames:
            errors.append(
                f"scenes end at frame {previous_end_frame}; expected frame {total_frames}"
            )

    captions = data.get("captions")
    if not isinstance(captions, list) or not captions:
        errors.append("captions must be a non-empty array")
    else:
        previous_end_ms = 0.0
        duration_ms = duration_value * 1000 if duration else 0
        for index, caption in enumerate(captions):
            prefix = f"caption {index}"
            if not isinstance(caption, dict):
                errors.append(f"{prefix} must be an object")
                continue
            text = caption.get("text")
            start = caption.get("startMs")
            end = caption.get("endMs")
            if not isinstance(text, str) or not text.strip():
                errors.append(f"{prefix} text must be non-empty")
            else:
                if text != text.strip():
                    errors.append(f"{prefix} has leading or trailing whitespace")
                if any(char in text for char in "\r\n\u2028\u2029"):
                    errors.append(f"{prefix} contains a line break")
                char_count = _visible_chars(text)
                if char_count > max_caption_chars:
                    warnings.append(
                        f"{prefix} has {char_count} visible characters; review single-line fit"
                    )
            if not _number(start) or not _number(end):
                errors.append(f"{prefix} startMs/endMs must be finite numbers")
                continue
            start = float(start)
            end = float(end)
            if start < 0 or end <= start:
                errors.append(f"{prefix} has invalid range {start}-{end}ms")
            if start < previous_end_ms - 0.5:
                errors.append(
                    f"{prefix} overlaps: starts at {start}ms before {previous_end_ms}ms"
                )
            if duration_ms and end > duration_ms + time_epsilon * 1000:
                errors.append(f"{prefix} ends beyond durationSeconds at {end}ms")
            if end - start < 650:
                warnings.append(f"{prefix} is visible for less than 650ms")
            previous_end_ms = end

    return errors, warnings


def _self_test() -> int:
    valid = {
        "durationSeconds": 4,
        "fps": 30,
        "scenes": [
            {"id": "hook", "from": 0, "to": 2},
            {"id": "rule", "from": 2, "to": 4},
        ],
        "captions": [
            {"text": "先问一个问题", "startMs": 0, "endMs": 1800},
            {"text": "再看法律规则", "startMs": 2000, "endMs": 3900},
        ],
    }
    errors, _ = validate_manifest(valid)
    if errors:
        print("self-test failed on valid manifest:", *errors, sep="\n- ")
        return 1

    invalid = json.loads(json.dumps(valid, ensure_ascii=False))
    invalid["scenes"][1]["from"] = 2.5
    invalid["captions"][1]["startMs"] = 1700
    errors, _ = validate_manifest(invalid)
    if len(errors) < 2:
        print("self-test failed to detect a scene gap and caption overlap")
        return 1

    one_frame_gap = json.loads(json.dumps(valid, ensure_ascii=False))
    one_frame_gap["scenes"] = [
        {"id": "hook", "from": 0, "to": 1},
        {"id": "rule", "from": 1 + 1 / 60, "to": 4},
    ]
    errors, _ = validate_manifest(one_frame_gap)
    if not any("frame" in error for error in errors):
        print("self-test failed to detect a one-frame scene gap")
        return 1

    fractional_duration = {
        "durationSeconds": 4.01,
        "fps": 30,
        "scenes": [{"id": "only", "from": 0, "to": 4.01}],
        "captions": [
            {"text": "最后一帧仍需覆盖尾音", "startMs": 0, "endMs": 4010}
        ],
    }
    errors, _ = validate_manifest(fractional_duration)
    if errors:
        print(
            "self-test rejected a valid fractional-frame audio duration:",
            *errors,
            sep="\n- ",
        )
        return 1
    print("validate_timeline.py self-test passed")
    return 0


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("manifest", nargs="?", type=Path)
    parser.add_argument("--self-test", action="store_true")
    args = parser.parse_args()

    if args.self_test:
        return _self_test()
    if args.manifest is None:
        parser.error("manifest is required unless --self-test is used")

    try:
        data = json.loads(args.manifest.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        print(f"failed to read manifest: {exc}", file=sys.stderr)
        return 2

    errors, warnings = validate_manifest(data)
    for warning in warnings:
        print(f"warning: {warning}")
    if errors:
        for error in errors:
            print(f"error: {error}", file=sys.stderr)
        return 1

    print(
        "timeline validation passed: "
        f"{len(data['scenes'])} scenes, {len(data['captions'])} captions, "
        f"{data['durationSeconds']}s"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
