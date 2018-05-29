You can use tmsh2iapp in a BIG-IP itself or in a workstation/development server:

* [Right-click and select "Save link as..." to download tmsh2iapp](https://raw.githubusercontent.com/f5devcentral/f5-tmsh2iapp/master/tmsh2iapp.pl)
* When using it in the BIG-IP just copy the tmsh2iapp.pl file to a folder like /tmp and set `chmod +x` on the file. 

When using tmsh2iapp in a workstation/development server it will require perl modules utf8, JSON, File::Basename and Text::Balanced. These come pre-installed in BIG-IP.

For testing iApps and automation it is recommended that you don't use tmsh2iapp in a production BIG-IP. Using a BIG-IP VE with a LAB license is suggested (95$ USD only and includes all modules!). 

###############################################################################################

Next I will put the instructions for as many OSes as possible. Please feel free to submit instructions on how to install these modules in your Operating System of choice.

* CentOS 7/RedHat 7

I only had to install the JSON module: 

`yum install perl-JSON`

The other modules came pre-installed as part of perl.

* [Let me know what what you had to do in your Operating System of choice]
