
This shows an overview on how to create an iApp with tmsh2iapp. For additional details follow the links.
# Install the tmsh2iapp utility

Given that when using tmsh2iapp you might also do some file manipulation (copies, deletes, etc...) It is recommended that you don't use tmsh2iapp in a production BIG-IP and instead it is suggested using either a workstation or a non production BIG-IP. Using a BIG-IP VE with a LAB license is suggested (95$ USD only and includes all modules!). This will help you testing the resulting iApps too.

1. Copy the tmsh2iapp.pl file to the BIG-IP in the `/tmp` directory of the BIG-IP. We will use this directory as our main working directory. Set execute permissions to the utility with `chmod +x tmsh2iapp.pl`.

Alternatively see the [Installing tmsh2iapp page](https://github.com/f5devcentral/f5-tmsh2iapp/wiki/05-%7C-Installing-tmsh2iapp) if you want to install the tool in a Linux machine.

# Create a baseline .t2i with the BIG-IP GUI and tmsh2iapp

You can create a baseline .t2i file by just copy & paste sections of an existing configuration or alternatively use the following procedure which will extract the relevant sections of a config that you create with the GUI.

1. Create an initial snapshot of the configuration

`./tmsh2iapp.pl snapshot-create <name of snapshot 1>`

2. Use the BIG-IP GUI to create the configuration that you want to be a standalone iApp

Note: Avoid creating BIG-IP configuration elements that have hyphen in their names because iApps don't support hyphen "-" in the parameter names. So for example, when creating a pool where its members is a parameter of the iApp the pool name cannot have a hyphen in its name. In any case tmsh2iapp will avoid generating the iApp when this type of situation arises.

3. Create a second snapshot of the configuration

`./tmsh2iapp.pl snapshot-create <name of snapshot 2>`

4. Create the baseline .t2i

`./tmsh2iapp.pl t2i-create <name of snapshot 1> <name of snapshot 2>`

# Modify the baseline t2i file

1. The baseline t2i file is created in the /var/tmp directory, copy this file to /tmp, give it a meaningful file name (this will be iApp's name) and edit it.
2. Replace the items that you want to have as parameters of the iApp, ie: IP addresses, ports lists of pool members, data-group records, firewall address or port lists, etc...
3. Optionally add labels to these parameters. 

The resulting t2i would look like

```
@label(__vs_address__): Address used for the HTTP and HTTPS virtual servers
@label(__pm__apache_servers_for_http__): Apache servers for HTTP
@label(__pm__apache_servers_for_https__): Apache servers for HTTPS

ltm pool apache_servers_for_http {
    __pm__apache_servers_for_http__
    monitor http 
}

ltm pool apache_servers_for_https {
    __pm__apache_servers_for_https__
    monitor http
}

ltm virtual vip_apache {
    destination __vs_address__:80
    description "HTTP virtual server"
    ip-protocol tcp
    mask 255.255.255.255
    pool apache_servers_for_http
}

ltm virtual vip_apache-ssl {
    destination __vs_address__:443
    description "HTTPS virtual server"
    ip-protocol tcp
    mask 255.255.255.255
    pool apache_servers_for_https

}
```

In this example you can already see that plain parameters have the format `__<param name>__` and the pool members have have the format `__pm__<pool_name>__`.

Details of the different options of the t2i file are described in the [t2i syntax page](https://github.com/f5devcentral/f5-tmsh2iapp/wiki/t2i-syntax) in this wiki.

Note that creating the t2i file can also be done manually by directly editing the file or copy and pasting the relevant sections of the bigip.conf

At this point we have done all the hard work. All the remaining steps are automatic.

# Generate the iApp template

This is as simple as running the following command:

`./tmsh2iapp.pl service /tmp/sample_config.t2i`

The resulting iApp template file name will be shown in the screen.

# Trying the generated iApp in your BIG-IP

Load the iApp template with the GUI and create an "Application Service". Using the sample above will offer the following screen to fill with parameters.

![Sample configuration](https://github.com/f5devcentral/f5-tmsh2iapp/wiki/images/intro_sample_config.png)

The generated iApp is a regular iApp. The configuration created can be inspected normally and modified disabling strict-updates. The next image shows the sample iApp deployed.

![Sample configuration object list](https://github.com/f5devcentral/f5-tmsh2iapp/wiki/images/intro_sample_object_list.png)

# Generating Ansible playbooks, Heat templates or iWorkflow JSON files

These allow you to deploy the generated iApp by creating Ansible playbook/Heat template/iWorkflow import files with iApp's variables ready to be filled in. Creating these is as simple as:

For Ansible role or playbook: `./tmsh2iapp.pl (ansible-role|ansible-playbook) /tmp/sample_config.t2i`

For Heat templates: `./tmsh2iapp.pl heat-create /tmp/sample_config.t2i`

For iWorkflow import: `./tmsh2iapp.pl iworkflow-template-import /tmp/sample_config.t2i`




