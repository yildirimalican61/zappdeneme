import requests
import sys
import json
from datetime import datetime

class StreamHubAPITester:
    def __init__(self, base_url="https://streamhub-1316.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.token = None
        self.user_data = None
        self.tests_run = 0
        self.tests_passed = 0
        self.failed_tests = []

    def log_test(self, name, success, details=""):
        """Log test results"""
        self.tests_run += 1
        if success:
            self.tests_passed += 1
            print(f"✅ {name} - PASSED")
        else:
            print(f"❌ {name} - FAILED: {details}")
            self.failed_tests.append({"test": name, "error": details})

    def test_api_endpoint(self, name, method, endpoint, expected_status, data=None, headers=None):
        """Test a single API endpoint"""
        url = f"{self.api_url}/{endpoint}"
        test_headers = {'Content-Type': 'application/json'}
        
        if headers:
            test_headers.update(headers)
        
        if self.token and 'Authorization' not in test_headers:
            test_headers['Authorization'] = f'Bearer {self.token}'

        try:
            if method == 'GET':
                response = requests.get(url, headers=test_headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=test_headers, timeout=10)
            elif method == 'DELETE':
                response = requests.delete(url, headers=test_headers, timeout=10)

            success = response.status_code == expected_status
            if success:
                self.log_test(name, True)
                return True, response.json() if response.content else {}
            else:
                self.log_test(name, False, f"Expected {expected_status}, got {response.status_code} - {response.text[:200]}")
                return False, {}

        except Exception as e:
            self.log_test(name, False, f"Exception: {str(e)}")
            return False, {}

    def test_user_registration(self):
        """Test user registration"""
        timestamp = datetime.now().strftime('%H%M%S')
        user_data = {
            "email": f"test_user_{timestamp}@example.com",
            "username": f"testuser_{timestamp}",
            "full_name": f"Test User {timestamp}",
            "password": "TestPass123!"
        }
        
        success, response = self.test_api_endpoint(
            "User Registration",
            "POST",
            "auth/register",
            200,
            data=user_data
        )
        
        if success and 'access_token' in response:
            self.token = response['access_token']
            self.user_data = response['user']
            return True
        return False

    def test_user_login(self):
        """Test user login with existing user"""
        if not self.user_data:
            return False
            
        login_data = {
            "email": self.user_data['email'],
            "password": "TestPass123!"
        }
        
        success, response = self.test_api_endpoint(
            "User Login",
            "POST", 
            "auth/login",
            200,
            data=login_data
        )
        
        if success and 'access_token' in response:
            self.token = response['access_token']
            return True
        return False

    def test_get_user_profile(self):
        """Test getting user profile"""
        success, response = self.test_api_endpoint(
            "Get User Profile",
            "GET",
            "auth/me",
            200
        )
        return success

    def test_platforms_api(self):
        """Test platforms endpoints"""
        success, response = self.test_api_endpoint(
            "Get All Platforms",
            "GET",
            "platforms",
            200
        )
        
        if success and isinstance(response, list) and len(response) > 0:
            print(f"   Found {len(response)} platforms")
            return True
        return False

    def test_content_apis(self):
        """Test content-related endpoints"""
        results = []
        
        # Test get all contents
        success, response = self.test_api_endpoint(
            "Get All Contents",
            "GET",
            "contents",
            200
        )
        results.append(success)
        if success:
            print(f"   Found {len(response)} total contents")

        # Test top content
        success, response = self.test_api_endpoint(
            "Get Top Contents",
            "GET",
            "contents/top?limit=5",
            200
        )
        results.append(success)

        # Test top movies
        success, response = self.test_api_endpoint(
            "Get Top Movies",
            "GET",
            "contents/top?type=movie&limit=5",
            200
        )
        results.append(success)

        # Test top series
        success, response = self.test_api_endpoint(
            "Get Top Series",
            "GET",
            "contents/top?type=series&limit=5",
            200
        )
        results.append(success)

        # Test new content
        success, response = self.test_api_endpoint(
            "Get New Contents",
            "GET",
            "contents/new",
            200
        )
        results.append(success)

        # Test content by genre
        success, response = self.test_api_endpoint(
            "Get Comedy Contents",
            "GET",
            "contents?genre=Komedi",
            200
        )
        results.append(success)

        # Test content by platform
        success, response = self.test_api_endpoint(
            "Get Netflix Contents",
            "GET",
            "contents?platform=netflix",
            200
        )
        results.append(success)

        # Test search
        success, response = self.test_api_endpoint(
            "Search Contents",
            "GET",
            "contents/search?q=quantum",
            200
        )
        results.append(success)

        # Test get specific content
        success, response = self.test_api_endpoint(
            "Get Specific Content",
            "GET",
            "contents/1",
            200
        )
        results.append(success)

        return all(results)

    def test_favorites_api(self):
        """Test favorites functionality"""
        if not self.token:
            return False

        results = []
        
        # Test get favorites (should be empty initially)
        success, response = self.test_api_endpoint(
            "Get Favorites (Empty)",
            "GET",
            "favorites",
            200
        )
        results.append(success)

        # Test add to favorites
        success, response = self.test_api_endpoint(
            "Add to Favorites",
            "POST",
            "favorites/1",
            200
        )
        results.append(success)

        # Test get favorites (should have 1 item)
        success, response = self.test_api_endpoint(
            "Get Favorites (With Items)",
            "GET",
            "favorites",
            200
        )
        results.append(success)

        # Test remove from favorites
        success, response = self.test_api_endpoint(
            "Remove from Favorites",
            "DELETE",
            "favorites/1",
            200
        )
        results.append(success)

        return all(results)

    def test_watch_history_api(self):
        """Test watch history functionality"""
        if not self.token:
            return False

        results = []
        
        # Test get watch history (should be empty initially)
        success, response = self.test_api_endpoint(
            "Get Watch History (Empty)",
            "GET",
            "watch-history",
            200
        )
        results.append(success)

        # Test add to watch history
        success, response = self.test_api_endpoint(
            "Add to Watch History",
            "POST",
            "watch-history?content_id=1",
            200
        )
        results.append(success)

        # Test get watch history (should have items)
        success, response = self.test_api_endpoint(
            "Get Watch History (With Items)",
            "GET",
            "watch-history",
            200
        )
        results.append(success)

        return all(results)

    def test_error_handling(self):
        """Test error handling"""
        results = []
        
        # Test non-existent content
        success, response = self.test_api_endpoint(
            "Get Non-existent Content",
            "GET",
            "contents/999999",
            404
        )
        results.append(success)

        # Test unauthorized access
        old_token = self.token
        self.token = None
        success, response = self.test_api_endpoint(
            "Unauthorized Favorites Access",
            "GET",
            "favorites",
            401
        )
        results.append(success)
        self.token = old_token

        return all(results)

    def run_all_tests(self):
        """Run all API tests"""
        print("🚀 Starting StreamHub API Tests...")
        print("=" * 50)

        # Test user registration and authentication
        print("\n📝 Testing Authentication...")
        if not self.test_user_registration():
            print("❌ Registration failed - stopping tests")
            return False

        if not self.test_user_login():
            print("❌ Login failed - stopping tests") 
            return False

        if not self.test_get_user_profile():
            print("❌ Profile access failed")

        # Test platforms
        print("\n🎬 Testing Platforms API...")
        self.test_platforms_api()

        # Test content APIs
        print("\n📺 Testing Content APIs...")
        self.test_content_apis()

        # Test favorites
        print("\n❤️ Testing Favorites API...")
        self.test_favorites_api()

        # Test watch history
        print("\n🕒 Testing Watch History API...")
        self.test_watch_history_api()

        # Test error handling
        print("\n⚠️ Testing Error Handling...")
        self.test_error_handling()

        # Print summary
        print("\n" + "=" * 50)
        print(f"📊 Test Summary:")
        print(f"   Total Tests: {self.tests_run}")
        print(f"   Passed: {self.tests_passed}")
        print(f"   Failed: {len(self.failed_tests)}")
        print(f"   Success Rate: {(self.tests_passed/self.tests_run)*100:.1f}%")

        if self.failed_tests:
            print(f"\n❌ Failed Tests:")
            for test in self.failed_tests:
                print(f"   - {test['test']}: {test['error']}")

        return len(self.failed_tests) == 0

def main():
    tester = StreamHubAPITester()
    success = tester.run_all_tests()
    return 0 if success else 1

if __name__ == "__main__":
    sys.exit(main())