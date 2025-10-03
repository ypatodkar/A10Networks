# Classification API Server

This Flask application provides REST APIs for two XGBoost classification models:

1. **Malicious Classifier**: Multi-class classification for different types of attacks
2. **Two-Class Classifier**: Binary classification (benign vs malicious)

## Features

- ✅ RESTful API endpoints for both classification models
- ✅ Swagger/OpenAPI documentation with interactive UI
- ✅ Support for both CSV file uploads and JSON data
- ✅ Comprehensive error handling and logging
- ✅ Health check and model information endpoints

## Setup

### 1. Install Dependencies

```bash
cd Flask
pip install -r requirements.txt
```

### 2. Start the Server

```bash
python app.py
```

The server will start on `http://localhost:5000`

## API Documentation

### Interactive Swagger UI
Once the server is running, you can access the interactive API documentation at:

- **Swagger UI**: http://localhost:5000/docs/
- **API Spec**: http://localhost:5000/apispec.json
- **Root URL**: http://localhost:5000/ (redirects to docs)

The Swagger UI provides:
- Interactive endpoint testing
- Complete API documentation
- Request/response schemas
- Example payloads
- Try-it-out functionality

## API Endpoints

### Health Check
```
GET /health
```
Returns the health status of the server and loaded models.

### Model Information
```
GET /models/info
```
Returns information about the loaded models.

### Malicious Classification
```
POST /predict/malicious
```
Performs multi-class attack classification using the malicious classifier model.

**Input Options:**
- CSV file upload: Send file as `multipart/form-data` with key `file`
- JSON data: Send array of feature objects as JSON

**Response:**
```json
{
  "model_type": "malicious_classifier",
  "total_predictions": 100,
  "predictions": [
    {
      "row_index": 0,
      "predicted_class": 2,
      "confidence": 0.8542,
      "probabilities": [0.0234, 0.1224, 0.8542]
    }
  ]
}
```

### Two-Class Classification
```
POST /predict/twoclass
```
Performs binary classification (benign vs malicious) using the two-class classifier model.

**Input Options:**
- CSV file upload: Send file as `multipart/form-data` with key `file`
- JSON data: Send array of feature objects as JSON

**Response:**
```json
{
  "model_type": "twoclass_classifier",
  "total_predictions": 100,
  "predictions": [
    {
      "row_index": 0,
      "predicted_class": 1,
      "is_malicious": true,
      "confidence": 0.9234,
      "probabilities": {
        "benign": 0.0766,
        "malicious": 0.9234
      }
    }
  ]
}
```

## Usage Examples

### Using cURL

#### Health Check
```bash
curl http://localhost:5000/health
```

#### Upload CSV for Malicious Classification
```bash
curl -X POST -F "file=@../TestDataset/classification_test_data_part_1.csv" \
     http://localhost:5000/predict/malicious
```

#### Upload CSV for Two-Class Classification
```bash
curl -X POST -F "file=@../TestDataset/classification_test_data_part_1.csv" \
     http://localhost:5000/predict/twoclass
```

#### Send JSON Data
```bash
curl -X POST -H "Content-Type: application/json" \
     -d '[{"L4_SRC_PORT": 51410, "L4_DST_PORT": 21, "PROTOCOL": 6, "L7_PROTO": 37.0, "IN_BYTES": 2383}]' \
     http://localhost:5000/predict/twoclass
```

### Using Python

```python
import requests

# Health check
response = requests.get('http://localhost:5000/health')
print(response.json())

# CSV file upload
with open('../TestDataset/classification_test_data_part_1.csv', 'rb') as f:
    files = {'file': ('data.csv', f, 'text/csv')}
    response = requests.post('http://localhost:5000/predict/malicious', files=files)
    print(response.json())

# JSON data
data = [{"L4_SRC_PORT": 51410, "L4_DST_PORT": 21, "PROTOCOL": 6}]
response = requests.post('http://localhost:5000/predict/twoclass', json=data)
print(response.json())
```

## Testing

Run the test script to verify all endpoints:

```bash
python test_api.py
```

Make sure to install the `requests` library first:
```bash
pip install requests
```

## Swagger Documentation Features

The integrated Swagger UI provides:

### Interactive Testing
- **Try It Out**: Test endpoints directly from the browser
- **Parameter Input**: Fill in parameters using the interactive forms
- **File Upload**: Test CSV file uploads through the web interface
- **Response Viewing**: See formatted responses with syntax highlighting

### Documentation Details
- **Complete API Specification**: All endpoints, parameters, and responses documented
- **Schema Definitions**: Detailed input/output data structures
- **Example Values**: Sample data for all fields
- **Error Codes**: Documentation of all possible error responses

### API Organization
- **Grouped Endpoints**: Organized by functionality (Health, Models, Classification)
- **Tagged Operations**: Easy navigation between different endpoint types
- **Search & Filter**: Find specific operations quickly

### Usage Tips
1. **Start with Health Check**: Verify the API is running and models are loaded
2. **Check Model Info**: Confirm model status before making predictions
3. **Use Small Test Files**: Start with a few rows to test functionality
4. **Review Responses**: Check the response format before processing results

## Data Preprocessing

The API automatically:
- Removes IP address columns (`IPV4_SRC_ADDR`, `IPV4_DST_ADDR`)
- Fills missing values with 0
- Maintains the same feature structure used during model training

## Expected Input Features

The CSV/JSON data should contain the following columns (IP addresses will be automatically removed):

- L4_SRC_PORT, L4_DST_PORT, PROTOCOL, L7_PROTO
- IN_BYTES, IN_PKTS, OUT_BYTES, OUT_PKTS
- TCP_FLAGS, CLIENT_TCP_FLAGS, SERVER_TCP_FLAGS
- FLOW_DURATION_MILLISECONDS, DURATION_IN, DURATION_OUT
- And other network flow features...

Refer to `classification_test_data_part_1.csv` for the complete feature structure.

## Error Handling

The API returns appropriate HTTP status codes:
- 200: Success
- 400: Bad request (invalid input)
- 500: Server error (model loading issues, prediction errors)

All errors include a descriptive message in the response body.