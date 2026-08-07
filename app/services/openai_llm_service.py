"""
OpenAI LLM Service for local development with API key
"""
import os
import json
from typing import Dict, Any, Optional
import openai
from openai import OpenAI

class OpenAILLMService:
    def __init__(self):
        # Get API key from environment variable
        api_key = os.getenv("OPENAI_API_KEY")
        if not api_key:
            raise ValueError("OPENAI_API_KEY environment variable not set")

        self.client = OpenAI(api_key=api_key)
        self.model = os.getenv("OPENAI_MODEL", "gpt-3.5-turbo")  # or "gpt-4"

    def generate_response(self, prompt: str, context: Dict[str, Any] = None) -> str:
        """Generate response using OpenAI API"""
        try:
            # Build messages for chat completion
            messages = [
                {
                    "role": "system",
                    "content": """You are a document-preparation assistant for California family law court forms.
                    Format and rework only the facts the user provides.
                    Do not provide legal advice, recommend a course of action, or select forms for the user."""
                },
                {
                    "role": "user",
                    "content": prompt
                }
            ]

            # Call OpenAI API
            response = self.client.chat.completions.create(
                model=self.model,
                messages=messages,
                temperature=0.7,
                max_tokens=2000
            )

            return response.choices[0].message.content

        except Exception as e:
            print(f"Error calling OpenAI API: {e}")
            # Fallback to mock response
            return f"Error generating response: {str(e)}"

