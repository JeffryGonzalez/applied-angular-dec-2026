# Using classroom sync

Classroom Sync is a Visual Studio code extension and node server (that runs on the instructor machine). It allows you, as a student, to synchronize and compare your code with the instructor's code. 

## Configuration

> Note: Jeff will step you through this on Monday morning

- In VS Code, Hit `Ctrl+,` and then on the tree-view on the left, choose Extensions, then Elassroom Sync.
- In the host port, enter the instructor's IP address (172.18.0.10)
- Close the settings window

## Synchronizing files

On the instructor's machine, there is a small web server* running that shares whatever is in the instuctor's `C:\Users\Student\class` directory.

In your instance of VS Code, you can right-click on any file or folder you have, and select *Sync from Instructor*. This will **REPLACE* that file or folder with what the instructor has.

If you don't have a file or folder that the instructor has, one option is to simply create that file or folder in your project, and then right-click and `Sync from Instructor`. The other option is to browse the instructor's content. (See below)

## Comparing files

For any file you have you can right-click and `Compare with instructor`. This will give you a VS Code diff view that will highlight the differences between the two files.

## Browsing instructor files

If you hit `Ctrl+P` to open the search dialog, enter the following, including the opening angle bracket:

`> Classroom Sync: Browse Instructor Content`

This will show you a list of all the files the instructor has they you don't. (minus the files that are in the instructor's `.gitignore`). Put a check-mark next to any files or directories you want to sync and hit enter.


---- Footnote
* None of this will work if the instructor hasn't started the server on his machine. If you are having problems, let him know. 