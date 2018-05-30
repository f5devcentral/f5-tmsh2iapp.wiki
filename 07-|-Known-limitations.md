The known limitations reported in this page are issues that are not caused by an issue of tmsh2iapp itself but by limitations found when running the created iApps in the BIG-IP. If you are affected by any of the following issues, please open a case in F5 Support requesting linking the case with the bug IDs indicated below. Also, mention these to your F5 sales representative which might help speeding up the resolution of these.

* For dynamically-created records in internal data groups it has been found that the data-group must be created initially with no records. In other words the iApp will have to be instantiated twice: first with no data records and the second time re-configured with the elements on it. This issue is not tmsh2iapp specific and has been identified as bug ID 373568.

* Common properties for all pool members cannot be effectively. In a nutshell in order to use the "Common properties" field you have to 1) instantiate your iApp first, without the common properties then reconfigure it applying them and 2) you cannot use state user-down|user-up".
  
  These limitations come from the following issues found (not tmsh2iapp specific):

  * Bug ID 671372 - create pool and modify all of its members in a single TMSH transaction fails. See C2469542 for more details.
  * Bug ID 680917 - when setting the state of pool members "state user-down|user-up". See C2470063 for more details.

   A suggestion to workaround ID 680917 has been proposed by John Tapparo. I will try to re-code tmsh2iapp to use it.

* When creating an iApp that manages traffic-group-1 settings it works fine until the time the iApp needs to be deleted then the iApp fails because traffic-group-1 is a built-in traffic-group that cannot be deleted. This might happen with other built-in objects. The ideal behaviour would be to bring them to their factory default settings.

* For referencing an ASM policy no special BIG-IP version is required. For importing an external ASM policy it requires fixes for ID693694 and ID675232 (fixes exist) and ideally ID721717 (this latter is needed to allow iApp reconfiguration, workaround for this issue is to generate the iApp with -disable-strict-updates). Send me an e-mail if you are interested in this feature.



