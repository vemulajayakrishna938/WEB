from itertools import combinations

players = [
    ("Virat", 15, 95),
    ("Rohit", 12, 90),
    ("Bumrah", 14, 98),
    ("Hardik", 10, 85),
    ("Gill", 8, 88),
    ("Jadeja", 9, 87),
    ("Siraj", 7, 80),
    ("Pant", 11, 92)
]

budget = 50

best_score = 0
best_team = []

for r in range(1, len(players) + 1):
    for team in combinations(players, r):

        total_cost = sum(p[1] for p in team)
        total_score = sum(p[2] for p in team)

        if total_cost <= budget and total_score > best_score:
            best_score = total_score
            best_team = team

print("Brute Force Result")

for player in best_team:
    print(player[0])

print("Total Cost:", sum(p[1] for p in best_team))
print("Total Performance:", best_score)