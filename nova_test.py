from bedrock_client import ask_nova

response = ask_nova(
    "Say Hello from Amazon Nova."
)

print(response)