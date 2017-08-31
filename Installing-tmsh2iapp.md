tmsh2iapp is a perl script that uses the utf8, JSON, File::Basename and Text::Balanced modules.

* In the BIG-IP these modules come pre-installed so you can use the tool in a BIG-IP by just copying the 
tmsh2iapp.pl file and set `chmod +x` on the file. 

Given that when using tmsh2iapp you might also do some file manipulation (copies, deletes, etc...) It is recommended that you don't use tmsh2iapp in a production BIG-IP and instead it is suggested using either a workstation or a non production BIG-IP. Using a BIG-IP VE with a LAB license is suggested (95$ USD only). This will help you testing the resulting iApps too.

If you prefer instead using tmsh2iapp in a workstation/development server you can do so by installing the above modules, next I will put the instructions for as many OSes as possible. Please feel free to submit instructions on how to install these modules in your Operating System of choice.

* CentOS 7.1

I only had to install the JSON module: 

`yum install perl-JSON`

The other modules came pre-installed as part of perl.

* [Let me know what what you had to do in your Operating System of choice]
