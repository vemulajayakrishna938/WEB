import pandas as pd

data = {
    "Name": ["Ravi", "Priya", "Ravi"],
    "Age": [20, None, 20],
    "Marks": [85, 90, 85]
}

df = pd.DataFrame(data)

print(df)