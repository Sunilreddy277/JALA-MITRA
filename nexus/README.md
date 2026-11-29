# Nexus Repository Manager

Use Nexus as a Maven hosted repository or Docker registry after installing/configuring Nexus.
Do not commit credentials.

For Maven deploy, create a hosted Maven repository (example name: `maven-releases`),
then add matching `<distributionManagement>` to `app/backend/pom.xml` and configure
a matching `<server>` entry in the Maven `settings.xml` stored as a Jenkins secret/config.
The repository URL and credentials depend on your Nexus host and port.
