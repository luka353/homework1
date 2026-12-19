class Bank:
    def __init__(self, username):
        self.username = username
        self.balance = 0

    def deposit(self, amount):
        self.balance += amount

obj = Bank("luka")
obj.deposit(100)
print(obj.username, obj.balance)