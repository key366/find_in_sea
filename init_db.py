import pymysql
import os

def init_db():
    config = {
        'user': 'root',
        'password': 'password',
        'host': '127.0.0.1',
        'port': 3306,
        'autocommit': True
    }

    # Try connecting with password '114514'
    try:
        config['password'] = '114514'
        cnx = pymysql.connect(**config)
    except pymysql.MySQLError as err:
        print(f"Failed with password '114514': {err}")
        try:
            config['password'] = 'root'
            cnx = pymysql.connect(**config)
        except pymysql.MySQLError as err:
            print(f"Failed with password 'root': {err}")
            return

    cursor = cnx.cursor()

    # Create database if not exists
    try:
        cursor.execute("CREATE DATABASE IF NOT EXISTS chaointertidal")
        print("Database 'chaointertidal' created or exists.")
    except pymysql.MySQLError as err:
        print(f"Failed creating database: {err}")
        exit(1)

    cnx.select_db('chaointertidal')

    # Read and execute schema.sql
    schema_path = r'e:\软件工程作业\第5次作业\backend\db\schema.sql'
    execute_sql_file(cursor, schema_path)

    # Read and execute seed.sql
    seed_path = r'e:\软件工程作业\第5次作业\backend\db\seed.sql'
    execute_sql_file(cursor, seed_path)

    cursor.close()
    cnx.close()
    print("Database initialization completed.")

def execute_sql_file(cursor, filepath):
    print(f"Executing {filepath}...")
    with open(filepath, 'r', encoding='utf-8') as f:
        sql_file = f.read()
        
    commands = sql_file.split(';')
    for command in commands:
        if command.strip():
            try:
                cursor.execute(command)
            except pymysql.MySQLError as err:
                # Ignore "Table already exists" or "Duplicate entry" for idempotency
                if err.args[0] in (1050, 1062): 
                    print(f"Skipping existing: {err}")
                else:
                    print(f"Error executing command: {command[:50]}... -> {err}")

if __name__ == "__main__":
    init_db()
