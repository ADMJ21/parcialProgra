#!/bin/bash

# Push an item
echo "Pushing 'First Item'..."
curl -X POST http://localhost:3000/stack -H "Content-Type: application/json" -d '{"value": "First Item"}'
echo -e "\n"

# Push another item
echo "Pushing 'Second Item'..."
curl -X POST http://localhost:3000/stack -H "Content-Type: application/json" -d '{"value": "Second Item"}'
echo -e "\n"

# Peek
echo "Peeking..."
curl -X GET http://localhost:3000/stack/peek
echo -e "\n"

# Find All
echo "Listing all items..."
curl -X GET http://localhost:3000/stack
echo -e "\n"

# Pop
echo "Popping..."
curl -X DELETE http://localhost:3000/stack
echo -e "\n"

# Find All after pop
echo "Listing all items after pop..."
curl -X GET http://localhost:3000/stack
echo -e "\n"
