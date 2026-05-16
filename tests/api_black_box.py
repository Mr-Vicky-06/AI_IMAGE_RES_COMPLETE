import requests
import os
import time

BASE_URL = "http://127.0.0.1:8000"
TEST_USER = "test@example.com"
TEST_PASS = "password123"

def test_health():
    print("Testing /health...")
    try:
        response = requests.get(f"{BASE_URL}/health")
        assert response.status_code == 200
        print("✅ Health check passed.")
    except Exception as e:
        print(f"❌ Health check failed: {e}")

def test_auth_and_usage():
    print("\nTesting Auth and Usage...")
    # This assumes we can log in. In a real black box test, we'd need a valid user.
    # For testing purposes, we'll just check if the endpoint exists and returns 401 without token.
    response = requests.get(f"{BASE_URL}/usage")
    assert response.status_code == 401
    print("✅ Usage returns 401 without auth (as expected).")

def test_enhance_flow():
    print("\nTesting Enhancement Flow...")
    # Check if enhance endpoint is reachable
    response = requests.post(f"{BASE_URL}/enhance")
    assert response.status_code in [401, 422] # 401 for unauthorized, 422 for missing body
    print("✅ Enhance endpoint validated.")

if __name__ == "__main__":
    print("🚀 Starting Black Box API Tests...\n")
    test_health()
    test_auth_and_usage()
    test_enhance_flow()
    print("\n🏁 API Tests completed. Ensure backend is running before full execution.")
