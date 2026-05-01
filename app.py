from flask import Flask, request, jsonify, send_from_directory
import json
import os

app = Flask(__name__)

# نستخدم Flask لعرض صفحات الـ HTML والملفات الثابتة
@app.route('/')
def index():
    return send_from_directory('.', 'index.html')

@app.route('/<path:path>')
def static_files(path):
    return send_from_directory('.', path)

# Endpoint لإرجاع بيانات العربيات
@app.route('/products', methods=['GET'])
def get_products():
    try:
        with open('products.json', 'r', encoding='utf-8') as f:
            products = json.load(f)
        return jsonify(products)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# Endpoint لاستقبال طلبات الشراء
@app.route('/order', methods=['POST'])
def place_order():
    data = request.json
    name = data.get('name')
    email = data.get('email')
    carName = data.get('carName')
    
    # التحقق من وجود البيانات
    if not name or not email or not carName:
        return jsonify({"message": "بيانات ناقصة"}), 400
        
    order = {
        "name": name,
        "email": email,
        "carName": carName
    }
    
    orders = []
    # قراءة الطلبات السابقة لو موجودة
    if os.path.exists('db.json'):
        try:
            with open('db.json', 'r', encoding='utf-8') as f:
                content = f.read().strip()
                if content:
                    orders = json.loads(content)
        except Exception:
            orders = []
            
    # إضافة الطلب الجديد
    orders.append(order)
    
    # حفظ في db.json
    with open('db.json', 'w', encoding='utf-8') as f:
        json.dump(orders, f, ensure_ascii=False, indent=4)
        
    return jsonify({"message": f"تم تسجيل طلبك لعربية {carName} بنجاح!"}), 201

if __name__ == '__main__':
    app.run(debug=True)
