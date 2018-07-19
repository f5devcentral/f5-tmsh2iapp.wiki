
* **Are iApps generated with tmsh2iapp regular iApps?**

Yes they are. You can use them the very same way as any other iApp. tmsh2iapp is also able to create iApps that match additional iWorkflow requirements.

* **Can I use tmsh2iapp created iApps in my XYZ orchestration?**

If your orchestration supports iApps, then yes! iApps are regular iApps (see above) and their use is no different. 

Furthermore tmsh2iapp can also generate baseline playbooks & roles, Heat templates, Container ConfigMaps and iWorkflow JSON import files to use them easily. This reduces even further the amount of work required to deploy a service.

* **Are .t2i files automatically generated?**

No, the t2i file is not generated automatically. It has to be edited (notice the "minimal editing required" the diagram). 

The options `snapshot-create` and `t2i-create` can be used to create a baseline .t2i file but this should not be considered good enough for automatic iApp generation.

* **Personalizing object names / Having per-iApp unique object names**

You don't need to modify your iApp in order to have unique object names for each iApp instance. iApps (and therefore tmsh2iapp) by default create their configurations in a per-iApp instance folder. So for example, if an iApp creates a VIP named `myvip` and we instantiate this iApp twice, ie: `service1` and `service2` This will create the following objects:

`service1.app/myvip`

and

`service2.app/myvip`

Where service `service1.app` and `service2.app` are folders that iApps automatically create for you. You don't have to do anything to achieve this. This is the intended way of working of iApps and one of the reasons they are so useful.

If this explanation is not clear enough don't worry: create an iApp and instantiate it several times. You will see that there is no object naming clash.

* **Can I assign a value with curly braces to a parameter?**

Yes. When passing a string that contains curly braces this should be within double quotes to prevent TCL from interpreting it, ie: { a_value } should be specified as "{ a_value }"

* **When I instantiate the iApp I get the following error `... char map list unbalanced ...`, what is it?**

This typically means that a mandatory parameter doesn't have a value. 

For iApps that are meant to be used with the GUI at some point, it is suggested to either apply `default` values or use the `required` property when tmsh requires them. These are applied by using the @apl attribute. Note that APL's `required` and `default` values are not used by automation tools (ie: Heat, ansible, ...).

* **When I try to load the iApp template I get the following error `... Syntax Error ... incomplete command ...`, what is it?**

If you get something like below when trying to load the template iApp: 

```
[root@bigip:Active:Standalone] tmp # tmsh load sys config merge file myiapp.tmpl 
Loading configuration...
  /tmp/myiapp.tmpl
Syntax Error:(/tmp/myiapp.tmpl at line: XXX) incomplete command
```

Then double check the .t2i file. It might be missing some closing curly bracket `}`. If you cannot find it at a first glance you might want to reduce the config until you identify where it is missing.

* **When I try to load the iApp template I get the following error `... Unexpected character at '\r' ...`, what is it?**

If you find an error similar to the following

```
Loading configuration... /tmp/myiapp.tmpl 01070734:3:
Configuration error:
/Common/myiapp: line 9,91: error 1: Unexpected character at '\r'
/Common/myiapp: line 10,17: error 3: No viable alternative at input '}' Unexpected Error: Loading configuration process failed.
```
Check if the .t2i or .tmpl file have `DOS CR` characters in them.

* **My iApp doesn't instantiate, where I should look?**

Typically the error returned by the iApp instantiation should provide enough information

If the problem is in the parametrized configuration (variable's values filled in) when being loaded you will find an error like `... script did not successfully complete ... while executing tmsh::load sys config merge file ...` you can inspect the resulting configuration by checking the indicated .cfg file. This file is not removed allowing inspection. 

You can check what the iApp is doing internally by inspecting the iApp framework's log file /var/tmp/scriptd.out. It will look like something like:

```
################################################################################################################
Starting iApp test-dynamic_internal_data_group_json.app generated with tmsh2iapp version 20180604.3
The iApp of type service is being instantiated in @partition /Common, @defaultrd is 0
Dumping values passed to iApp variables
>>> regular variables
>>> pool member variables
>>> data record variables
> __dr__url_filtering__ >['key1 { data value1 }', 'key2 { data value2 }', 'key3 { data value3 }']<
>>> firewall address list variables
>>> firewall port list variables
>>> url match category list variables
>>> url nomatch category list variables
>>> iworkflow variables
End of dumping values passed to iApp variables
Loading configuration...
  /var/tmp/dynamic_internal_data_group_json.cfg
jsonlist2txt: processing >['key1 { data value1 }', 'key2 { data value2 }', 'key3 { data value3 }']<
jsonlist2txt: output >key1 { data value1 } key2 { data value2 } key3 { data value3 }<
tmsh::modify ltm data-group internal url_filtering records { replace-all-with { key1 { data value1 } key2 { data value2 } key3 { data value3 } } }
Finished iApp test-dynamic_internal_data_group_json.app generated with tmsh2iapp version 20180604.3
```

In any case, please open an issue in this page and report the problem with the .t2i and the /var/tmp/scriptd.out files.

