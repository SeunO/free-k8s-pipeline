from flask import Flask, jsonify
app = Flask(__name__)

@app.route('/healthz')
def health():
    return jsonify(status="ok", service="python-worker"), 200

@app.route('/')
def index():
    return jsonify(message="Hardened Python Worker running on free K8s"), 200
