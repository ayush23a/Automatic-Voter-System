import cv2
import numpy as np
import os

# Load pre-fed iris image for verification
pre_fed_iris = cv2.imread("iris_sample.jpeg", cv2.IMREAD_GRAYSCALE)

# Load Haar cascade for eye detection (pre-trained)
eye_cascade = cv2.CascadeClassifier(cv2.data.haarcascades + 'haarcascade_eye.xml')

def preprocess_image(image):
    """ Convert image to grayscale and enhance contrast """
    gray_image = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
    gray_image = cv2.equalizeHist(gray_image)  # Improve contrast
    return gray_image

def detect_iris(frame):
    """ Detect iris using Haar cascades and return ROI """
    gray = preprocess_image(frame)
    eyes = eye_cascade.detectMultiScale(gray, scaleFactor=1.2, minNeighbors=5, minSize=(30, 30))
    
    if len(eyes) > 0:
        for (x, y, w, h) in eyes:
            iris_roi = gray[y:y+h, x:x+w]  # Crop detected eye region
            return iris_roi, (x, y, w, h)  # Return region of interest and coordinates

    return None, None  # If no eyes detected

def match_iris(live_iris, stored_iris):
    """ Match live iris against stored iris using ORB feature matching """
    orb = cv2.ORB_create()
    kp1, des1 = orb.detectAndCompute(live_iris, None)
    kp2, des2 = orb.detectAndCompute(stored_iris, None)

    if des1 is None or des2 is None:
        return False, 0  # No features detected

    bf = cv2.BFMatcher(cv2.NORM_HAMMING, crossCheck=True)
    matches = bf.match(des1, des2)

    match_percentage = len(matches) / max(len(kp1), len(kp2)) * 100
    return match_percentage > 40, match_percentage  # Threshold set to 40%

# Start real-time webcam capture
cap = cv2.VideoCapture(0)

while True:
    ret, frame = cap.read()
    if not ret:
        break

    iris_roi, bbox = detect_iris(frame)

    if iris_roi is not None:
        verified, confidence = match_iris(iris_roi, pre_fed_iris)

        # Draw bounding box around detected eye
        x, y, w, h = bbox
        color = (0, 255, 0) if verified else (0, 0, 255)
        cv2.rectangle(frame, (x, y), (x + w, y + h), color, 2)

        # Display verification result
        text = f"Verified: {'Yes' if verified else 'No'} ({confidence:.2f}%)"
        cv2.putText(frame, text, (x, y - 10), cv2.FONT_HERSHEY_SIMPLEX, 0.6, color, 2)

    cv2.imshow("Iris Recognition", frame)

    # Exit on pressing 'q'
    if cv2.waitKey(1) & 0xFF == ord('q'):
        break

cap.release()
cv2.destroyAllWindows()



