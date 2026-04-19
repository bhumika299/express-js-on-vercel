import os
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "https://mern-portfolio-hub-4.preview.emergentagent.com").rstrip("/")
API = f"{BASE_URL}/api"


@pytest.fixture(scope="module")
def client():
    s = requests.Session()
    s.headers.update({"Content-Type": "application/json"})
    return s


# ==== Root ====
def test_root_welcome(client):
    r = client.get(f"{API}/")
    assert r.status_code == 200
    assert "Portfolio" in r.json().get("message", "")


# ==== Projects: seeded list ====
def test_get_projects_seeded(client):
    r = client.get(f"{API}/projects")
    assert r.status_code == 200
    data = r.json()
    assert isinstance(data, list)
    assert len(data) >= 4
    titles = {p["title"] for p in data}
    for expected in ["SoloConnect", "Student Dropout Prediction", "Smart Home Security System", "Online Appointment System"]:
        assert expected in titles, f"Missing seeded project: {expected}"
    for p in data:
        assert "_id" not in p
        for key in ["id", "title", "description", "tech_stack", "github_link", "image_url"]:
            assert key in p


# ==== Projects CRUD ====
def test_project_crud_flow(client):
    payload = {
        "title": "TEST_Project_E2E",
        "description": "test project",
        "tech_stack": ["Python"],
        "github_link": "https://example.com",
        "image_url": "https://example.com/i.jpg",
    }
    r = client.post(f"{API}/projects", json=payload)
    assert r.status_code == 200, r.text
    created = r.json()
    pid = created["id"]
    assert created["title"] == payload["title"]
    assert "_id" not in created

    # Update
    r = client.put(f"{API}/projects/{pid}", json={"title": "TEST_Project_E2E_UPD"})
    assert r.status_code == 200
    assert r.json()["title"] == "TEST_Project_E2E_UPD"

    # Update unknown
    r = client.put(f"{API}/projects/does-not-exist", json={"title": "x"})
    assert r.status_code == 404

    # Verify through GET list
    r = client.get(f"{API}/projects")
    assert any(p["id"] == pid and p["title"] == "TEST_Project_E2E_UPD" for p in r.json())

    # Delete
    r = client.delete(f"{API}/projects/{pid}")
    assert r.status_code == 200
    assert r.json().get("success") is True

    # Delete unknown
    r = client.delete(f"{API}/projects/does-not-exist")
    assert r.status_code == 404


# ==== Contact ====
def test_contact_create_and_list(client):
    payload = {"name": "TEST_User", "email": "test_user@example.com", "message": "Hello from tests"}
    r = client.post(f"{API}/contact", json=payload)
    assert r.status_code == 200, r.text
    body = r.json()
    assert body["name"] == payload["name"]
    assert body["email"] == payload["email"]
    assert "id" in body and "_id" not in body

    r = client.get(f"{API}/contact")
    assert r.status_code == 200
    msgs = r.json()
    assert any(m["id"] == body["id"] for m in msgs)
    for m in msgs:
        assert "_id" not in m


def test_contact_invalid_email(client):
    r = client.post(f"{API}/contact", json={"name": "x", "email": "not-an-email", "message": "hi"})
    assert r.status_code == 422


def test_contact_empty_fields(client):
    r = client.post(f"{API}/contact", json={"name": "", "email": "a@b.com", "message": "hi"})
    assert r.status_code == 422
    r = client.post(f"{API}/contact", json={"name": "n", "email": "a@b.com", "message": ""})
    assert r.status_code == 422
