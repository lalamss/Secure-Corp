from extensions import db

class Employee(db.Model):

    id = db.Column(db.Integer, primary_key=True)

    employee_id = db.Column(db.String(100), unique=True, nullable=False)

    name = db.Column(db.String(100), nullable=False)

    email = db.Column(db.String(120), unique=True)

    password = db.Column(db.String(255), nullable=False)

    role = db.Column(db.String(20), default="employee")

    def __repr__(self):
        return f"<Employee {self.employee_id}>"