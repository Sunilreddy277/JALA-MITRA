# JALA MITRA – Smart City Water Intelligence Platform

A starter implementation of a water-management platform with citizen leak reporting,
an admin complaint dashboard, a simulated water-monitoring endpoint, and an AWS/DevOps
deployment scaffold.

> **Important:** This is a working starter project, not a government/utility integration.
> Water readings are demo/simulated. Do not describe them as live sensor or city-board data.
> AWS resources can incur charges. Review `terraform/` and estimate costs before applying.

## Architecture

- Frontend: React + Vite
- Backend: Java 21 + Spring Boot 3.4
- Database: MySQL 8
- Local run: Docker Compose
- CI/CD: Jenkinsfile (Docker build/push and Kubernetes deploy stages)
- Quality: SonarQube configuration
- Artifact repository: Nexus configuration example
- Cloud: Terraform AWS EC2 scaffold
- Configuration: Ansible
- Runtime: Kubernetes manifests
- Monitoring: Prometheus + Grafana provisioning

## Local run (recommended first)

Requirements: Docker Engine and Docker Compose plugin.

```bash
docker compose up --build
```

Open:
- Frontend: http://localhost:5173
- Backend health: http://localhost:8080/actuator/health
- API docs: http://localhost:8080/swagger-ui/index.html

Stop:

```bash
docker compose down
```

To remove local database data too:

```bash
docker compose down -v
```

## Features included

- Create water leakage complaints
- View complaint list and status
- Admin can update complaint status
- Dashboard summary counts
- Demo water monitoring readings for Bengaluru and Hyderabad
- Health endpoint for container/platform checks

## API quick reference

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/complaints` | Register complaint |
| GET | `/api/complaints` | List complaints |
| GET | `/api/complaints/{id}` | Get one complaint |
| PATCH | `/api/complaints/{id}/status?status=RESOLVED` | Update status |
| GET | `/api/dashboard/summary` | Complaint summary |
| GET | `/api/water/readings` | Demo water readings |
| GET | `/actuator/health` | Health check |

Example complaint:

```json
{
  "citizenName": "Demo Citizen",
  "phone": "9999999999",
  "city": "Bengaluru",
  "address": "Demo street",
  "description": "Water leaking from roadside pipeline"
}
```

## GitHub upload

From the project root:

```bash
git init
git add .
git commit -m "Initial JALA MITRA application and DevOps scaffold"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/JALA-MITRA.git
git push -u origin main
```

If the repository is already cloned, do not run `git init` or add a second remote.
Copy the project files into the existing cloned repository, then run `git status`,
`git add .`, `git commit`, and `git push`.

## Docker Hub / Jenkins

Set these Jenkins credentials:
- `dockerhub-user` (Username with ID `dockerhub-user`)
- `dockerhub-token` (Secret text with ID `dockerhub-token`)
- `kubeconfig` (Secret file with ID `kubeconfig`) if deploying to Kubernetes

Update `DOCKERHUB_REPO` in the Jenkinsfile to your Docker Hub repository.
The pipeline is a scaffold: configure Jenkins agents, Docker access, SonarQube server,
Nexus repository credentials and Kubernetes access for your environment.

## AWS deployment scaffold

1. Review `terraform/variables.tf` and `terraform/main.tf`.
2. Configure AWS CLI credentials securely; never commit access keys.
3. Set a unique SSH key pair name and restrict `allowed_ssh_cidr` to your public IP `/32`.
4. Run `terraform init`, `terraform plan`.
5. Review the plan and estimated monthly costs before `terraform apply`.
6. Run Ansible using the generated EC2 public IP.

The Terraform example creates billable AWS resources (EC2, EBS, networking/public IPv4).
Destroy them when no longer needed:

```bash
terraform destroy
```

## Security / production TODOs

- Add authentication and role-based authorization before exposing admin endpoints.
- Use HTTPS/TLS, secure secret management, backups, rate limiting and audit logs.
- Replace demo water readings with verified sensor or official data integrations.
- Add image upload storage (e.g. S3) with file validation and access controls.
- Use managed database or private database networking for production.
- Review all AWS costs and security groups before deployment.
