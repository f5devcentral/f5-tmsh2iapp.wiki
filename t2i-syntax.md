The t2i file is a regular tmsh configuration which is slightly modified to convert it in a template. The steps are:

**1. Remove unwanted items**

These are references to partitions, folders or app-services. Typically nodes are also removed since the iApps create them automatically when creating pools.

**2. Replace the items that we want to be an iApp parameter using variables.**

Most of the variables are single value items and there are others like pool members, data-group records, etc.. that might be multi-item. Depending of the type value you want to have as parameter slightly different syntax is used. We have kept the syntax as simple as possible.

**3. Add attributes if necessary**

In addition the iApp parameters a t2i file also contains attributes which are not part of the final TMSH config but help creating the iApp, these attributes include:

- labels for the variables
- iApp description
- force to use specific BIG-IP versions
- allow importing of SSL certificates, private keys, external data-groups, etc... from a local file or remote URL
- the type of variable to include a validator automatically
- hint to display the variable's GUI text field wider

**In the next sections we will cover the different types of variables and attributes.**

# Variables
## Single value parameters

These are for example IP addresses, profile names, data-group names or anything that can be replaced with a single string without spaces. For these use variables with the format `__variable_name__` . In other words with the `__` token as prefix and suffix.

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

The pool's `members {}` section must be removed from the pool definition and replaced with a variable with the token `__pm__` as prefix of the variable name `__pm__<pool name>__` where `<pool name>` must match the name of the pool. For example, for a pool named `apache_servers_for_http` the resulting token replacing the `members {}` section would be named `__pm__apache_servers_for_http__`. 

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

## Multi-value parameter: data records of internal data-groups

These are defined similarly to pool members, the syntax is `__dr__<variable name>__`  

Example:

```
ltm data-group internal url_filtering {
    __dr__url_filtering__
    type string
}
```

## Multi-value parameter: AFM Firewall address list

These are defined similarly to pool members too, the syntax is `__fwal__<variable name>__`  

Example:

```
security firewall address-list external_prefixes {
    addresses {
        __fwal__external_prefixes__
    }
}
```

## Multi-value parameter: AFM Firewall port list

These are defined similarly to pool members too, the syntax is `__fwpl__<variable name>__ `  

Example:

```
security firewall port-list allowed_ports {
    addresses {
        __fwpl__allowed_ports__
    }
}
```


# Attributes



