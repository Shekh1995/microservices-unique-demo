dev:
	docker compose up --build

stop:
	docker compose down

logs:
	docker compose logs -f

k8s:
	kubectl apply -f k8s/
