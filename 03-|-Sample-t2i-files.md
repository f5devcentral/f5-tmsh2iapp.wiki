These .t2i files show specific t2i syntax functionalities creating functional iApps. You can also use these to check how easy it is to create an iApp with tmsh2iapp.

I provide [all these examples as a single .zip file](https://raw.githubusercontent.com/wiki/f5devcentral/f5-tmsh2iapp/examples.zip) and additionally contain SSL keys&certs, ASM policies, external data-group files, etc... to instantiate them. You can also find ansible roles used to instantiate these examples and values used for the parameters.

# A simple config of a pair of HTTP and HTTPS virtual servers

This is a good example to start with, it only contains two VIPs and two pools. 

Download [web_frontends_simple.t2i](https://raw.githubusercontent.com/wiki/f5devcentral/f5-tmsh2iapp/examples/web_frontends_simple.t2i)

To use this example just type `tmsh2iapp.pl service web_frontends_simple.t2i`

# A more comprehensive pair of HTTP and HTTPS virtual servers

This example creates two VIPs and two pools and additionally makes use of iRules and 
a static internal data-group. The data records have to be added after the iApp has initially been initially instantiated with no data records.

Download [web_frontends.t2i](https://raw.githubusercontent.com/wiki/f5devcentral/f5-tmsh2iapp/examples/web_frontends.t2i)

To use this example just type `tmsh2iapp.pl auto web_frontends.t2i`

# Complete example of a VIP using an LTM policy

Download [ltm_policy.t2i](https://raw.githubusercontent.com/wiki/f5devcentral/f5-tmsh2iapp/examples/ltm_policy.t2i)

To use this example just type `tmsh2iapp.pl auto ltm_policy.t2i`

# A complete APM policy with per-session and per-request policies suitable for use with Secure Web Gateway

Download [apm-swg-json.t2i](https://raw.githubusercontent.com/wiki/f5devcentral/f5-tmsh2iapp/examples/apm-swg-json.t2i)

To use this example just type `tmsh2iapp.pl auto apm-policy-swg.t2i`

Note that this example passes some of the variables as JSON lists. This is useful for handling multiple-choice/multiple-select survey variables in Ansible Tower but it might be useful for other YAML based automation tools

![Screenshot](https://github.com/f5devcentral/f5-tmsh2iapp/wiki/images/apm_policy_for_swg.png)

# Import an ASM policy and create an ASM-enabled VIP with this policy

Download [ltm_asm_policy_imported.t2i](https://raw.githubusercontent.com/wiki/f5devcentral/f5-tmsh2iapp/examples/ltm_asm_policy_imported.t2i)

To use this example just type `tmsh2iapp.pl auto ltm_asm_policy_imported.t2i`

![Screenshot](https://github.com/f5devcentral/f5-tmsh2iapp/wiki/images/ltm_asm_policy_imported.png)

# A SNAT with variable number of origins and SNATpool members

Download [snat.t2i](https://raw.githubusercontent.com/wiki/f5devcentral/f5-tmsh2iapp/examples/snat.t2i)

To use this example just type `tmsh2iapp.pl auto snat.t2i`

# Internal data-group with records dynamically set at instantiation time

The goal of this example is to show the syntax of a dynamic internal data-group without any further configuration elements. A typical example should also include virtual servers, pools, etc...

Download [dynamic_internal_data_group.t2i](https://raw.githubusercontent.com/wiki/f5devcentral/f5-tmsh2iapp/examples/dynamic_internal_data_group.t2i)

To use this example just type `tmsh2iapp.pl service snat.t2i`

Please note that because of [Known limitation](https://github.com/f5devcentral/f5-tmsh2iapp/wiki/07-%7C-Known-limitations) ID 373568 (not tmsh2iapp specific) the data-group firstly needs to be instantiated with no records and then reconfigured with the desired records.

# Importing an external data-group

Imports an external file (specified as parameter) with data-records of type string using "-" as separator (these can be changed to suit your needs).

Download [import_external_dg.t2i](https://raw.githubusercontent.com/wiki/f5devcentral/f5-tmsh2iapp/examples/import_external_dg.t2i)

To use this example just type `tmsh2iapp.pl auto import_external_dg.t2i`

# Basic system wide anti-DoS vector AFM configuration

This example's purpose is to show creating an iApp that changes system settings

Download [afm.t2i](https://raw.githubusercontent.com/wiki/f5devcentral/f5-tmsh2iapp/examples/afm.t2i)

To use this example just type `tmsh2iapp.pl auto afm.t2i`

# AFM firewall configuration

This makes use of the multi-value parameter for variable firewall address lists

Note that the file name also contains the version in it. This is used automatically by tmsh2iapp for iApp versioning.

Download [demo.firewall.v1.1.1.t2i](https://raw.githubusercontent.com/wiki/f5devcentral/f5-tmsh2iapp/examples/demo.firewall.v1.1.1.t2i)

To use this example just type `tmsh2iapp.pl auto demo.firewall.v1.1.1.t2i`

# DPI config with variable list of URL categories

This PEM module example makes use of the URL categories lists and the @service_folder token.

Download [demo.dpi.t2i](https://raw.githubusercontent.com/wiki/f5devcentral/f5-tmsh2iapp/examples/demo.dpi.t2i)

To use this example just type `tmsh2iapp.pl auto demo.dpi.t2i`

# Importing SSL keys/cert and using them in an SSL profile

This example just creates an SSL profile to make use of the  imported SSL elements. It doesn't create a service but the created profile can be referenced by other configuration elements.

It is also possible to extend the example and include a virtual server in the t2i file.

Download [import_ssl.t2i](https://raw.githubusercontent.com/wiki/f5devcentral/f5-tmsh2iapp/examples/import_ssl.t2i)

To use this example just type `tmsh2iapp.pl auto import_ssl.t2i`

# Aruba Networks ClearPass integration (v2)

Download [ClearPass_NAC_v2.t2i](https://raw.githubusercontent.com/wiki/f5devcentral/f5-tmsh2iapp/examples/ClearPass_NAC_v2.t2i)

To use this example just type `tmsh2iapp.pl auto ClearPass_NAC_v2.t2i`

This example has been contributed by Stephen Hillier.

# Configure LTMs load-balancing AFMs performing CGNAT

Download [LTM_for_ITC.t2i](https://raw.githubusercontent.com/wiki/f5devcentral/f5-tmsh2iapp/examples/LTM_for_ITC.t2i) and [AFM_for_ITC.t2i](https://raw.githubusercontent.com/wiki/f5devcentral/f5-tmsh2iapp/examples/AFM_for_ITC.t2i)

To use this example just type `tmsh2iapp.pl auto LTM_for_ITC.t2i` and `tmsh2iapp.pl auto AFM_for_ITC.t2i`

These examples have been contributed by David Pérez Aznarez.

# Configure routes, self-ips and vlans with the service provider dissagregator

Download [demo.network-config.t2i](https://raw.githubusercontent.com/wiki/f5devcentral/f5-tmsh2iapp/examples/demo.network-config.t2i) and [demo.network-routes.t2i](https://raw.githubusercontent.com/wiki/f5devcentral/f5-tmsh2iapp/examples/demo.network-routes.t2i)

To use this example just type `tmsh2iapp.pl auto demo.network-config.t2i` and `tmsh2iapp.pl service demo.network-routes.t2i`

# auto-threshold anti-DoS AFM configuration in a single iApp

Download [demo.dos.v1.0.0.t2i](https://raw.githubusercontent.com/wiki/f5devcentral/f5-tmsh2iapp/examples/demo.dos.v1.0.0.t2i)

To use this example just type `tmsh2iapp.pl auto demo.dos.v1.0.0.t2i`

Note that the file name also contains the version in it. This is used automatically by tmsh2iapp for iApp versioning.

For usage details use the next example as guidance.

# auto-threshold anti-DoS AFM configuration in several iApps combined

This example is very similar to the previous one but it shows how to combine iApps to create a single service.

This example creates forwarding servers and a anti-DoS configuration where thresholds are automatically tuned by AFM based on historic data. AFM anti-DoS auto-thresholds have been introduced in AFM 12.1 and can only be configured at device level (not at DoS profile level) for the time being.

At time of this writing AFM supports auto-thresholds in 63 DoS vectors. In order to try having a device-wide consistent configuration for the DoS the vectors that don't support auto-threshold self tuning the iApp allows configuring them with the same values for their main settings:

```
	default-internal-rate-limit
	detection-threshold-percent
	detection-threshold-pps
```

In other words this example configures all DoS vectors at device level with a single screen. 
 
This example is composed of actually 4 iApps created with the following templates:

```
    dos_logging.tmpl - creates all logging configuration including log publishers and the pool used for HSL logging
    dos_forwarding_services.tmpl - creates the forwarding virtual servers
    dos_auto_threshold.deploy.tmpl - creates the system DoS configuration
    dos_auto_threshold.undeploy.tmpl - resets the system DoS configuration, necessary because system objects don't have service-name tags

```
iApps creation:

```
./tmsh2iapp.pl auto dos_logging.t2i
./tmsh2iapp.pl auto dos_forwarding_services.t2i
./tmsh2iapp.pl auto dos_auto_threshold.deploy.t2i
./tmsh2iapp.pl auto dos_auto_threshold.undeploy.t2i

```
 
Note that Configuration objects that cannot have "service-name" tags attached to them are created using the system option of the script.

Note that this example shows how service and system iApps can be combined. The order for loading the iApp templates should be the same shown above: the dos_logging profile loaded first because it is used by the dos_auto_threshold iApp.
 
Download [dos_auto_threshold.deploy.t2i](https://raw.githubusercontent.com/wiki/f5devcentral/f5-tmsh2iapp/examples/dos_auto_threshold.deploy.t2i) [dos_auto_threshold.undeploy.t2i](https://raw.githubusercontent.com/wiki/f5devcentral/f5-tmsh2iapp/examples/dos_auto_threshold.undeploy.t2i) [dos_logging.t2i](https://raw.githubusercontent.com/wiki/f5devcentral/f5-tmsh2iapp/examples/dos_logging.t2i) [dos_forwarding_services.t2i](https://raw.githubusercontent.com/wiki/f5devcentral/f5-tmsh2iapp/examples/dos_forwarding_services.t2i)

Next are shown some screenshots. As it can be seen the inputs required for the iApps are minimal. These could be adapted if required.

# Per BIG-IP base configurations using __local__ variables: VxLAN tunnels with routing domains

This example of __local__ variables creates a VxLAN tunnel including self-IPs in a cluster of any number of BIG-IPs. The self-IPs are created in a routing domain specific of the VxLAN. 

Download [vxlan-network-rd.t2i](https://raw.githubusercontent.com/wiki/f5devcentral/f5-tmsh2iapp/examples/vxlan-network-rd.t2i)

Example usage is shown in the next screenshot

![vxlan-network-rd screenshot](https://raw.githubusercontent.com/wiki/f5devcentral/f5-tmsh2iapp/images/vxlan-network-rd.png)

# Use of the GUI @apl options to implement single and multi-selection

The next examples correspond to GUI options with the `@apl(<variable name>): (multichoice|editchoice|choice) ...` attribute.

`choice` APL option - single choice static list example

![Single choice static - choice](https://raw.githubusercontent.com/wiki/f5devcentral/f5-tmsh2iapp/images/choice_simple_example.png)

Download [choice_simple_example.t2i](https://raw.githubusercontent.com/wiki/f5devcentral/f5-tmsh2iapp/examples/choice_simple_example.t2i)

`choice` APL option - single choice dynamic list example

![Single choice dynamic - choice](https://raw.githubusercontent.com/wiki/f5devcentral/f5-tmsh2iapp/images/choice_tcl_example.png)

Download [choice_tcl_example.t2i](https://raw.githubusercontent.com/wiki/f5devcentral/f5-tmsh2iapp/examples/choice_tcl_example.t2i)

`editchoice` APL option - single choice editable static list example

![Single choice editable static - editchoice](https://raw.githubusercontent.com/wiki/f5devcentral/f5-tmsh2iapp/images/editchoice_simple_example.png)

Download [choice_simple_example.t2i](https://raw.githubusercontent.com/wiki/f5devcentral/f5-tmsh2iapp/examples/editchoice_simple_example.t2i)

`editchoice` APL option - single choice editable dynamic list example

![Single choice editable dynamic - editchoice](https://raw.githubusercontent.com/wiki/f5devcentral/f5-tmsh2iapp/images/editchoice_tcl_example.png)

Download [editchoice_tcl_example.t2i](https://raw.githubusercontent.com/wiki/f5devcentral/f5-tmsh2iapp/examples/editchoice_tcl_example.t2i)

`multichoice` APL option - multi choice static list example

![Multi choice static - multichoice](https://raw.githubusercontent.com/wiki/f5devcentral/f5-tmsh2iapp/images/multichoice_simple_example.png)

Download [multichoice_simple_example.t2i](https://raw.githubusercontent.com/wiki/f5devcentral/f5-tmsh2iapp/examples/multichoice_simple_example.t2i)

`multichoice` APL option - multi choice dynamic list example

![Multi choice dynamic - multichoice](https://raw.githubusercontent.com/wiki/f5devcentral/f5-tmsh2iapp/images/multichoice_tcl_example.png)

Download [multichoice_tcl_example.t2i](https://raw.githubusercontent.com/wiki/f5devcentral/f5-tmsh2iapp/examples/multichoice_tcl_example.t2i)

