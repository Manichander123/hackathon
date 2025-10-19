"""
Test script for SmartGoal Backend API
This script tests all the API endpoints to ensure they work correctly.
"""

import requests
import json

BASE_URL = "http://localhost:5000/api"

def print_response(response, title):
    """Pretty print API response"""
    print(f"\n{'='*60}")
    print(f"{title}")
    print(f"{'='*60}")
    print(f"Status Code: {response.status_code}")
    try:
        print(f"Response: {json.dumps(response.json(), indent=2)}")
    except:
        print(f"Response: {response.text}")
    print(f"{'='*60}\n")

def test_backend():
    """Test all backend endpoints"""
    
    # Test 1: Register a new user
    print("\n🧪 TEST 1: Register a new user")
    register_data = {
        "name": "Test User",
        "email": "test@example.com",
        "password": "password123"
    }
    response = requests.post(f"{BASE_URL}/auth/register", json=register_data)
    print_response(response, "Register User")
    
    if response.status_code == 201:
        token = response.json().get('access_token')
        print(f"✅ Registration successful! Token: {token[:20]}...")
    else:
        print("❌ Registration failed!")
        return
    
    # Test 2: Login with the same user
    print("\n🧪 TEST 2: Login with existing user")
    login_data = {
        "email": "test@example.com",
        "password": "password123"
    }
    response = requests.post(f"{BASE_URL}/auth/login", json=login_data)
    print_response(response, "Login User")
    
    if response.status_code == 200:
        token = response.json().get('access_token')
        print(f"✅ Login successful! Token: {token[:20]}...")
    else:
        print("❌ Login failed!")
        return
    
    # Headers for authenticated requests
    headers = {"Authorization": f"Bearer {token}"}
    
    # Test 3: Get current user profile
    print("\n🧪 TEST 3: Get current user profile")
    response = requests.get(f"{BASE_URL}/auth/me", headers=headers)
    print_response(response, "Get User Profile")
    
    # Test 4: Create a goal using natural language
    print("\n🧪 TEST 4: Create goal from natural language")
    goal_data = {
        "text": "I want to save ₹50,000 in 5 months for a trip to Goa"
    }
    response = requests.post(f"{BASE_URL}/goals", json=goal_data, headers=headers)
    print_response(response, "Create Goal (NLP)")
    
    if response.status_code == 201:
        goal_id_1 = response.json().get('id')
        print(f"✅ Goal created! ID: {goal_id_1}")
    else:
        print("❌ Goal creation failed!")
        return
    
    # Test 5: Create another goal with structured data
    print("\n🧪 TEST 5: Create goal with structured data")
    goal_data = {
        "goal_name": "Buy a new laptop",
        "amount": 80000,
        "duration_months": 8,
        "category": "electronics",
        "notes": "Need for work"
    }
    response = requests.post(f"{BASE_URL}/goals", json=goal_data, headers=headers)
    print_response(response, "Create Goal (Structured)")
    
    if response.status_code == 201:
        goal_id_2 = response.json().get('id')
        print(f"✅ Goal created! ID: {goal_id_2}")
    else:
        print("❌ Goal creation failed!")
        return
    
    # Test 6: Get all goals
    print("\n🧪 TEST 6: Get all goals")
    response = requests.get(f"{BASE_URL}/goals", headers=headers)
    print_response(response, "Get All Goals")
    
    # Test 7: Get a specific goal
    print("\n🧪 TEST 7: Get specific goal")
    response = requests.get(f"{BASE_URL}/goals/{goal_id_1}", headers=headers)
    print_response(response, "Get Specific Goal")
    
    # Test 8: Update goal progress
    print("\n🧪 TEST 8: Update goal progress")
    progress_data = {"amount": 10000}
    response = requests.post(f"{BASE_URL}/goals/{goal_id_1}/progress", json=progress_data, headers=headers)
    print_response(response, "Update Goal Progress")
    
    # Test 9: Update goal details
    print("\n🧪 TEST 9: Update goal details")
    update_data = {
        "goal_name": "Trip to Goa (Updated)",
        "notes": "Beach vacation with friends"
    }
    response = requests.put(f"{BASE_URL}/goals/{goal_id_1}", json=update_data, headers=headers)
    print_response(response, "Update Goal Details")
    
    # Test 10: Get goal statistics
    print("\n🧪 TEST 10: Get goal statistics")
    response = requests.get(f"{BASE_URL}/goals/stats", headers=headers)
    print_response(response, "Get Goal Statistics")
    
    # Test 11: Delete a goal
    print("\n🧪 TEST 11: Delete a goal")
    response = requests.delete(f"{BASE_URL}/goals/{goal_id_2}", headers=headers)
    print_response(response, "Delete Goal")
    
    # Test 12: Verify goal was deleted
    print("\n🧪 TEST 12: Verify deleted goal")
    response = requests.get(f"{BASE_URL}/goals", headers=headers)
    print_response(response, "Get All Goals (After Delete)")
    
    print("\n" + "="*60)
    print("✅ ALL TESTS COMPLETED!")
    print("="*60)

if __name__ == "__main__":
    print("""
    ╔══════════════════════════════════════════════════════════╗
    ║         SmartGoal Backend API Test Suite                ║
    ║                                                          ║
    ║  Make sure the backend server is running on port 5000   ║
    ╚══════════════════════════════════════════════════════════╝
    """)
    
    try:
        test_backend()
    except requests.exceptions.ConnectionError:
        print("\n❌ ERROR: Cannot connect to backend server!")
        print("Please make sure the Flask server is running on http://localhost:5000")
    except Exception as e:
        print(f"\n❌ ERROR: {str(e)}")
