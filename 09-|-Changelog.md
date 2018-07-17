This page contains a changelog of features, for a detailed list of changes in the tool please check the git history

```
Jul 31, 2017 - Initial release in github.com

Sep 28, 2017 - FEATURE: introduction of __local__ variables and incorporated two fixes.
               
               FIX: tmsh2iapp sometimes produced different iApp from a given .t2i. 
               Existing iApps that have been already generated and work fine don't need 
               to be re-generated.

Oct 13, 2017 - FEATURE: implemented "nofolder" and "nofolder-disable-strict-updates" options.

               FEATURE: implemented @partition variable for some corner cases of iApps created 
               with "nofolder" options.

May 30, 2018 - FEATURE: introduction of ASM policy imports. This requires fixes for ID693694 
               and ID675232 and ideally ID721717.

               FEATURE: tmsh2iapp now detects partition's default route domain defining a @defaultrd 
               attribute which can be used in the .t2i file. This is used internally to 
               improve auto-creation of nodes by way of pool members within partitions that
               have non-default (non-zero) route domain (Colin Stubbs). Just in case, it is 
               possible to disable the new behaviour using 

                          @option(default-route-domain): "false".

               FEATURE: now it is possible to use @option(iapp-type) in the .t2i file to specify 
               the type of iApp type that should be generated (ie: service, nofolder, 
               the -disable-strict-updates variations and system). This way an iApp of any type 
               can be generated using: tmsh2iapp auto <file.t2i>               

               FIX: LTM policies are now implemented with "add" instead of "replace-all-with" 
                    allowing re-configuration without eliminating rules added by other iApps. 
                    It is unlikely users have found this issue in practice.

               FIX: When using LTM policies sometimes the path used to create objects was not correct. 
          

Jun 05, 2018 - FEATURE: Allow input variables to be a JSON list. This is useful for Ansible Tower surveys 
               or any other YAML/JSON based automation.

               FEATURE: Dump all variables values in /var/tmp/scriptd.out before execution

Jul 17, 2018 - FEATURE: Added @apl support allowing the use of multichoice, editchoice and choice GUI inputs

               
```