#!/bin/bash

for i in $@ ; do

	echo "Processing $i ..."

        # roles/web_frontends_option_default_route_domain_false/tasks/main.yaml

        iapp=$( basename $i .t2i )

	if ! [ -r roles/$iapp/tasks/main.yaml ]; then

	        tmsh2iapp.pl ansible-role $i || exit $?

	fi

	# echo "roles/$iapp/tasks/main.yaml"
	
	tmsh2iapp.pl auto $i || exit $?

	cp $iapp.tmpl roles/$iapp

	if [ -r $iapp.files ]; then
		cp $iapp.files/* roles/$iapp
	fi

	if ! egrep -q "[[:space:]]$iapp([[:space:]]|$)" tests-run.yaml ; then

		echo "Notice that $iapp is not in tests-run.yaml"
	fi
done

