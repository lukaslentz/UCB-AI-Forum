Hide
Type `$env:Path=[Environment]::GetEnvironmentVariable("Path","User")+";"+$env:Path; Clear-Host`
Enter
Sleep 1s
Show
Sleep 800ms
Type "claude --version"
Sleep 400ms
Enter
Wait@60s
Sleep 2500ms
