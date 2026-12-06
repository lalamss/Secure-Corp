from flask import Flask, request, jsonify
from flask_cors import CORS
from flask_bcrypt import Bcrypt
from flask_jwt_extended import (
    JWTManager,
    create_access_token,
    jwt_required,
    get_jwt_identity
)

from config import Config
from extensions import db

app = Flask(__name__)
app.config.from_object(Config)

CORS(app)

db.init_app(app)
bcrypt = Bcrypt(app)
jwt = JWTManager(app)

from models.employee import Employee

with app.app_context():

    db.create_all()

    # -----------------------------
    # Default Employee
    # -----------------------------

    employee = Employee.query.filter_by(
        employee_id="yashsvi"
    ).first()

    if not employee:

        employee = Employee(
            employee_id="yashsvi",
            name="Yashsvi Singh",
            email="yashsvi@example.com",
            password=bcrypt.generate_password_hash(
                "12345"
            ).decode("utf-8"),
            role="employee"
        )

        db.session.add(employee)

    # -----------------------------
    # Default Admin
    # -----------------------------

    admin = Employee.query.filter_by(
        employee_id="admin"
    ).first()

    if not admin:

        admin = Employee(
            employee_id="admin",
            name="Administrator",
            email="admin@securecorp.com",
            password=bcrypt.generate_password_hash(
                "admin123"
            ).decode("utf-8"),
            role="admin"
        )

        db.session.add(admin)

    db.session.commit()


# ------------------------------------------------

@app.route("/")
def home():

    return jsonify({
        "status": "success",
        "message": "SecureCorp Backend Running"
    })


# ------------------------------------------------
# Employee Login
# ------------------------------------------------

@app.route("/login", methods=["POST"])
def login():

    data = request.get_json()

    employee = Employee.query.filter_by(
        employee_id=data.get("employeeId"),
        role="employee"
    ).first()

    if employee and bcrypt.check_password_hash(
        employee.password,
        data.get("password")
    ):

        access_token = create_access_token(
            identity=employee.employee_id
        )

        return jsonify({
            "success": True,
            "message": "Login Successful",
            "token": access_token,
            "employee": {
                "employeeId": employee.employee_id,
                "name": employee.name,
                "role": employee.role
            }
        })

    return jsonify({
        "success": False,
        "message": "Invalid Employee ID or Password"
    }), 401


# ------------------------------------------------
# Admin Login
# ------------------------------------------------

@app.route("/admin-login", methods=["POST"])
def admin_login():

    data = request.get_json()

    admin = Employee.query.filter_by(
        employee_id=data.get("adminId"),
        role="admin"
    ).first()

    if admin and bcrypt.check_password_hash(
        admin.password,
        data.get("password")
    ):

        access_token = create_access_token(
            identity=admin.employee_id
        )

        return jsonify({
            "success": True,
            "message": "Admin Login Successful",
            "token": access_token,
            "admin": {
                "employeeId": admin.employee_id,
                "name": admin.name,
                "role": admin.role
            }
        })

    return jsonify({
        "success": False,
        "message": "Invalid Admin ID or Password"
    }), 401


# ------------------------------------------------
# Profile
# ------------------------------------------------

@app.route("/profile", methods=["GET"])
@jwt_required()
def profile():

    current_user = get_jwt_identity()

    employee = Employee.query.filter_by(
        employee_id=current_user
    ).first()

    if not employee:

        return jsonify({
            "message": "Employee not found"
        }), 404

    return jsonify({
        "employeeId": employee.employee_id,
        "name": employee.name,
        "email": employee.email,
        "role": employee.role
    })


# ------------------------------------------------

if __name__ == "__main__":
    app.run(
        debug=True,
        port=5001
    )