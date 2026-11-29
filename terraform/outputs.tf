output "instance_public_ip" {
  value       = aws_instance.app.public_ip
  description = "Public IPv4 address of the demo EC2 host"
}
output "ssh_command" {
  value       = "ssh -i <your-private-key.pem> ubuntu@${aws_instance.app.public_ip}"
  description = "Replace the placeholder with your local private key path"
}
