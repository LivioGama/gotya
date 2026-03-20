#!/bin/bash
set -e

APP_URL="http://localhost:3000"
PASS=true

# Ensure agent-browser is installed
if ! command -v agent-browser &> /dev/null; then
  echo "agent-browser not found — installing Chrome..."
  npx agent-browser install 2>&1
fi

cleanup() {
  agent-browser close 2>/dev/null || true
}
trap cleanup EXIT

echo "=== Opening app ==="
agent-browser open "$APP_URL"
agent-browser wait --load networkidle

# ── Test Case 1: Same password twice → SUCCESS ──
echo ""
echo "--- Test Case 1: Same password → SUCCESS ---"

agent-browser find testid start-verification click
agent-browser wait '[data-testid="password-input"]'
agent-browser fill '[data-testid="password-input"]' "password123"
agent-browser find testid submit-attempt click
agent-browser wait '[data-testid="password-input"]'
agent-browser fill '[data-testid="password-input"]' "password123"
agent-browser find testid submit-attempt click
agent-browser wait '[data-testid="success-message"]'

SUCCESS=$(agent-browser get text '[data-testid="success-message"]')
echo "Result: $SUCCESS"

if echo "$SUCCESS" | grep -q "Human confirmed"; then
  echo "✅ Test Case 1 PASSED"
else
  echo "❌ Test Case 1 FAILED — expected 'Human confirmed', got: $SUCCESS"
  PASS=false
fi

# ── Test Case 2: Different passwords → FAILURE ──
echo ""
echo "--- Test Case 2: Different passwords → FAILURE ---"

agent-browser find testid try-again click
agent-browser wait '[data-testid="password-input"]'
agent-browser fill '[data-testid="password-input"]' "password123"
agent-browser find testid submit-attempt click
agent-browser wait '[data-testid="password-input"]'
agent-browser fill '[data-testid="password-input"]' "password124"
agent-browser find testid submit-attempt click
agent-browser wait '[data-testid="failure-message"]'

FAILURE=$(agent-browser get text '[data-testid="failure-message"]')
echo "Result: $FAILURE"

if echo "$FAILURE" | grep -q "Suspicious behavior detected"; then
  echo "✅ Test Case 2 PASSED"
else
  echo "❌ Test Case 2 FAILED — expected 'Suspicious behavior detected', got: $FAILURE"
  PASS=false
fi

echo ""
if [ "$PASS" = true ]; then
  echo "🎉 All tests passed!"
  exit 0
else
  echo "💥 Some tests failed."
  exit 1
fi
