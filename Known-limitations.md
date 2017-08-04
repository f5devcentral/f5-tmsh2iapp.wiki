The known limitations reported in this page are issues that are not caused by an issue of tmsh2iapp itself but by limitations found when running the created iApps in the BIG-IP. If you are affected by any of the following issues, please open a case in F5 Support requesting linking the case with the bug IDs indicated below. Also, mention these to your F5 sales representative which might help speeding up the resolution of these.

* For dynamically-created records in internal data groups it has been found that the data-group must be created initially with no records. In other words the iApp will have to be instantiated twice: first with no data records and the second time re-configured with the elements on it. This issue is not tmsh2iapp specific and has been identified as bug ID 373568.

* Common properties for all pool members cannot be effectively used in some cases because of the following issues found:
  * Bug ID 671372 - create pool and modify all of its members in a single TMSH transaction fails. This is not tmsh2iapp specific and impacts what it can be done from tmsh2iapp likewise ID 373568. See C2469542 for more details.
  * Opened case C2470063 - there seems to be a bug when setting the state of pool members, ie: "state user-down". This seems not to be tmsh2iapp specific.
