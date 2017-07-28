
This shows an overview on how to create an iApp with tmsh2iapp for additional details links are provided. 

# Create a baseline .t2i with the BIG-IP GUI and tmsh2iapp
1. Copy the tmsh2iapp.pl utility to the BIG-IP (ie: in your `$HOME` directory in the BIG-IP) and execute `chmod +x tmsh2iapp.pl`
2. Create an initial snapshot of the configuration

`tmsh2iapp snapshot-create <name of snapshot 1>`

3. Use the BIG-IP GUI to create the configuration that you want to be a standalone iApp

Note: Avoid creating BIG-IP configuration elements that have hyphen in their names because iApps don't support hyphen "-" in the parameter names. So for example, when creating a pool where its members is a parameter of the iApp the pool name cannot have a hyphen in its name. In any case tmsh2iapp will avoid generating the iApp when this type of situation arises.

4. Create a second snapshot of the configuration

`tmsh2iapp snapshot-create <name of snapshot 2>`

5. Create the baseline .t2i

`tmsh2iapp t2i-create <name of snapshot 1> <name of snapshot 2>`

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

In this example you cal already see that plain parameters have the format `__<param name>__` and the pool members have have the format `__pm__<pool_name>__`.

**When choosing the name for the parameters It is very important to take into account that iApps cannot have parameter names with hyphen "-" in them.**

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

It is as simple as:

For Ansible playbooks: `./tmsh2iapp.pl ansible-create /tmp/sample_config.t2i`

For Heat templates: `./tmsh2iapp.pl heat-create /tmp/sample_config.t2i`

For iWorkflow import: `./tmsh2iapp.pl iworkflow-template-import /tmp/sample_config.t2i`




