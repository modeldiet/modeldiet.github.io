export const examples = [
  {
    id: 'function',
    label: 'Python function',
    detail: 'Measure a callable and save its result for later analysis.',
    code: `from modeldiet import profile_callable


def calculate(n):
    return sum(i**2 for i in range(n))


result = profile_callable(
    calculate,
    args=(10000,),
)

result.summary()
result.to_json("results.json")`,
  },
  {
    id: 'decorator',
    label: 'Decorator',
    detail: 'Print latency and memory measurements each time the decorated function runs.',
    code: `from modeldiet import profile_function


@profile_function
def calculate(n):
    return sum(i**2 for i in range(n))


calculate(10000)`,
  },
  {
    id: 'estimator',
    label: 'ML estimator',
    detail: 'Pass a fitted estimator and representative two-dimensional inputs to measure inference.',
    code: `from modeldiet import profile_model

result = profile_model(
    model,
    X_test,
    metrics=["latency", "memory"],
)

result.summary()`,
  },
]
