from flask import Flask, render_template, request, jsonify
import pandas as pd
from fuzzywuzzy import process  # Import fuzzy matching library

app = Flask(__name__)

# Load data from the Excel file
file_path = "Book1.xlsx"  # Ensure this file exists in the same folder

try:
    df = pd.read_excel(file_path)
    df.columns = df.columns.str.strip().str.lower()  # Normalize column names
    df["department"] = df["department"].astype(str).str.strip()  # Normalize department names
    df["file"] = df["file"].astype(str).str.strip()  # Ensure file column is a string and stripped
except Exception as e:
    df = pd.DataFrame(columns=["department", "file"])  # Empty DataFrame if file loading fails
    print(f"Error loading Excel file: {e}")

# Function to get file links based on department name (in Marathi)
from fuzzywuzzy import process

def get_file_links(department_name):
    department_name = department_name.strip().lower()  # Normalize user input
    
    # Ensure we have valid department names
    department_list = df["department"].dropna().astype(str).str.strip().str.lower().tolist()
    
    if not department_list:
        return "क्षमस्व, कोणतेही विभाग उपलब्ध नाहीत."

    # Use fuzzy matching to find the best department match
    best_match = process.extractOne(department_name, department_list)

    # Check if a valid match is found
    if best_match and best_match[1] >= 70:  # Threshold of 70 for similarity
        matched_department = best_match[0]
        matching_rows = df[df["department"].str.lower() == matched_department]  # Filter rows

        if not matching_rows.empty:
            file_links = matching_rows["file"].dropna().tolist()
            response_text = "Here are the downloadable files:<br>" + "<br>".join(
                [f'<a href="{link}" target="_blank">{link}</a>' for link in file_links]
            )
        else:
            response_text = "क्षमस्व, या विभागासाठी कोणतीही फायली सापडल्या नाहीत."
    else:
        response_text = "क्षमस्व, दिलेल्या विभागाचे नाव सूचीमध्ये नाही."

    return response_text


@app.route("/")
def home():
    return render_template("index.html")

@app.route("/get_response", methods=["POST"])
def get_response():
    user_message = request.json["message"]
    bot_reply = get_file_links(user_message)
    return jsonify({"response": bot_reply})

if __name__ == "__main__":
    app.run(debug=True)
