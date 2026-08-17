from pathlib import Path

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8", extra="ignore")

    openai_api_key: str
    openai_model: str = "gpt-5.6"
    atlas_output_dir: Path = Path("../data/runs")
    atlas_max_concurrency: int = 8
    composio_api_key: str | None = None

    @property
    def output_dir(self) -> Path:
        path = self.atlas_output_dir.expanduser().resolve()
        path.mkdir(parents=True, exist_ok=True)
        return path
