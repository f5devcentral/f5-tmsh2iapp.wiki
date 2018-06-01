The next output is the help that can be seen from the tool when running `tmsh2iapp usage`

```
Synopsis:

- iApp creation: 
   tmsh2iapp.pl auto <template file with .t2i extension>
   tmsh2iapp.pl (service|nofolder|common) <template file with .t2i extension>
   tmsh2iapp.pl (service|nofolder|common)-disable-strict-updates <template file with .t2i extension>
   tmsh2iapp.pl system <template file with .t2i extension>

- Heat template: tmsh2iapp.pl heat-create <template file with .t2i extension>
- Ansible playbook: tmsh2iapp.pl ansible-create <template file with .t2i extension>
- iWorkflow JSON files: tmsh2iapp.pl (iworkflow-template-import|iworkflow-json-apl) <template file with .t2i extension>
- BIG-IP Controller (aka Container Connector) ConfigMap: tmsh2iapp.pl container-configmap <template file with .t2i extension>
- For creating a baseline .t2i file:
   tmsh2iapp.pl snapshot-create <name of the snapshot>
   tmsh2iapp.pl t2i-create <name of snapshot #1> <name of snapshot #2>

Additional information:

- For more information on using this tool: tmsh2iapp.pl usage
- For version information of this tool: tmsh2iapp.pl version

Details: 

  + Parameters for iApp creation:

       auto - The type of iApp generated is indicated with an @option(iapp-type) attribute in the .t2i file. Any of the options below is possible. ie: @option(iapp-type): service

       service - This is the most typical option. The configuration will be contained in it's own iApp folder in the partition where the iApp is instantiated.
       service-disable-strict-updates - Like "service" but allows the iApp generated configuration to be modified from outside the iApp.

       common - The configuration will be placed in the /Common partition without an iApp folder.
       common-disable-strict-updates - Like "common" but allows the iApp generated configuration to be modified from outside the iApp.

       nofolder - The configuration will be placed in the partition where the iApp is created without an iApp folder.
       nofolder-disable-strict-updates - Like "nofolder" but allows the iApp generated configuration to be modified from outside the iApp.

       Note that "nofolder" should have the same behaviour as the "common" when the iApp is instantiated in the /Common partition.

       system - Indicates that on iApp instantiation the configuration will be contained in the / folder.

  + Parameters for HEAT template creation:

       heat-create - Creates HEAT parameters (.parameters) and HEAT template (.yaml) files to load the iApp and instantiate it in Openstack.

  + Parameters for Ansible playbook creation:

       ansible-create - Creates a template Ansible playbook (.yaml) to ease deploying the iApp with Ansible.

  + Parameters for iWorkflow:

       iworkflow-template-import - Create a compound JSON file that incorporates iApp, APL and other bits to allow single file import via REST or GUI. This command requires the iApp .tmpl file to be present in the same folder as the .t2i. This JSON file doesn't incoporate the Service Tier information. This will be implemented with service templates.
       iworkflow-json-apl - Only create the APL JSON file.

       Note: At the moment tmsh2iapp doesn't feature creating service templates and service instances JSON files.

  + Parameter for creating ConfigMaps for BIG-IP Controller (aka Container Connector):

       container-configmap - Creates a ConfigMap for deploying the iApp with BIG-IP Controller.

   + Parameters for creating a baseline .t2i file (these are expected to be run in a BIG-IP):
      
       snapshot-create - Copies bigip.conf and bigip.conf in a snapshot folder (specified as parameter) located in /var/tmp
       t2i-create - Compares two snapshot folders and produces a baseline .t2i file in /var/tmp
```