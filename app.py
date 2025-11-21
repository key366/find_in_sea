import os
import pymysql
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Database configuration
DB_CONFIG = {
    'user': 'root',
    'password': 'password',  # Default, will try others
    'host': '127.0.0.1',
    'port': 3306,
    'database': 'chaointertidal',
    'autocommit': True,
    'cursorclass': pymysql.cursors.DictCursor
}

def get_db_connection():
    # Try passwords like in init_db.py
    passwords = ['114514', 'root', 'password']
    last_err = None
    for pwd in passwords:
        try:
            config = DB_CONFIG.copy()
            config['password'] = pwd
            conn = pymysql.connect(**config)
            return conn
        except pymysql.MySQLError as err:
            last_err = err
            continue
    raise last_err

@app.route('/')
def index():
    return "Backend is running. API at /api/..."

@app.route('/api/bio', methods=['GET'])
def list_bios():
    page = int(request.args.get('page', 0))
    size = int(request.args.get('size', 20))
    offset = page * size
    
    conn = get_db_connection()
    try:
        with conn.cursor() as cursor:
            cursor.execute("SELECT * FROM bio LIMIT %s OFFSET %s", (size, offset))
            items = cursor.fetchall()
            
            cursor.execute("SELECT COUNT(*) as total FROM bio")
            total = cursor.fetchone()['total']
            
            # Transform keys to camelCase if needed, but frontend seems to expect what mock_server returned
            # mock_server returned: id, cnName, enName, taxonomy, desc, imgUrl
            # DB has: id, cn_name, en_name, taxonomy, desc, img_url
            
            res_items = []
            for item in items:
                res_items.append({
                    'id': item['id'],
                    'cnName': item['cn_name'],
                    'enName': item['en_name'],
                    'taxonomy': item['taxonomy'],
                    'desc': item['desc'],
                    'imgUrl': item['img_url']
                })
                
            return jsonify({
                'items': res_items,
                'page': page,
                'size': size,
                'total': total
            })
    finally:
        conn.close()

@app.route('/api/bio/<id>', methods=['GET'])
def get_bio(id):
    conn = get_db_connection()
    try:
        with conn.cursor() as cursor:
            cursor.execute("SELECT * FROM bio WHERE id = %s", (id,))
            item = cursor.fetchone()
            if not item:
                return jsonify({'error': {'code': 4040, 'message': 'bio not found'}}), 404
            
            return jsonify({
                'id': item['id'],
                'cnName': item['cn_name'],
                'enName': item['en_name'],
                'taxonomy': item['taxonomy'],
                'desc': item['desc'],
                'imgUrl': item['img_url']
            })
    finally:
        conn.close()

@app.route('/api/bio/search', methods=['GET'])
def search_bio():
    q = request.args.get('q', '')
    conn = get_db_connection()
    try:
        with conn.cursor() as cursor:
            # Simple LIKE search
            search_pattern = f"%{q}%"
            cursor.execute("SELECT * FROM bio WHERE cn_name LIKE %s OR en_name LIKE %s", (search_pattern, search_pattern))
            items = cursor.fetchall()
            
            res_items = []
            for item in items:
                res_items.append({
                    'id': item['id'],
                    'cnName': item['cn_name'],
                    'enName': item['en_name'],
                    'taxonomy': item['taxonomy'],
                    'desc': item['desc'],
                    'imgUrl': item['img_url']
                })
            return jsonify({'items': res_items})
    finally:
        conn.close()

@app.route('/api/auth/login', methods=['POST'])
def login():
    data = request.json
    account = data.get('account')
    password = data.get('password')
    
    # Hardcoded for demo/testing as per mock_server behavior
    if account == 'admin' and password == 'admin':
        return jsonify({'token': 'JWT_ADMIN', 'expire': 3600})
    if account == 'user' and password == 'user':
        return jsonify({'token': 'JWT_USER', 'expire': 3600})
        
    # Also check DB
    conn = get_db_connection()
    try:
        with conn.cursor() as cursor:
            # In real app, check password hash. Here assuming plain text for simplicity or just demo
            cursor.execute("SELECT * FROM user WHERE account = %s", (account,))
            user = cursor.fetchone()
            if user and user['password_hash'] == password: # Assuming seed data has plain text or we match hash
                 # seed.sql has 'demo_hash' for 'demo' user. 
                 # If user types 'demo_hash' as password it works.
                 return jsonify({'token': f"JWT_{user['role'].upper()}", 'expire': 3600})
    finally:
        conn.close()

    return jsonify({'error': {'code': 4001, 'message': 'invalid credentials'}}), 401

@app.route('/api/recognize', methods=['POST'])
def recognize():
    # Dummy implementation
    return jsonify({
        'candidates': [
            {'bioId': 'BIO-0001', 'confidence': 0.82},
            {'bioId': 'BIO-0002', 'confidence': 0.11}
        ],
        'top': {'bioId': 'BIO-0001', 'confidence': 0.82}
    })

@app.route('/api/recognize/feedback', methods=['POST'])
def feedback():
    return jsonify({'status': 'queued'})

@app.route('/api/bio/<id>/favorite', methods=['POST'])
def favorite(id):
    # Mock implementation or DB implementation
    # For now, just return success
    return jsonify({'status': 'ok'})

@app.route('/api/user/favorites', methods=['GET'])
def user_favorites():
    # Return empty or mock
    return jsonify({'items': []})

@app.route('/api/admin/audit', methods=['GET'])
def admin_audit_list():
    # Mock
    return jsonify({'items': []})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=8080, debug=True)
