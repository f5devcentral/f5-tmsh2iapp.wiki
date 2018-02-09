Given that when using tmsh2iapp you might also do some file manipulation (copies, deletes, etc...) It is recommended that you don't use tmsh2iapp in a production BIG-IP and instead it is suggested using either a workstation or a non production BIG-IP. Using a BIG-IP VE with a LAB license is suggested (95$ USD only and includes all modules!). This will help you testing the resulting iApps too.

* [Right-click and select "Save link as..." to download tmsh2iapp](https://raw.githubusercontent.com/f5devcentral/f5-tmsh2iapp/master/tmsh2iapp.pl)
* When using it in the BIG-IP just copy the tmsh2iapp.pl file to a folder like /tmp and set `chmod +x` on the file. 

If you prefer instead using tmsh2iapp in a workstation/development server you can do so by additionally installing the perl modules utf8, JSON, File::Basename and Text::Balanced.

Next I will put the instructions for as many OSes as possible. Please feel free to submit instructions on how to install these modules in your Operating System of choice.

* CentOS 7/RedHat 7

I only had to install the JSON module: 

`yum install perl-JSON`


The other modules came pre-installed as part of perl.

* [Let me know what what you had to do in your Operating System of choice]
