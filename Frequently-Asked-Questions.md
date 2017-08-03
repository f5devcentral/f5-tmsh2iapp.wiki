# Running an iApp created with tmsh2iapp

* **Are iApps generated with tmsh2iapp regular iApps?**

Yes they are. You can use them vthe ery same way as any other iApp. Furthermore tmsh2iapp is able to create iApps that match iWorkflow requirements. The iApps generated can also be used with other orchestration tools and actually tmsh2iapp can also generate baseline playbooks, Heat templates and iWorkflow JSON import files to use them easily. This reduces even further the amount of work required to deploy a service.

* **Can I assign a value with curly braces to a parameter?**

Yes. When passing a string that contains curly braces this should be within double quotes to avoid TCL interpret it, ie: { a_value } should be specified as "{ a_value }"

* **When I instantiate the iApp I get the following error `... char map list unbalanced ...`, what is it?**

This typically means that a mandatory parameter don't have a value. 

For iApps that are meant to be used with the GUI at some point, it is suggested to either apply `default` values or use the `required` property when tmsh requires them. These are applied by using the @apl attribute. Note that APL's `required` and `default` values are not used by automation tools (ie: Heat, ansible, ...).
* **When I try to load the iApp template I get the following error `... Syntax Error ... incomplete command ...`, what is it?**

If when trying to load the template iApp you get something like:

```
[root@bigip:Active:Standalone] tmp # tmsh load sys config merge file myiapp.tmpl 
Loading configuration...
  /tmp/myiapp.tmpl
Syntax Error:(/tmp/myiapp.tmpl at line: XXX) incomplete command
```

Then double check the .t2i file it might have missing some missing closing curly bracket `}`. If you cannot find it in a first glance you might want to reduce the config until you identify where it is missing.


* **My iApp doesn't instantiate, where I should look?**

If you find an error like `... script did not successfully complete ... while executing tmsh::load sys config merge file ...` you can inspect the resulting configuration by checking the indicated .cfg file. It is not removed after the iApp is loaded. 

In any case, please open an issue in this page and report the problem with the .t2i and the version of tmsh2iapp that you are using.



