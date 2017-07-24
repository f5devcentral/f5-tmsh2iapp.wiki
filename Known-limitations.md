* For dynamically-created records in internal data groups (introduced in 2016/06/24)  it has been found that the data-group must be created initially with no records. In other words the iApp will have to be instantiated twice: first with no data records and the second time re-configured with the elements on it. 

This issue is not iApp specific. It has been triaged and identified as ID373568 and a request for fixing it has been done in support case C2158562. At time of this writing it is not clear that PD will fix this issue and we will continue having to use the mentioned workaround. If you feel this should be fixed please create a quick support case requesting fixing it by linking the case to this bug ID // ID373568.

* Pool member properties cannot be effectively used because of the following issues found:
  * Bug alias 671372 - create pool and modify all of its members in a single TMSH transaction fails. This impacts what it can be done from tmsh2iapp. See C2469542 for more details.
  * Opened case C2470063 - there seems to be a bug when setting an initial state on pool members, ie: "state user-down"
