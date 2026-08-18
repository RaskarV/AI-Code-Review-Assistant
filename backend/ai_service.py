import os
import json
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

client = OpenAI(
    api_key=os.getenv("GROQ_API_KEY"),
    base_url="https://api.groq.com/openai/v1"
)


def analyze_code(language: str, code: str):
    prompt = f"""
You are an expert software engineer and AI code reviewer.

Analyze the following {language} code carefully.

Return your response ONLY as valid JSON in exactly this format:

{{
    "bugs": [
        {{
            "issue": "Short description of the bug",
            "severity": "High/Medium/Low",
            "explanation": "Explain why this is a problem",
            "suggested_fix": "Explain how to fix it"
        }}
    ],
    "suggestions": [
        "Suggestion 1"
    ],
    "edge_cases": [
        "Edge case 1"
    ],
    "test_cases": [
        {{
            "input": "Example input",
            "expected_result": "Expected output"
        }}
    ],
    "corrected_code": "The complete corrected and improved code"
}}

Rules:
1. Identify actual bugs and logical errors.
2. Consider runtime errors and edge cases.
3. Provide useful code-quality suggestions.
4. Generate relevant test cases.
5. corrected_code must contain the COMPLETE corrected version of the submitted code.
6. Preserve the original programming language.
7. Do not wrap the JSON inside markdown code fences.
8. Return ONLY valid JSON.

Code to analyze:

{code}
"""

    response = client.responses.create(
        model="openai/gpt-oss-20b",
        input=prompt
    )

    result = response.output_text.strip()

    return json.loads(result)