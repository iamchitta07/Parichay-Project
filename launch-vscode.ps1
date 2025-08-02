# Launch VS Code with clean environment
param(
    [string]$Path = "."
)

# Launch VS Code directly without relying on PATH
& "C:\Users\nathc\AppData\Local\Programs\Microsoft VS Code\Code.exe" $Path
