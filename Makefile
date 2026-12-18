.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara1713 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara1713 demo

grafico:
	./bin/ara1713 grafico > assets/grafico.svg

serve:
	./bin/ara1713 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara1713 grafico > /tmp/ara1713-grafico-check.svg
	diff assets/grafico.svg /tmp/ara1713-grafico-check.svg
	./bin/ara1713 demo > /dev/null
	./bin/ara1713 plan exemplo/meet.json > /dev/null

clean:
	rm -rf node_modules dist __pycache__ tools/__pycache__
