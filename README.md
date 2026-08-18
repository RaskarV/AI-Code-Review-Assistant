# AI-Powered Code Review Assistant

An AI-enabled web application that analyzes source code and provides structured feedback including bug detection, severity analysis, improvement suggestions, edge cases, test cases, and AI-generated corrected code.

## Features

- AI-powered bug detection
- Bug severity classification
- Code improvement suggestions
- Edge case identification
- AI-generated test cases
- AI-generated corrected code
- Copy and clear code functionality
- Built-in example code
- Supports Python, Java, C++, and JavaScript
- Loading and error handling

## Tech Stack

### Frontend
- React
- Vite
- JavaScript
- CSS

### Backend
- Python
- FastAPI
- Uvicorn
- Pydantic

### AI Integration
- Groq API
- OpenAI-compatible API integration
- LLM-powered code analysis

## Architecture

```text
React Frontend
      ↓
FastAPI REST API
      ↓
AI Service
      ↓
Groq LLM
      ↓
Structured Code Review
      ↓
Bugs | Suggestions | Edge Cases | Test Cases | Corrected Code