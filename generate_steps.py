import json

def bubble_sort_steps(arr):
    steps = []
    a = arr[:]
    n = len(a)
    for i in range(n):
        for j in range(n - i - 1):
            steps.append(a[:])  # record current state
            if a[j] > a[j + 1]:
                a[j], a[j + 1] = a[j + 1], a[j]
    steps.append(a[:])  # final state
    return steps

if __name__ == "__main__":
    arr = [64, 34, 25, 12, 22, 11, 90]
    steps = bubble_sort_steps(arr)
    with open("steps.json", "w") as f:
        json.dump(steps, f)
    print("Steps saved to steps.json")

