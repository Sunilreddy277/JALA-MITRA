# Architecture notes

The citizen-facing React UI calls Spring Boot REST endpoints. Spring Boot validates
complaint requests and stores them in MySQL. The dashboard summarizes complaint
statuses. Water readings are currently hard-coded demo values and are marked as
simulated by the API.

For deployment, Docker packages frontend/backend; Jenkins can build/test and publish
images; Terraform provisions a small AWS demo host; Ansible installs Docker; Kubernetes
manifests are supplied for a separate cluster. Prometheus scrapes Spring Boot Actuator
metrics. Grafana is provided as a monitoring UI scaffold.

Security boundary: the current admin status-update API is not authenticated. Keep this
demo private until authentication/authorization is implemented.
