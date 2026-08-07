"""
Vertex AI LLM Service for GCP integration
"""
import os
import json
from typing import Dict, Any, Optional
from vertexai import init
from vertexai.generative_models import GenerativeModel, ChatSession
import vertexai.preview.generative_models as generative_models

class VertexLLMService:
    def __init__(self):
        # Initialize Vertex AI with project and location
        project = os.getenv("GOOGLE_CLOUD_PROJECT", "california-motion-writer")
        location = os.getenv("VERTEX_AI_LOCATION", "us-central1")

        init(project=project, location=location)

        # Use Gemini 1.5 Pro model
        self.model = GenerativeModel("gemini-1.5-pro-001")

        # Safety settings
        self.safety_settings = {
            generative_models.HarmCategory.HARM_CATEGORY_HATE_SPEECH: generative_models.HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
            generative_models.HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT: generative_models.HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
            generative_models.HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT: generative_models.HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
            generative_models.HarmCategory.HARM_CATEGORY_HARASSMENT: generative_models.HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
        }

        # Generation config
        self.generation_config = {
            "max_output_tokens": 2048,
            "temperature": 0.7,
            "top_p": 0.95,
        }

    def generate_response(self, prompt: str, context: Dict[str, Any] = None) -> str:
        """Generate response using Vertex AI"""
        try:
            # Build the full prompt with system context
            full_prompt = f"""You are a document-preparation assistant for California family law court forms.
            Format and rework only the facts the user provides.
            Do not provide legal advice, recommend a course of action, or select forms for the user.

            User Query: {prompt}"""

            # Generate response
            responses = self.model.generate_content(
                contents=[full_prompt],
                generation_config=self.generation_config,
                safety_settings=self.safety_settings,
                stream=False
            )

            # Extract text from response
            if responses and responses.text:
                return responses.text
            else:
                return "I apologize, but I couldn't generate a proper response. Please try rephrasing your question."

        except Exception as e:
            print(f"Error calling Vertex AI: {e}")
            return f"Error generating response: {str(e)}"

    def create_chat_session(self) -> ChatSession:
        """Create a new chat session for conversational interactions"""
        return self.model.start_chat(history=[])

    def send_chat_message(self, session: ChatSession, message: str) -> str:
        """Send a message in an existing chat session"""
        try:
            response = session.send_message(
                message,
                generation_config=self.generation_config,
                safety_settings=self.safety_settings
            )
            return response.text if response and response.text else "Unable to generate response."
        except Exception as e:
            print(f"Error in chat session: {e}")
            return f"Error: {str(e)}"