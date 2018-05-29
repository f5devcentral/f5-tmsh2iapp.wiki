#!/bin/bash

ansible-playbook tests-run.yaml -i ../../inventory.v12
ansible-playbook tests-run.yaml -i ../../inventory.v13



