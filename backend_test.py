#!/usr/bin/env python3
"""
Backend API Testing for VideoCrypt Mobile WebView App
Tests the basic FastAPI server endpoints
"""

import requests
import json
import os
from datetime import datetime

# Get backend URL from environment
BACKEND_URL = os.environ.get('EXPO_PUBLIC_BACKEND_URL', 'https://meeting-webview.preview.emergentagent.com')
API_BASE_URL = f"{BACKEND_URL}/api"

def test_root_endpoint():
    """Test the root API endpoint"""
    try:
        response = requests.get(f"{API_BASE_URL}/")
        print(f"✓ Root endpoint status: {response.status_code}")
        
        if response.status_code == 200:
            data = response.json()
            print(f"✓ Root response: {data}")
            if data.get("message") == "Hello World":
                print("✓ Root endpoint working correctly")
                return True
            else:
                print("❌ Root endpoint returned unexpected message")
                return False
        else:
            print(f"❌ Root endpoint failed with status {response.status_code}")
            return False
            
    except Exception as e:
        print(f"❌ Root endpoint test failed: {str(e)}")
        return False

def test_status_endpoints():
    """Test the status check endpoints"""
    try:
        # Test POST /status
        test_data = {
            "client_name": "VideoCrypt_Mobile_Test_Client"
        }
        
        print(f"Testing POST {API_BASE_URL}/status")
        post_response = requests.post(
            f"{API_BASE_URL}/status",
            json=test_data,
            headers={"Content-Type": "application/json"}
        )
        
        print(f"✓ POST status endpoint status: {post_response.status_code}")
        
        if post_response.status_code == 200:
            post_data = post_response.json()
            print(f"✓ POST status response: {post_data}")
            
            # Verify response structure
            required_fields = ["id", "client_name", "timestamp"]
            if all(field in post_data for field in required_fields):
                print("✓ POST status endpoint structure correct")
                
                # Test GET /status
                print(f"Testing GET {API_BASE_URL}/status")
                get_response = requests.get(f"{API_BASE_URL}/status")
                print(f"✓ GET status endpoint status: {get_response.status_code}")
                
                if get_response.status_code == 200:
                    get_data = get_response.json()
                    print(f"✓ GET status response length: {len(get_data)}")
                    
                    # Check if our created status is in the list
                    created_id = post_data["id"]
                    found_status = any(status["id"] == created_id for status in get_data)
                    
                    if found_status:
                        print("✓ Status endpoints working correctly - data persistence verified")
                        return True
                    else:
                        print("❌ Created status not found in GET response")
                        return False
                else:
                    print(f"❌ GET status endpoint failed with status {get_response.status_code}")
                    return False
            else:
                print("❌ POST status response missing required fields")
                return False
        else:
            print(f"❌ POST status endpoint failed with status {post_response.status_code}")
            print(f"Response: {post_response.text}")
            return False
            
    except Exception as e:
        print(f"❌ Status endpoints test failed: {str(e)}")
        return False

def test_cors_headers():
    """Test CORS configuration"""
    try:
        response = requests.options(f"{API_BASE_URL}/")
        print(f"✓ CORS preflight status: {response.status_code}")
        
        cors_headers = {
            'Access-Control-Allow-Origin': response.headers.get('Access-Control-Allow-Origin'),
            'Access-Control-Allow-Methods': response.headers.get('Access-Control-Allow-Methods'),
            'Access-Control-Allow-Headers': response.headers.get('Access-Control-Allow-Headers')
        }
        
        print(f"✓ CORS headers: {cors_headers}")
        
        if cors_headers['Access-Control-Allow-Origin'] == '*':
            print("✓ CORS configured correctly for mobile app")
            return True
        else:
            print("❌ CORS may not be configured properly")
            return False
            
    except Exception as e:
        print(f"❌ CORS test failed: {str(e)}")
        return False

def run_backend_tests():
    """Run all backend tests"""
    print("=" * 60)
    print("VIDEOCRYPT MOBILE WEBVIEW APP - BACKEND API TESTS")
    print("=" * 60)
    print(f"Testing backend at: {API_BASE_URL}")
    print()
    
    test_results = []
    
    # Test 1: Root endpoint
    print("1. Testing Root Endpoint...")
    test_results.append(test_root_endpoint())
    print()
    
    # Test 2: Status endpoints
    print("2. Testing Status Endpoints...")
    test_results.append(test_status_endpoints())
    print()
    
    # Test 3: CORS headers
    print("3. Testing CORS Configuration...")
    test_results.append(test_cors_headers())
    print()
    
    # Summary
    print("=" * 60)
    print("TEST SUMMARY")
    print("=" * 60)
    
    passed = sum(test_results)
    total = len(test_results)
    
    print(f"Tests passed: {passed}/{total}")
    
    if passed == total:
        print("✅ ALL BACKEND TESTS PASSED")
        print("✅ Backend API is working correctly for the VideoCrypt mobile app")
        return True
    else:
        print("❌ SOME BACKEND TESTS FAILED")
        print("❌ Backend API has issues that need attention")
        return False

if __name__ == "__main__":
    success = run_backend_tests()
    exit(0 if success else 1)