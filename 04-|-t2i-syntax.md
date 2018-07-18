The t2i file is a regular tmsh configuration which is slightly modified to convert it in a template. The steps are:

**1. Remove unwanted items**

You have to eliminate the following items from the .t2i file:

* References to partitions, folders and app-services entries. 
* References to traffic-groups, this way you can specify at deployment time in which traffic group you want a service to be deployed.
* Typically nodes are also removed since the iApps create them automatically when creating pools.
* ltm virtual-address should be removed too because ltm virtual elements create them automatically too.

**2. Replace the items that it is desired to make them iApp parameters with `__<param name>__`**

Most of the parameters are single value items and there are others like pool members, data-group records, etc.. that might be multi-item. Depending of the type value you want to have as parameter slightly different syntax is used. The syntax has been kept as simple as possible.

Note: Avoid creating BIG-IP configuration elements that have hyphen in their names because iApps don't support hyphen "-" in the parameter names. So for example, when creating a pool where its members is a parameter of the iApp the pool name cannot have a hyphen in its name. In any case tmsh2iapp will avoid generating the iApp when this type of situation arises.

**3. Add attributes if necessary**

In addition the iApp parameters a t2i file also contains attributes which are not part of the final TMSH config but help creating the iApp, these attributes include:

- labels for the parameters
- iApp description
- force to use specific BIG-IP versions
- allow importing of SSL certificates, private keys, external data-groups, ASM policies, etc... from a local file or remote URL
- the type of parameter to include a validator automatically
- hint to display the parameter in the GUI wider or narrower

**In the next sections it will be covered the different types of parameters and attributes. if these are not clear please download the sample files**

# Parameters
## Single value parameters

These are for example IP addresses, profile names, data-group names or anything that can be replaced with a single string without spaces. For these use parameters with the format `__<parameter_name>__` . In other words with the `__` token as prefix and suffix.

Example:

```
ltm virtual vip_apache {
    destination __vs_address__:80
    description "HTTP virtual server"
    ip-protocol tcp
    mask 255.255.255.255
    pool apache_servers_for_http
}
```

Please note that an `IP:port` can also be specified as a single value parameter.

Example:

```
ltm virtual vip_apache {
    destination __vs_address_and_port__
    description "HTTP virtual server"
    ip-protocol tcp
    mask 255.255.255.255
    pool apache_servers_for_http
}
```

## Multi-value parameters: general notes

In the next subsections it is shown see the syntax of the different multi-value parameters. They all share a very similar syntax following the next pattern `__<parameter type>__<parameter name>__`. When instantiating the iApps their values are always specified as an space-sperated list of items.

## Multi-value parameter: pool members

Starting with a pool like the following

```
ltm pool apache_servers_for_http {
    members {
        10.100.1.1:http {
            address 10.100.1.1
            session monitor-enabled
            state up
        }
        10.100.1.2:http {
            address 10.100.1.2
            session monitor-enabled
            state down
        }
        10.100.1.3:http {
            address 10.100.1.3
            session monitor-enabled
            state down
        }
    }
    monitor http 
}
```

The pool's `members {}` section must be removed from the pool definition and replaced with the token `__pm__<pool name>__` where `__pm__` is a prefix and `<pool name>` must match the name of the pool. 

Example:

```
ltm pool apache_servers_for_http {
    __pm__apache_servers_for_http__
    monitor http 
}

ltm pool apache_servers_for_https {
    __pm__apache_servers_for_https__
    monitor http
}
```

When instantiating an iApp the pool members are specified as a list of space delimited <ip address:port> items. Pool member parameters automatically creates an additional parameter named "Properties for the pool" which allows specifying common properties for all members. These can be seen in the first two text lines of the next screenshot.

**Note: this feature cannot be used effectively some cases because of issues found (not tmsh2iapp specific). See [Known limitations page](https://github.com/f5devcentral/f5-tmsh2iapp/wiki/07-%7C-Known-limitations) for more details.**

![Using pool members example](https://github.com/f5devcentral/f5-tmsh2iapp/wiki/images/using_pool_members.png)

In the last two text lines of the screenshot it can be seen that It is also possible to specify different properties for each pool member, in this case if using properties common to all properties would override then.

To check the syntax of the properties use tmsh and type the following from within tmsh: `(tmos)# modify ltm pool <pool name> members modify { all { ?`

## Multi-value parameter: data records of internal data-groups

These are defined similarly to pool members, the syntax is `__dr__<parameter name>__`  

Example:

```
ltm data-group internal url_filtering {
    __dr__url_filtering__
    type string
}
```

Likewise pool members for using this type of parameter just specify the data records as a space separated list.

Unlike pool members there are no common or per data record element properties.

**Note: there is a known issue when using this feature which is not tmsh2iapp specific. See [Known limitations page](https://github.com/f5devcentral/f5-tmsh2iapp/wiki/07-%7C-Known-limitations) for more details**

## Multi-value parameter: AFM Firewall address list

These are defined similarly to pool members too, the syntax is `__fwal__<parameter name>__`  

Example:

```
security firewall address-list external_prefixes {
    addresses {
        __fwal__external_prefixes__
    }
}
```

Likewise for other multi-value parameters when using this type of parameter just specify the address items (prefixes) as a space separated list.

tmsh doesn't allow specifying empty firewall address lists and if no address is specified tmsh2iapp automatically populates 255.255.255.255/32.

## Multi-value parameter: AFM Firewall port list

These are defined similarly to other multi-value parameters, the syntax is `__fwpl__<parameter name>__ `  

Example:

```
security firewall port-list allowed_ports {
    ports {
        __fwpl__allowed_ports__
    }
}
```

Likewise for other multi-value parameters when using this type of parameter just specify the ports items as a space separated list.

tmsh doesn't allow specifying empty firewall port lists and if no port is specified tmsh2iapp automatically populates port 65535.

## Multi-value parameter: PEM URL match and nomatch category lists

These are defined similarly to other multi-value parameters, the syntax is `__urlcat_match__<parameter name>__` and `__urlcat_nomatch__<parameter name>__ `

Example:

```
pem policy customfiltering {
    rules {
        filterurls {
            precedence __filterurls_precedence__
            http-redirect {
                redirect-url __url_captive_portal__ 
            }
            __urlcat_match__customfiltering_filterurls__
        }
[...]
}
```

Likewise for other multi-value parameters when using this type of parameter just specify the URL categories items as a space separated list.

## Multi-value parameter: __local__ variables for per BIG-IP parameters 

This type of variables are intended to be used for parameters that require values specific for each BIG-IP in a cluster which are part of the base config and thus they are not sync'ed when config-sync is performed.

The most typical example is using it for Non-Floating self-IPs but this can be useful for others like SNMP location.

The syntax is very similar to regular variables but adding the __local prefix. An example follows:

```
@label(__local__self_vxlan__): IP address with prefix of the self interface connected to the VxLAN
net self self-vxlan-__vxlanid__ {
    address __local__self_vxlan__
    traffic-group /Common/traffic-group-local-only
    vlan vxlan-__vxlanid__
}
```

When there is a __local__ variable defined in a .t2i file the tmsh2iapp tool automatically generates an additional iApp parameter to indicate the BIG-IPs host names where the values are going to be applied following the same order. This automatic variable is called local__bigip_names.

Following the above example if we apply the next values (ie: in the GUI):

```
local__bigip_names: bigip1 bigip2
local__self_vxlan: 1.2.3.4/24 1.2.3.5/24
```
Then bigip1 will apply the value 1.2.3.4/24 and bigip2 will apply the value 1.2.3.5/24.

Note that the names of the BIG-IP's are matched with the beginning of the BIG-IP's FQDN's. It is not necessary to specify the full name, it can be "bigip1.subdomain1 bigip1.subdomain2" or just "bigip1 bigip2" as shown in the example.

The values stored in the variables are defined as TCL lists, ie you can use the following formats when assigning the values for the different BIG-IPs.

```
Exemple 1: value1 value2 value3 value4
Example 2: {value1} {value2} {value3} {value4}
Example 3: {some multi value1} {} {another multi value3} {and yet one more multi value4}
```

In other words, the two benefits of defining them as TCL lists allow:
* multi-word values
* empty values are possible too

See also the provided example in the [Sample .t2i files page](https://github.com/f5devcentral/f5-tmsh2iapp/wiki/03-%7C-Sample-t2i-files) which also includes an screenshot.

# Attributes

Attributes are different to parameters in that they cannot be assigned a value when the iApp is instantiated. Some attributes are completely optional (ie: labels) and some might be necessary depending on the desired iApp functionality.

Most attributes are specified at the top of the .t2i file and have following general format: 

```
@attribute_type(<parameter name>): <attribute value of the parameter>
@attribute_type(<attribute name>): <attribute value of the attribute>
```

Additionally there two attributes named `@service_folder` and `@partition` which are used to allow referencing iApp's configuration elements. These attributes are not used at the top of the t2i file but thorough all the TMSH config. See next subsections for more details.

## Attributes for enhancing the UI of the iApp

### `@label(<parameter name>): <label text>`

By default the UI displays the name of the variable as found in the template. Using this attribute the UI shows instead `<label text>` as description. This can be used with all types of parameters.

Example:
 
```
@label(__pm__apache_servers_for_http__): Apache servers for HTTP
```

This label is also used when generating Ansible playbooks, Heat tempaltes or JSON import files for iWorkflow.

### `@apl(<variable name>): <string properties as defined in APL>`

By default variables are displayed in the GUI as simple text fields (string types in iApps presentation language).

This @apl attribute allows specify hints for displaying the parameters in the BIG-IP GUI as defined in [https://support.f5.com/kb/en-us/products/big-ip_ltm/manuals/product/bigip-iapps-developer-11-4-0/3.html](https://support.f5.com/kb/en-us/products/big-ip_ltm/manuals/product/bigip-iapps-developer-11-4-0/3.html)
 
Example: `@apl(__vs_address__): default "1.1.1.1" display "small" validator "IpAddress"`

Example: `@apl(__vs_address__): required display "small" validator "IpAddress"`

### `@apl(<variable name>): (multichoice|editchoice|choice) ...`

Since July '18 tmsh2iapp exposes these iApp presentation layer (GUI) options which allow the user to enter one or several items from a list, optionally editable. 

These selection lists in the GUI can be dynamically generated at run time or static at iApp generation.

The syntax of these options is defined in [https://support.f5.com/kb/en-us/products/big-ip_ltm/manuals/product/bigip-iapps-developer-11-4-0/3.html](https://support.f5.com/kb/en-us/products/big-ip_ltm/manuals/product/bigip-iapps-developer-11-4-0/3.html) and many examples with  screenshots have been included in the [Sample .t2i files page](https://github.com/f5devcentral/f5-tmsh2iapp/wiki/03-%7C-Sample-t2i-files).
 
Example of an static single choice selector: `@apl(__forwarding_vlans__): choice display "xxlarge" default "vlan1" {"My VLAN #1" => "vlan1", "My VLAN #2" => "vlan2", "My VLAN #3" => "vlan3"}`

Example of a dynamic multichoice selector: `@apl(__forwarding_vlans__): multichoice display "xxlarge" default tcl { package require iapp 1.3.0\nset ::choices [iapp::get_items net vlan]\nreturn [iapp::safe_display ::choices]\n }\n tcl {\n package require iapp 1.3.0\nset ::choices [iapp::get_items net vlan]\nreturn [iapp::safe_display ::choices]\n}`

Note that it is needed to add `\n' to include multi-line TCL code into a single .t2i @apl attribute line

## Attributes for importing tmsh elements from an URL

These creates `sys file` elements in the BIG-IP config importing them from an URL. The types of objects that can be imported depend on the BIG-IP version, in this release up to v13 object types are supported:

```
(tmos)# create sys file ?
apache-ssl-cert          SSL certificates management
browser-capabilities-db  browser capabilities DB file management
dashboard-viewset
data-group               External Data Group files management
device-capabilities-db   Device capabilities DB file management
external-monitor         External Monitor files management
ifile                    iFile files management
lwtunneltbl              LW4o6 table files management
ssl-cert                 SSL certificates management
ssl-crl                  SSL CRL files management
ssl-csr                  SSL Certificate Signing Request
ssl-key                  SSL certificate keys management
```

All these have the following syntax:

@import(ssl-cert): __<param 1>__ __<param 2>__
 
Where __<param X>__ are parameters in the .t2i file. The @import tag will create an additional variables named __<name>_import__  automatically where it is specified the URL from where to import the object.
 
This URL can be a local file (ie: file:///tmp/mycert.crt), a remote web server (ie: http://mywebserver.local.net/mycert.crt)  etc... any curl URL basically.

Example:

```
@import(ssl-cert): __mycert__
@import(ssl-key): __mykey__
@label(__mycert__): Certificate of this sample SSL profile
@label(__mykey__): Private key of this sample SSL profile

ltm profile client-ssl my-client-ssl {
    cert @service_folder/__mycert__ 
    chain none
    cipher-group none
    ciphers !SSLv2:ALL:!DH:!ADH:!EDH:@SPEED
    defaults-from clientssl
    inherit-certkeychain true
    key @service_folder/__mykey__ 
    passphrase none
    renegotiation enabled
    secure-renegotiation request
}
```

Please note that import(asm-policy) is now supported with upcoming BIG-IP v14 or using v13 + fixes for ID693694 and ID675232. Note that to due to pending fix for ID721717 in order to allow iApp reconfiguration the iApp has to be created with -disable-strict-updates

### Parameter-type specific `@properties(<variable name>): <parameter-type dependent value>`

At the moment this is only required when using external data-groups. When importing external data-groups a @property(__<variable>__) attribute must be set, this is used to:

* specify the type of the records in the data-group (ie: string|integer|ip). This is mandatory.
* the separator used for the records. This is optional.

Example:

```
@properties(__data__): type string separator -
@label(__data__): Name of the external file in the F5 file store
@import(data-group): __data__

ltm data-group external str_testclass_ext {
    external-file-name __data__
    type string
}
```

### Attribute for handling input variable as a JSON list `@json(list): __variable1__`

Allows handling of JSON lists by tmsh2iapp by transforming the JSONlist into a space separated list of values.

This feature has been created for handling multiple-choice/multiple-select survey variables in Ansible Tower but it might be useful for other use cases too.

In Ansible Tower these variables are defined in yaml as:
```
sample_list:
  - value1
  - value2
```

And converted into JSON as "['value1', 'value2']" in a variable which will be a parameter of the iApp.

This new feature would transform this JSON list into "value1 value2" which is the native tmsh2iapp format

For usage define one @json attribute statement for each variable. This might change in the future.

```
@json(list): __sample_list__
```

CAVEAT: It has been found that values that have quoted values with spaces within the quotes fail. Seems a problem in the REST worker. Example of this issue: - 'key4 \{ data "value 4" \}'

NOTE: At the moment PEM URL categories and local variables don't support JSON list formatted values.

## Attributes for the iApp itself - TMSH attributes `@iapp(<attribute>)`

These attributes are application services properties that can be seen with the following tmsh command:

```
(tmos)# modify sys application template <app service> ?
description                            User defined description.
ignore-verification                    Set to true to temporarily stop the verification of signature or checksum. Signature or checksum is still retained.
requires-bigip-version-max             Specifies the maximum version of BIG-IP required by this template.
requires-bigip-version-min             Specifies the minimum version of BIG-IP required by this template.
requires-modules                       Adds, deletes, or replaces the list of modules that are required to be provisioned or enabled for this template to work.
```
Examples:

```
@iapp(description): "Creates a SIP load balancer"
@iapp(ignore-verification): true
@iapp(requires-bigip-version-min): 12.1.1
@iapp(requires-modules): { ltm asm }
```
 
Note that the syntax of the iApp attributes is the same of TMSH. There is currently no support for signing or creating a checksum iApps.

The iapp attribute unsupported-bigip-versions is an extension that is only applied to iWorkflow. The format is defined by iWorkflow:

```
@iapp(unsupported-bigip-versions): ["11.6.1", "12.0.1"]
```

## Attributes for the iApp itself - Specifying auto command line iapp-type with `@option(iapp-type)`

Since May 2018 it is possible to specify `tmsh2iapp.pl auto <file.t2i>` and the type of iApp generated (ie: service, nofolder, service-disable-strict-updates, etc..) option can be specified in the .t2i file itself. 

Besides that this way everything is kept in the .t2i I find this is useful when you don't want to remember what parameters needs the iApp to be generated or it is desired to force what type of iApp should be generated. 

## Attributes for the iApp itself - disable creating pool member's nodes in partition's default routing domain

Since May 2018 when an iApp creates pool members using partition's default routing domain, the nodes's names automatically will get appended the routing domain. This is the ideal behaviour but it can be disabled by using the following.

`@option(default-route-domain): false`

Please note that in any case if the pool member already explicitly specifies the routing domain (ie: 10.20.10.200%15:80) then the paration's default routing domain is not applied.

## Within-config attributes - specifying iApp's folder with `@service_folder`

Normally when an iApp creates configuration objects these are created in the iApp's own folder [*]. Depending on tmsh's syntax of the object when using references to these we need to specify iApp's folder. 

In the following example (simplified for clarity) you can see how some objects referenced in the virtual forwarding-firewall need to refer to iApp's folder (custom_ipintelligence, access_link_emulation) and some not (custom_dos_profile, fw_logging_profile) whilst all of them have been defined in the same iApp. For solving this problem the @service_folder token has been created . This token automatically expands to iApp's folder name.

```
security dos profile custom_dos_profile {
[...]
}

security log profile fw_logging_profile {
[...]
}

security ip-intelligence policy custom_ipintelligence {
[...]
}

net bwc policy access_link_emulation {
[...]
}

ltm virtual forwarding-firewall {
    destination 0.0.0.0:any
    ip-intelligence-policy @service_folder/custom_ipintelligence
    mask any
    profiles {
        custom_dos_profile
        fastL4 { }
    }
    bwc-policy @service_folder/access_link_emulation
    security-log-profiles { fw_logging_profile }
    source 0.0.0.0/0
    translate-address disabled
    translate-port disabled
    vlans { __forwarding_vlans__ }
    vlans-enabled
}
```

This example can be downloaded in full from tmsh2iapp example [auto-threshold anti-DoS AFM configuration in a single iApp](https://raw.githubusercontent.com/wiki/f5devcentral/f5-tmsh2iapp/examples/demo.dos.v1.0.0.t2i)

[*] Note it is possible to create an iApp that doesn't create objects in it's own directory and creates them directly into the partition. See the `system` and `common` options in the [tmsh2iapp command line page](https://github.com/f5devcentral/f5-tmsh2iapp/wiki/06-%7C-tmsh2iapp-command-line).

## Within-config attributes - specifying iApp's partition with `@partition`

It has been found that when creating iApps with the `nofolder` option Self-IPs are created in /Common regardless in which partition the iApp is instantiated.

Let's suppose that we want to create an iApp with the nofolder option, ie: `tmsh2iapp.pl nofolder self_nofolder.t2i`. In this case you will need to specify the partition otherwise the iApp engine will create the self-IP in the /Common regardless the partition where the iApp has been created. To overcome this behavior use the `@partition` attribute as follows:

```
@label(__self_ip_prefix__): IP prefix of the test self-ip

net self @partition/test {
    address __self_ip_prefix__
    allow-service all
    traffic-group traffic-group-local-only
    vlan provider
}
```

Note that this attribute can be used anywhere within the `.t2i` file, just like `@service_folder`.

## Within-config attributes - specifying iApp's partition default routing domain with `@defaultrd`

It should not be required but it is possible to explicitly indicate iApp's partition routing domain ID with the this new attribute. To be more clear, this routing domain ID is extracted from BIG-IP's configuration section like:

```
auth partition test-rd100 {
    default-route-domain 100
}
```

when the iApp is instantiated in partition test-rd100.


