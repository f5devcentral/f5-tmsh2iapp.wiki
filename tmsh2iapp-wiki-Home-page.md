

![tmsh2iapp main diagram](https://github.com/f5devcentral/f5-tmsh2iapp/wiki/images/tmsh2iapp_main_diagram.png)

# Main characteristics of tmsh2iapp
* It is an Open Source **community supported** tool provided under the Apache v2 license. This tool is not supported by F5 support.
* Allows creating an iApp using a **declarative** tmsh-like syntax (these are called .t2i files)
* Baseline .t2i files can be created easily with the BIG-IP GUI
* Helps deploying the iApp by creating sample Ansible playbooks, Heat templates and iWorkflow JSON files
* It can be used in any computer with perl installed -- including the BIG-IP
* It is not BIG-IP version specific but it is being tested with BIG-IP 11.6-13.0
* It has been used with LTM, AFM and PEM modules. ASM support is in the works.
* It allows importing the following configuration objects:
    * apache-ssl-cert          SSL certificates management
    * browser-capabilities-db  browser capabilities DB file management
    * dashboard-viewset
    * data-group               External Data Group files management
    * device-capabilities-db   Device capabilities DB file management
    * external-monitor         External Monitor files management
    * ifile                    iFile files management
    * lwtunneltbl              LW4o6 table files management
    * ssl-cert                 SSL certificates management
    * ssl-crl                  SSL CRL files management
    * ssl-csr                  SSL Certificate Signing Request
    * ssl-key                  SSL certificate keys management


