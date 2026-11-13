from pathlib import Path
import pandas as pd

from backend.domain_config import DOMAIN_DATASETS


ROOT_DIR = Path(__file__).resolve().parents[2]
DATA_DIR = ROOT_DIR / "data"


def read_dataset(file_path):
   
    for sep in [",", ";", "\t", "|"]:
        try:
            df = pd.read_csv(file_path, sep=sep)
            if df.shape[1] > 1:
                return df
        except Exception:
            continue

    return pd.read_csv(file_path, sep=None, engine="python")


def _load_domain(domain):
    return read_dataset(DATA_DIR.joinpath(*DOMAIN_DATASETS[domain]))


def load_student():
    return _load_domain("Student")


def load_software():
    return _load_domain("Software")


def load_jobs():
    return _load_domain("Jobs")


def load_projects():
    return _load_domain("Projects")


def load_all():
    return {
        "student": load_student(),
        "software": load_software(),
        "jobs": load_jobs(),
        "projects": load_projects(),
    }