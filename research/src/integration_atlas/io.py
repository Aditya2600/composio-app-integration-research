from __future__ import annotations

import csv
import json
from collections.abc import Iterable
from pathlib import Path
from typing import TypeVar

from pydantic import BaseModel, TypeAdapter

from .models import AppSeed

T = TypeVar("T", bound=BaseModel)


def load_seeds(path: Path) -> list[AppSeed]:
    with path.open(newline="", encoding="utf-8") as handle:
        return [AppSeed.model_validate(row) for row in csv.DictReader(handle)]


def write_model(path: Path, model: BaseModel) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    temporary = path.with_suffix(path.suffix + ".tmp")
    temporary.write_text(model.model_dump_json(indent=2), encoding="utf-8")
    temporary.replace(path)


def write_models(path: Path, models: Iterable[BaseModel]) -> None:
    payload = [model.model_dump(mode="json") for model in models]
    path.parent.mkdir(parents=True, exist_ok=True)
    temporary = path.with_suffix(path.suffix + ".tmp")
    temporary.write_text(json.dumps(payload, indent=2, ensure_ascii=False), encoding="utf-8")
    temporary.replace(path)


def read_models(path: Path, model_type: type[T]) -> list[T]:
    adapter = TypeAdapter(list[model_type])
    return adapter.validate_json(path.read_text(encoding="utf-8"))
